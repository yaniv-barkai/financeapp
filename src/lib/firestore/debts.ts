import {
  collection,
  doc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  deleteField,
  serverTimestamp,
  writeBatch,
  runTransaction,
  type DocumentData,
} from "firebase/firestore";
import { db } from "../firebase";
import { catchUpDebt } from "../debt-balance";
import { syncDebtRecurring } from "../debt-recurring";
import { Category, Debt } from "../types";
import { getMonthKey } from "../utils";
import { assertOwner } from "./auth";

function debtsRef(uid: string, bookId: string) {
  assertOwner(uid);
  return collection(db, "users", uid, "books", bookId, "debts");
}

/** Firestore rejects undefined field values — strip them before write. */
function withoutUndefined<T extends Record<string, unknown>>(data: T): T {
  return Object.fromEntries(
    Object.entries(data).filter(([, v]) => v !== undefined)
  ) as T;
}

function debtFromDoc(id: string, data: DocumentData): Debt {
  return {
    id,
    name: (data.name as string) ?? "",
    balance: Number(data.balance) || 0,
    monthlyPayment: Number(data.monthlyPayment) || 0,
    interestType: data.interestType === "prime" ? "prime" : "fixed",
    annualInterestRate: Number(data.annualInterestRate) || 0,
    primeMargin: Number(data.primeMargin) || 0,
    forcePhase1: Boolean(data.forcePhase1),
    payoffOrder:
      typeof data.payoffOrder === "number" ? data.payoffOrder : undefined,
    recurringId: data.recurringId as string | undefined,
    transactionIds: (data.transactionIds as string[]) ?? [],
    matchMerchants: (data.matchMerchants as string[]) ?? [],
    categoryId: data.categoryId as string | undefined,
    note: data.note as string | undefined,
    dueDate: (data.dueDate as string) || undefined,
    balanceAsOf: (data.balanceAsOf as string) || undefined,
    status: (data.status as Debt["status"]) ?? "open",
    createdAt: data.createdAt,
  } as Debt;
}

export async function getDebts(uid: string, bookId: string): Promise<Debt[]> {
  const snap = await getDocs(debtsRef(uid, bookId));
  return snap.docs.map((d) => debtFromDoc(d.id, d.data()));
}

export interface CatchUpDebtsResult {
  debts: Debt[];
  /** Total months applied across all debts (sum). */
  monthsApplied: number;
  /** Debts that had at least one month newly applied. */
  debtsUpdated: number;
  newlyPaidNames: string[];
}

/**
 * Apply interest + monthly payments for months since each debt's `balanceAsOf`,
 * persist changes (per-debt transactions so parallel page loads don't double-pay),
 * and deactivate recurrings for debts that hit zero.
 */
export async function catchUpAndGetDebts(
  uid: string,
  bookId: string,
  categories: Category[],
  throughMonth: string = getMonthKey(new Date())
): Promise<CatchUpDebtsResult> {
  assertOwner(uid);
  const loaded = await getDebts(uid, bookId);
  const debts: Debt[] = [];
  let monthsApplied = 0;
  let debtsUpdated = 0;
  const newlyPaidNames: string[] = [];

  for (const debt of loaded) {
    const ref = doc(db, "users", uid, "books", bookId, "debts", debt.id);
    const result = await runTransaction(db, async (tx) => {
      const snap = await tx.get(ref);
      if (!snap.exists()) return null;
      const current = debtFromDoc(snap.id, snap.data());
      const caught = catchUpDebt(current, throughMonth);
      const changed =
        caught.monthsApplied > 0 ||
        caught.migratedOnly ||
        caught.debt.balance !== current.balance ||
        caught.debt.balanceAsOf !== current.balanceAsOf ||
        caught.debt.status !== current.status;
      if (changed) {
        tx.update(ref, {
          balance: caught.debt.balance,
          balanceAsOf: caught.debt.balanceAsOf ?? throughMonth,
          status: caught.debt.status,
        });
      }
      return caught;
    });

    if (!result) continue;
    let next = result.debt;
    monthsApplied += result.monthsApplied;
    if (result.monthsApplied > 0) debtsUpdated += 1;
    if (result.newlyPaid) {
      newlyPaidNames.push(next.name);
      const recurringId = await syncDebtRecurring(
        uid,
        bookId,
        {
          name: next.name,
          monthlyPayment: next.monthlyPayment,
          recurringId: next.recurringId,
          categoryId: next.categoryId,
          status: "paid",
          note: next.note,
        },
        categories
      );
      if (recurringId !== next.recurringId) {
        await updateDebt(uid, bookId, next.id, { recurringId });
        next = { ...next, recurringId };
      }
    }
    debts.push(next);
  }

  return { debts, monthsApplied, debtsUpdated, newlyPaidNames };
}

export async function addDebt(
  uid: string,
  bookId: string,
  data: Omit<Debt, "id" | "createdAt">
): Promise<string> {
  const ref = await addDoc(
    debtsRef(uid, bookId),
    withoutUndefined({
      ...data,
      createdAt: serverTimestamp(),
    })
  );
  return ref.id;
}

export async function updateDebt(
  uid: string,
  bookId: string,
  debtId: string,
  data: Partial<Omit<Debt, "id" | "createdAt">>
): Promise<void> {
  assertOwner(uid);
  await updateDoc(
    doc(db, "users", uid, "books", bookId, "debts", debtId),
    withoutUndefined(data)
  );
}

/** Set each debt's pay-off position in one write; null clears it (back to the default order). */
export async function setDebtPayoffOrders(
  uid: string,
  bookId: string,
  orders: Record<string, number | null>
): Promise<void> {
  assertOwner(uid);
  const batch = writeBatch(db);
  for (const [debtId, order] of Object.entries(orders)) {
    batch.update(doc(db, "users", uid, "books", bookId, "debts", debtId), {
      payoffOrder: order === null ? deleteField() : order,
    });
  }
  await batch.commit();
}

export async function deleteDebt(
  uid: string,
  bookId: string,
  debtId: string
): Promise<void> {
  assertOwner(uid);
  await deleteDoc(doc(db, "users", uid, "books", bookId, "debts", debtId));
}
