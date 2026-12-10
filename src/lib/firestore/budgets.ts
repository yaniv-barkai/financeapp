import {
  doc,
  getDoc,
  setDoc,
  serverTimestamp,
  Timestamp,
} from "firebase/firestore";
import { db } from "../firebase";
import { Category, MonthlyBudget } from "../types";
import { assertOwner } from "./auth";
import { getAllLimits } from "./categories";
import { getPrevMonthKey } from "../utils";

function budgetRef(uid: string, bookId: string, monthKey: string) {
  assertOwner(uid);
  return doc(db, "users", uid, "books", bookId, "monthlyBudgets", monthKey);
}

function parseIncome(raw: unknown): number | undefined {
  if (typeof raw !== "number" || !Number.isFinite(raw) || raw < 0) return undefined;
  return Math.round(raw * 100) / 100;
}

function cleanAmounts(amounts: Record<string, number>): Record<string, number> {
  const cleaned: Record<string, number> = {};
  for (const [catId, amount] of Object.entries(amounts)) {
    if (typeof amount === "number" && amount > 0 && Number.isFinite(amount)) {
      cleaned[catId] = Math.round(amount * 100) / 100;
    }
  }
  return cleaned;
}

export async function getMonthlyBudget(
  uid: string,
  bookId: string,
  monthKey: string
): Promise<MonthlyBudget | null> {
  const snap = await getDoc(budgetRef(uid, bookId, monthKey));
  if (!snap.exists()) return null;
  const data = snap.data();
  const income = parseIncome(data.income);
  const incomeAmounts = data.incomeAmounts as Record<string, number> | undefined;
  const debtAmounts = data.debtAmounts as Record<string, number> | undefined;
  return {
    monthKey,
    amounts: (data.amounts as Record<string, number>) ?? {},
    ...(incomeAmounts ? { incomeAmounts } : {}),
    ...(debtAmounts !== undefined ? { debtAmounts: { ...debtAmounts } } : {}),
    ...(income !== undefined ? { income } : {}),
    updatedAt: data.updatedAt as Timestamp | undefined,
    createdAt: data.createdAt as Timestamp | undefined,
  };
}

export async function isMonthlyBudgetSet(
  uid: string,
  bookId: string,
  monthKey: string
): Promise<boolean> {
  const budget = await getMonthlyBudget(uid, bookId, monthKey);
  if (!budget) return false;
  return Object.values(budget.amounts).some((v) => v > 0);
}

/**
 * Save a month's expense budgets, planned income per income category, and debt payments.
 * `income` is stored as the sum of `incomeAmounts` for readers that only need the total.
 * `debtAmounts` is always written (even `{}`) so debt rows stay separate from category budgets.
 */
export async function saveMonthlyBudget(
  uid: string,
  bookId: string,
  monthKey: string,
  amounts: Record<string, number>,
  incomeAmounts: Record<string, number>,
  debtAmounts: Record<string, number> = {}
): Promise<void> {
  assertOwner(uid);
  const cleaned = cleanAmounts(amounts);
  const incomeCleaned = cleanAmounts(incomeAmounts);
  // Keep explicit 0s so a cleared debt row stays cleared (same as simulation).
  const debtCleaned: Record<string, number> = {};
  for (const [id, amount] of Object.entries(debtAmounts)) {
    if (typeof amount === "number" && Number.isFinite(amount) && amount >= 0) {
      debtCleaned[id] = Math.round(amount * 100) / 100;
    }
  }
  const incomeTotal =
    Math.round(Object.values(incomeCleaned).reduce((s, v) => s + v, 0) * 100) / 100;
  const ref = budgetRef(uid, bookId, monthKey);
  const existing = await getDoc(ref);
  const data = {
    amounts: cleaned,
    incomeAmounts: incomeCleaned,
    debtAmounts: debtCleaned,
    income: incomeTotal,
    updatedAt: serverTimestamp(),
    ...(existing.exists() ? {} : { createdAt: serverTimestamp() }),
  };
  // mergeFields replaces the maps wholesale, so cleared categories are removed.
  await setDoc(ref, data, { mergeFields: Object.keys(data) });
}

/**
 * Resolve category limits for a month.
 * Preference: monthlyBudgets/{month} → previous month budget → legacy category limits.
 */
export async function getLimitsForMonth(
  uid: string,
  bookId: string,
  monthKey: string,
  categories: Category[]
): Promise<{ limits: Record<string, number>; source: "month" | "previous" | "legacy" | "none" }> {
  const current = await getMonthlyBudget(uid, bookId, monthKey);
  if (current && Object.values(current.amounts).some((v) => v > 0)) {
    return { limits: { ...current.amounts }, source: "month" };
  }

  const prev = await getMonthlyBudget(uid, bookId, getPrevMonthKey(monthKey));
  if (prev && Object.values(prev.amounts).some((v) => v > 0)) {
    return { limits: { ...prev.amounts }, source: "previous" };
  }

  const legacy = await getAllLimits(uid, bookId, categories);
  if (Object.keys(legacy).length > 0) {
    return { limits: legacy, source: "legacy" };
  }

  return { limits: {}, source: "none" };
}

function hasBudgetContent(budget: MonthlyBudget): boolean {
  return (
    Object.values(budget.amounts).some((v) => v > 0) ||
    Object.values(budget.incomeAmounts ?? {}).some((v) => v > 0) ||
    Object.values(budget.debtAmounts ?? {}).some((v) => v > 0)
  );
}

/**
 * Load amounts for the editor: exact month doc, else seed from previous/legacy.
 * `incomeAmounts` is undefined when the source budget predates per-category income.
 * `debtAmounts` is undefined when the source predates separate debt-payment rows
 * (editor should seed from open debts and strip debt recurrings out of categories).
 */
export async function getBudgetEditorSeed(
  uid: string,
  bookId: string,
  monthKey: string,
  categories: Category[]
): Promise<{
  amounts: Record<string, number>;
  incomeAmounts?: Record<string, number>;
  debtAmounts?: Record<string, number>;
  isSet: boolean;
  seededFrom: "month" | "previous" | "legacy" | "none";
}> {
  const current = await getMonthlyBudget(uid, bookId, monthKey);
  if (
    current &&
    (Object.keys(current.amounts).length > 0 ||
      current.incomeAmounts !== undefined ||
      current.debtAmounts !== undefined ||
      current.income !== undefined)
  ) {
    return {
      amounts: { ...current.amounts },
      ...(current.incomeAmounts ? { incomeAmounts: { ...current.incomeAmounts } } : {}),
      ...(current.debtAmounts !== undefined
        ? { debtAmounts: { ...current.debtAmounts } }
        : {}),
      isSet: hasBudgetContent(current),
      seededFrom: "month",
    };
  }

  const prev = await getMonthlyBudget(uid, bookId, getPrevMonthKey(monthKey));
  if (prev && hasBudgetContent(prev)) {
    return {
      amounts: { ...prev.amounts },
      ...(prev.incomeAmounts ? { incomeAmounts: { ...prev.incomeAmounts } } : {}),
      ...(prev.debtAmounts !== undefined ? { debtAmounts: { ...prev.debtAmounts } } : {}),
      isSet: false,
      seededFrom: "previous",
    };
  }

  const legacy = await getAllLimits(uid, bookId, categories);
  if (Object.keys(legacy).length > 0) {
    return { amounts: legacy, isSet: false, seededFrom: "legacy" };
  }

  return { amounts: {}, isSet: false, seededFrom: "none" };
}
