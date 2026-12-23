/**
 * MAX installment parsing (aligned with scripts/max-sync/max-installments.ts).
 */

export interface MaxInstallments {
  number: number;
  total: number;
}

export interface MaxSpreadRow {
  merchantName: string;
  actualPaymentAmount: number;
  originalAmount: number | null;
  comments: string;
  purchaseDate: string;
  paymentDate: string;
}

const INSTALLMENT_RE = /תשלום\s+(\d+)\s+מתוך\s+(\d+)/;

export function parseInstallmentComment(
  comments: string | null | undefined
): MaxInstallments | null {
  if (!comments) return null;
  const m = comments.match(INSTALLMENT_RE);
  if (!m) return null;
  const number = Number(m[1]);
  const total = Number(m[2]);
  if (!Number.isInteger(number) || !Number.isInteger(total)) return null;
  if (number <= 0 || total <= 0 || number > total) return null;
  return { number, total };
}

function nearlyEqual(a: number, b: number): boolean {
  return Math.abs(a - b) < 0.005;
}

/** Drop full-charge + cancel rows when the same purchase was spread into installments. */
export function shouldSkipMaxSpreadRow(
  row: MaxSpreadRow,
  siblings: MaxSpreadRow[]
): boolean {
  const amount = row.actualPaymentAmount;
  if (!Number.isFinite(amount) || amount === 0) return true;
  if (amount < 0) return true;

  const comments = row.comments.trim();
  if (parseInstallmentComment(comments)) return false;

  const original = row.originalAmount;
  if (original === null || !nearlyEqual(amount, original)) return false;

  const purchase = row.purchaseDate.trim();
  const merchant = row.merchantName.trim();
  const spreadIntoInstallments = siblings.some((s) => {
    if (s === row) return false;
    if (s.merchantName.trim() !== merchant) return false;
    if (s.purchaseDate.trim() !== purchase) return false;
    const sOriginal = s.originalAmount;
    if (sOriginal === null || !nearlyEqual(sOriginal, original)) return false;
    return Boolean(parseInstallmentComment(s.comments.trim()));
  });

  return spreadIntoInstallments;
}