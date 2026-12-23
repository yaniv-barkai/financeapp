import { parseCsvAmount, parseDateWithFormat } from "@/lib/csv";
import {
  parseInstallmentComment,
  shouldSkipMaxSpreadRow,
  type MaxSpreadRow,
} from "@/lib/import/max-installments";
import { ImportRow } from "@/lib/types";
import { normalizemerchant } from "@/lib/utils";
import { ParsedXlsx, XlsxSheet } from "@/lib/import/xlsx";
import { CcExtractor, ExtractorResult } from "./types";

const PURCHASE_DATE_HEADER = "תאריך עסקה";
const BILLING_DATE_HEADER = "תאריך חיוב";
const MERCHANT_HEADER = "שם בית העסק";
const AMOUNT_HEADER = "סכום חיוב";
const ORIGINAL_AMOUNT_HEADER = "סכום עסקה מקורי";
const NOTES_HEADER = "הערות";
const LAST4_HEADER = "4 ספרות אחרונות של כרטיס האשראי";

function findHeaderIndex(row: string[], needle: string): number {
  const n = needle.trim().toLowerCase();
  return row.findIndex((cell) => cell.trim().toLowerCase() === n);
}

function findHeaderRow(sheet: XlsxSheet): {
  rowIndex: number;
  purchaseDateCol: number;
  billingDateCol: number;
  merchantCol: number;
  amountCol: number;
  originalAmountCol: number;
  notesCol: number;
  last4Col: number;
} | null {
  for (let i = 0; i < Math.min(sheet.rows.length, 20); i++) {
    const row = sheet.rows[i] ?? [];
    const purchaseDateCol = findHeaderIndex(row, PURCHASE_DATE_HEADER);
    const merchantCol = findHeaderIndex(row, MERCHANT_HEADER);
    const amountCol = findHeaderIndex(row, AMOUNT_HEADER);
    if (purchaseDateCol >= 0 && merchantCol >= 0 && amountCol >= 0) {
      return {
        rowIndex: i,
        purchaseDateCol,
        billingDateCol: findHeaderIndex(row, BILLING_DATE_HEADER),
        merchantCol,
        amountCol,
        originalAmountCol: findHeaderIndex(row, ORIGINAL_AMOUNT_HEADER),
        notesCol: findHeaderIndex(row, NOTES_HEADER),
        last4Col: findHeaderIndex(row, LAST4_HEADER),
      };
    }
  }
  return null;
}

function isTotalRow(row: string[]): boolean {
  const first = (row[0] ?? "").trim();
  return first === "סך הכל" || first.startsWith("סך הכל");
}

function isBillingCycleSheet(sheet: XlsxSheet): boolean {
  return /מועד\s*החיוב/i.test(sheet.name);
}

function normalizeLast4(raw: string): string | null {
  const digits = raw.replace(/\D/g, "");
  if (digits.length < 4) return null;
  return digits.slice(-4);
}

function parseOptionalAmount(raw: string): number | null {
  const trimmed = String(raw ?? "").trim();
  if (!trimmed) return null;
  const signed = parseCsvAmount(trimmed);
  return Number.isFinite(signed) ? Math.abs(signed) : null;
}

function parseOptionalDate(raw: string): Date | null {
  const trimmed = String(raw ?? "").trim();
  if (!trimmed) return null;
  try {
    return parseDateWithFormat(trimmed, "DMY");
  } catch {
    return null;
  }
}

function pickRowDate(
  billingSheet: boolean,
  purchaseDate: Date,
  billingDate: Date | null,
  installments: ReturnType<typeof parseInstallmentComment>
): Date {
  if (installments) return billingDate ?? purchaseDate;
  if (billingSheet && billingDate) return billingDate;
  return purchaseDate;
}

