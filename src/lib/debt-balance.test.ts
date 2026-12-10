import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { Timestamp } from "firebase/firestore";
import {
  applyOneDebtMonth,
  catchUpDebt,
  catchUpDebts,
  compareMonthKeys,
} from "./debt-balance";
import type { Debt } from "./types";

function debt(partial: Partial<Debt> & Pick<Debt, "id" | "name" | "balance">): Debt {
  return {
    monthlyPayment: 0,
    interestType: "fixed",
    annualInterestRate: 0,
    primeMargin: 0,
    forcePhase1: false,
    transactionIds: [],
    matchMerchants: [],
    status: "open",
    createdAt: Timestamp.fromDate(new Date("2026-01-01")),
    ...partial,
  };
}

describe("applyOneDebtMonth", () => {
  it("subtracts the monthly payment from an interest-free balance", () => {
    const step = applyOneDebtMonth(1000, 0, 200);
    assert.equal(step.interest, 0);
    assert.equal(step.paid, 200);
    assert.equal(step.balance, 800);
    assert.equal(step.paidOff, false);
  });

  it("adds interest before paying", () => {
    // 12% annual → 1% per month on 1000 = 10; pay 100 → 910
    const step = applyOneDebtMonth(1000, 12, 100);
    assert.equal(step.interest, 10);
    assert.equal(step.paid, 100);
    assert.equal(step.balance, 910);
  });

  it("caps the payment at the balance and marks paid off", () => {
    const step = applyOneDebtMonth(50, 0, 200);
    assert.equal(step.paid, 50);
    assert.equal(step.balance, 0);
    assert.equal(step.paidOff, true);
  });
});

describe("catchUpDebt", () => {
  it("on first run, applies the current month once for existing debts", () => {
    const d = debt({ id: "1", name: "Loan", balance: 5000, monthlyPayment: 500 });
    const result = catchUpDebt(d, "2026-11");
    assert.equal(result.monthsApplied, 1);
    assert.equal(result.debt.balance, 4500);
    assert.equal(result.debt.balanceAsOf, "2026-11");
  });

  it("applies months after balanceAsOf through the target month", () => {
    const d = debt({
      id: "1",
      name: "Loan",
      balance: 1000,
      monthlyPayment: 200,
      balanceAsOf: "2026-09",
    });
    const result = catchUpDebt(d, "2026-11");
    assert.equal(result.monthsApplied, 2);
    assert.equal(result.debt.balance, 600);
    assert.equal(result.debt.balanceAsOf, "2026-11");
    assert.equal(result.newlyPaid, false);
  });

  it("marks the debt paid when the balance hits zero", () => {
    const d = debt({
      id: "1",
      name: "Fine",
      balance: 150,
      monthlyPayment: 100,
      balanceAsOf: "2026-09",
    });
    const result = catchUpDebt(d, "2026-11");
    assert.equal(result.newlyPaid, true);
    assert.equal(result.debt.balance, 0);
    assert.equal(result.debt.status, "paid");
    assert.ok(result.monthsApplied >= 2);
  });

  it("does nothing when already caught up", () => {
    const d = debt({
      id: "1",
      name: "Loan",
      balance: 800,
      monthlyPayment: 200,
      balanceAsOf: "2026-11",
    });
    const result = catchUpDebt(d, "2026-11");
    assert.equal(result.monthsApplied, 0);
    assert.equal(result.debt.balance, 800);
  });
});

describe("catchUpDebts", () => {
  it("updates only debts that need catch-up", () => {
    const debts = [
      debt({
        id: "a",
        name: "A",
        balance: 400,
        monthlyPayment: 100,
        balanceAsOf: "2026-10",
      }),
      debt({
        id: "b",
        name: "B",
        balance: 200,
        monthlyPayment: 50,
        balanceAsOf: "2026-11",
      }),
    ];
    const { debts: next, monthsApplied, newlyPaidNames } = catchUpDebts(
      debts,
      "2026-11"
    );
    assert.equal(monthsApplied, 1);
    assert.equal(next.find((d) => d.id === "a")?.balance, 300);
    assert.equal(next.find((d) => d.id === "b")?.balance, 200);
    assert.deepEqual(newlyPaidNames, []);
  });
});

describe("compareMonthKeys", () => {
  it("orders chronologically", () => {
    assert.ok(compareMonthKeys("2026-01", "2026-02") < 0);
    assert.ok(compareMonthKeys("2026-12", "2027-01") < 0);
    assert.equal(compareMonthKeys("2026-05", "2026-05"), 0);
  });
});
