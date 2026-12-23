import {
  collection,
  doc,
  getDocs,
  addDoc,
  updateDoc,
  query,
  where,
  orderBy,
  serverTimestamp,
  Timestamp,
  writeBatch,
} from "firebase/firestore";
import { db } from "../firebase";
import { Transaction, TransactionType } from "../types";
import { normalizemerchant } from "../utils";
import { assertOwner } from "./auth";

function txRef(uid: string, bookId: string) {
  assertOwner(uid);
  return collection(db, "users", uid, "books", bookId, "transactions");
}

/** Firestore rejects undefined field values — strip them before write. */
function withoutUndefined<T extends Record<string, unknown>>(data: T): T {
  return Object.fromEntries(
    Object.entries(data).filter(([, v]) => v !== undefined)
  ) as T;
}

export async function getTransactionsByMonth(
  uid: string,
  bookId: string,
  start: Date,
  end: Date
): Promise<Transaction[]> {
  const snap = await getDocs(
    query(
      txRef(uid, bookId),
      where("date", ">=", Timestamp.fromDate(start)),
      where("date", "<=", Timestamp.fromDate(end)),
      orderBy("date", "desc")
    )
  );
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }) as Transaction);
}

export async function getAllTransactions(
  uid: string,
  bookId: string
): Promise<Transaction[]> {
  const snap = await getDocs(
    query(txRef(uid, bookId), orderBy("date", "desc"))
  );
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }) as Transaction);
}

export async function addTransaction(
  uid: string,
  bookId: string,
  data: Omit<Transaction, "id" | "createdAt">
): Promise<string> {
  const ref = await addDoc(txRef(uid, bookId), withoutUndefined({
    ...data,
    createdAt: serverTimestamp(),
  }));
  return ref.id;
}

export async function updateTransaction(
  uid: string,
  bookId: string,
  txId: string,
  data: Partial<Omit<Transaction, "id" | "createdAt">>
): Promise<void> {
  assertOwner(uid);
  await updateDoc(doc(db, "users", uid, "books", bookId, "transactions", txId), withoutUndefined(data));
}

export async function deleteTransaction(
  uid: string,
  bookId: string,
  tx: Transaction
): Promise<void> {
  assertOwner(uid);
  const {
    importSuppressionDocId,
  } = await import("./import-suppressions");
  const { israelCalendarDay, softKeyFromTransaction } = await import(
    "../import/source-key"
  );

  const batch = writeBatch(db);
  batch.delete(doc(db, "users", uid, "books", bookId, "transactions", tx.id));

  const softKey = softKeyFromTransaction(tx);
  if (softKey) {
    const rawDate: unknown = tx.date;
    const date =
      rawDate instanceof Timestamp
        ? rawDate.toDate()
        : rawDate instanceof Date
          ? rawDate
          : null;
    if (date) {
      const suppressionRef = doc(
        db,
        "users",
        uid,
        "importSuppressions",
        importSuppressionDocId(softKey)
      );
      batch.set(
        suppressionRef,
        {
          softKey,
          day: israelCalendarDay(date),
          amount: tx.amount,
          merchantNormalized: (tx.merchantNormalized ?? "").trim(),
          bookId,
          reason: "deleted",
          createdAt: serverTimestamp(),
        },
        { merge: true }
      );
    }
  }

  await batch.commit();
}

export async function transferTransaction(
  uid: string,
  fromBookId: string,
  toBookId: string,
  tx: Transaction
): Promise<void> {
  assertOwner(uid);
  const batch = writeBatch(db);
  const newRef = doc(txRef(uid, toBookId));
  const { id: _id, ...txData } = tx;
  batch.set(newRef, withoutUndefined(txData));
  batch.delete(doc(db, "users", uid, "books", fromBookId, "transactions", tx.id));
  await batch.commit();
}

export interface ImportableTransaction {
  type: TransactionType;
  amount: number;
  categoryId: string;
  merchantDisplay?: string;
  merchantNormalized?: string;
  date: Timestamp;
  note?: string;
  tags: string[];
  installments?: { number: number; total: number };
  originalAmount?: number;
  source?: import("../types").TransactionSource;
  sourceKey?: string;
}

export async function batchImportTransactions(
  uid: string,
  bookId: string,
  rows: ImportableTransaction[],
  merchantUpdates: Array<{
    normalized: string;
    display: string;
    categoryId: string;
  }>
): Promise<void> {
  const CHUNK = 400;
  for (let i = 0; i < rows.length; i += CHUNK) {
    const batch = writeBatch(db);
    const chunk = rows.slice(i, i + CHUNK);
    for (const row of chunk) {
      const ref = doc(txRef(uid, bookId));
      batch.set(ref, { ...row, createdAt: serverTimestamp() });
    }
    for (const m of merchantUpdates) {
      const mRef = doc(
        db,
        "users",
        uid,
        "books",
        bookId,
        "merchants",
        m.normalized
      );
      batch.set(
        mRef,
        {
          displayName: m.display,
          defaultCategoryId: m.categoryId,
          lastSeenAt: serverTimestamp(),
        },
        { merge: true }
      );
    }
    await batch.commit();
  }
}

export function normalizeMerchantForImport(name: string): string {
  return normalizemerchant(name);
}
