import { effectiveAnnualRate } from "./prime";
import type { Debt } from "./types";
import { getMonthKey, getNextMonthKey, getPrevMonthKey } from "./utils";

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

function monthlyRate(annualInterestRate: number): number {
  return annualInterestRate > 0 ? annualInterestRate / 100 / 12 : 0;
}

/** Compare YYYY-MM keys; negative if a < b. */
export function compareMonthKeys(a: string, b: string): number {
  return a < b ? -1 : a > b ? 1 : 0;
}

export interface DebtMonthApplication {
  balance: number;
  interest: number;
  paid: number;
  paidOff: boolean;
}

/**
 * One month on a real debt: add interest, then subtract the monthly payment
 * (capped at the balance). Same order as the pay-off simulation.
 */
export function applyOneDebtMonth(
  balance: number,
  annualInterestRate: number,
  monthlyPayment: number
): DebtMonthApplication {
  if (balance <= 0) {
    return { balance: 0, interest: 0, paid: 0, paidOff: true };
  }
  const interest = round2(balance * monthlyRate(annualInterestRate));
  let next = round2(balance + interest);
  const paid = round2(Math.min(next, Math.max(0, monthlyPayment)));
  next = round2(next - paid);
  if (next <= 0.005) next = 0;
  return { balance: next, interest, paid, paidOff: next === 0 };
}

export interface DebtCatchUpResult {
  /** Updated debt fields (id unchanged). */
  debt: Debt;
  /** How many months were newly applied. */
  monthsApplied: number;
  /** True when this catch-up brought the balance to zero. */
  newlyPaid: boolean;
  /** True when balanceAsOf was written for the first time with no math. */
  migratedOnly: boolean;
}

/**
 * Apply interest + monthly payment for every month after `balanceAsOf`
 * through `throughMonth` (inclusive). Debts without `balanceAsOf` are
 * stamped with `throughMonth` and left unchanged (no retroactive rewrite).
 */
export function catchUpDebt(
  debt: Debt,
  throughMonth: string
): DebtCatchUpResult {
  if (debt.status !== "open" || debt.balance <= 0) {
    const asOf = debt.balanceAsOf ?? throughMonth;
    return {
      debt: debt.balanceAsOf === asOf ? debt : { ...debt, balanceAsOf: asOf },
      monthsApplied: 0,
      newlyPaid: false,
      migratedOnly: debt.balanceAsOf === undefined,
    };
  }

  // First run: treat the stored balance as last month's, so this month's
  // interest + payment apply once. Manual edits stamp the current month.
  if (!debt.balanceAsOf) {
    return catchUpDebt(
      { ...debt, balanceAsOf: getPrevMonthKey(throughMonth) },
      throughMonth
    );
  }

  if (compareMonthKeys(debt.balanceAsOf, throughMonth) >= 0) {
    return {
      debt,
      monthsApplied: 0,
      newlyPaid: false,
      migratedOnly: false,
    };
  }

  const annualRate = effectiveAnnualRate(debt);
  let balance = debt.balance;
  let asOf = debt.balanceAsOf;
  let monthsApplied = 0;
  let paidOff = false;

  while (compareMonthKeys(asOf, throughMonth) < 0) {
    const month = getNextMonthKey(asOf);
    const step = applyOneDebtMonth(balance, annualRate, debt.monthlyPayment);
    balance = step.balance;
    asOf = month;
    monthsApplied += 1;
    if (step.paidOff) {
      paidOff = true;
      break;
    }
  }

  const next: Debt = {
    ...debt,
    balance,
    balanceAsOf: asOf,
    ...(paidOff ? { status: "paid" as const, monthlyPayment: debt.monthlyPayment } : {}),
  };

  return {
    debt: next,
    monthsApplied,
    newlyPaid: paidOff,
    migratedOnly: false,
  };
}

/**
 * Catch up every debt through the given month (default: current calendar month).
 * Returns the full list with updates applied in memory.
 */
export function catchUpDebts(
  debts: Debt[],
  throughMonth: string = getMonthKey(new Date())
): {
  debts: Debt[];
  changed: DebtCatchUpResult[];
  monthsApplied: number;
  newlyPaidNames: string[];
} {
  const changed: DebtCatchUpResult[] = [];
  const next = debts.map((d) => {
    const result = catchUpDebt(d, throughMonth);
    if (
      result.monthsApplied > 0 ||
      result.migratedOnly ||
      result.debt.balance !== d.balance ||
      result.debt.balanceAsOf !== d.balanceAsOf ||
      result.debt.status !== d.status
    ) {
      changed.push(result);
    }
    return result.debt;
  });

  return {
    debts: next,
    changed,
    monthsApplied: changed.reduce((s, c) => s + c.monthsApplied, 0),
    newlyPaidNames: changed.filter((c) => c.newlyPaid).map((c) => c.debt.name),
  };
}

/** Month key to stamp when the user manually sets the balance. */
export function balanceAsOfForManualEdit(now: Date = new Date()): string {
  return getMonthKey(now);
}

/** Last month already applied, for tests / callers that want the prior month. */
export function previousMonthKey(monthKey: string): string {
  return getPrevMonthKey(monthKey);
}