function extractSheet(
  sheet: XlsxSheet,
  opts: {
    merchantMemory: Record<string, string>;
    defaultCategoryId: string;
    defaultBookId: string;
  },
  startId: number
): { rows: ImportRow[]; pendingTagNames: string[]; nextId: number } {
  const header = findHeaderRow(sheet);
  if (!header) return { rows: [], pendingTagNames: [], nextId: startId };

  const billingSheet = isBillingCycleSheet(sheet);
  const parsed: Array<{
    spread: MaxSpreadRow;
    signed: number;
    purchaseDate: Date;
    billingDate: Date | null;
    merchantRaw: string;
    last4: string | null;
  }> = [];

  for (let r = header.rowIndex + 1; r < sheet.rows.length; r++) {
    const row = sheet.rows[r] ?? [];
    if (isTotalRow(row)) break;

    const purchaseRaw = row[header.purchaseDateCol] ?? "";
    const merchantRaw = (row[header.merchantCol] ?? "").trim();
    const amountRaw = row[header.amountCol] ?? "";
    if (!purchaseRaw || !merchantRaw || !String(amountRaw).trim()) continue;

    const signed = parseCsvAmount(amountRaw);
    if (!Number.isFinite(signed) || signed === 0) continue;

    const purchaseDate = parseDateWithFormat(purchaseRaw, "DMY");
    const billingDate =
      header.billingDateCol >= 0
        ? parseOptionalDate(row[header.billingDateCol] ?? "")
        : null;
    const original =
      header.originalAmountCol >= 0
        ? parseOptionalAmount(row[header.originalAmountCol] ?? "")
        : null;
    const comments =
      header.notesCol >= 0 ? String(row[header.notesCol] ?? "").trim() : "";

    const last4 =
      header.last4Col >= 0 ? normalizeLast4(row[header.last4Col] ?? "") : null;

    parsed.push({
      spread: {
        merchantName: merchantRaw,
        actualPaymentAmount: Math.abs(signed),
        originalAmount: original,
        comments,
        purchaseDate: purchaseRaw.trim(),
        paymentDate:
          header.billingDateCol >= 0
            ? String(row[header.billingDateCol] ?? "").trim()
            : "",
      },
      signed,
      purchaseDate,
      billingDate,
      merchantRaw,
      last4,
    });
  }

  const siblings = parsed.map((p) => p.spread);
  const out: ImportRow[] = [];
  const pendingTagNames: string[] = [];
  let id = startId;

  for (const item of parsed) {
    if (shouldSkipMaxSpreadRow(item.spread, siblings)) continue;

    const installments = parseInstallmentComment(item.spread.comments);
    const amount = Math.abs(item.signed);
    const type: ImportRow["type"] = item.signed < 0 ? "income" : "expense";
    const date = pickRowDate(
      billingSheet,
      item.purchaseDate,
      item.billingDate,
      installments
    );
    const normalized = normalizemerchant(item.merchantRaw);
    const suggestedCategoryId = opts.merchantMemory[normalized] ?? undefined;

    if (item.last4) pendingTagNames.push(item.last4);

    const original = item.spread.originalAmount;
    const note = item.spread.comments || undefined;

    out.push({
      id: `max-${id++}`,
      date,
      merchantDisplay: item.merchantRaw,
      merchantNormalized: normalized,
      amount,
      type,
      categoryId: suggestedCategoryId ?? opts.defaultCategoryId,
      suggestedCategoryId,
      bookId: opts.defaultBookId,
      skip: false,
      isDuplicate: false,
      tags: [],
      pendingTagNames: item.last4 ? [item.last4] : undefined,
      ...(installments ? { installments } : {}),
      ...(note ? { note } : {}),
      ...(original != null &&
      type === "expense" &&
      Math.abs(original - amount) >= 0.005
        ? { originalAmount: original }
        : {}),
    });
  }

  return { rows: out, pendingTagNames, nextId: id };
}

export function detectMaxExport(workbook: ParsedXlsx): boolean {
  return workbook.sheets.some((sheet) => findHeaderRow(sheet) != null);
}

export function extractMaxTransactions(
  workbook: ParsedXlsx,
  opts: {
    merchantMemory: Record<string, string>;
    defaultCategoryId: string;
    defaultBookId: string;
  }
): ExtractorResult {
  const rows: ImportRow[] = [];
  const tagSet = new Set<string>();
  let nextId = 0;

  for (const sheet of workbook.sheets) {
    const part = extractSheet(sheet, opts, nextId);
    rows.push(...part.rows);
    for (const t of part.pendingTagNames) tagSet.add(t);
    nextId = part.nextId;
  }

  return {
    issuer: "max",
    label: "MAX",
    rows,
    pendingTagNames: [...tagSet],
  };
}

export const maxExtractor: CcExtractor = {
  id: "max",
  label: "MAX",
  detect: detectMaxExport,
  extract: extractMaxTransactions,
};