import { Timestamp } from "firebase-admin/firestore";
import { getDb } from "./firebase.js";
import { buildSourceKey, israelCalendarDay, normalizeMerchant } from "./utils.js";

export interface ScrapedRow {
  date: Date;
  amount: number;
  merchantDisplay: string;
  merchantNormalized: string;
  sourceKey: string;
  /** Key under the billing date — how syncs before purchase-date mapping stored this row. */
  legacySourceKey?: string;
  note?: string;
  installments?: { number: number; total: number };
  originalAmount?: number;
}

export interface CategoryDoc {
  id: string;
  name: string;
  nameEn?: string;
  icon?: string;
  type: string;
}

export async function loadCategories(uid: string, bookId: string): Promise<CategoryDoc[]> {
  const snap = await getDb()
    .collection(`users/${uid}/books/${bookId}/categories`)
    .orderBy("order")
    .get();
  return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<CategoryDoc, "id">) }));
}

export async function loadMerchantMemory(
  uid: string,
  bookId: string
): Promise<Record<string, string>> {
  const snap = await getDb().collection(`users/${uid}/books/${bookId}/merchants`).get();
  const map: Record<string, string> = {};
  for (const doc of snap.docs) {
    const data = doc.data();
    if (data.defaultCategoryId) map[doc.id] = data.defaultCategoryId as string;
  }
  return map;
}

function addKnownKey(keys: Set<string>, key: string) {
  keys.add(key);
  // Soft form (no source prefix) so suppressions / other-book csv keys match MAX rows.
  const soft = key.replace(/^(max|csv|isracard):/, "");
  if (soft !== key) keys.add(soft);
  keys.add(`max:${soft}`);
}

export async function loadBookIds(uid: string): Promise<string[]> {
  const snap = await getDb().collection(`users/${uid}/books`).get();
  return snap.docs.map((d) => d.id);
}

/**
 * Known fingerprints across all books + deleted-import suppressions.
 * Includes soft keys so moved / deleted expenses are not re-synced.
 */
export async function loadExistingSourceKeys(
  uid: string,
  bookId: string,
  start: Date,
  end: Date = new Date(),
  allBookIds?: string[]
): Promise<Set<string>> {
  const db = getDb();
  const bookIds = [...new Set([bookId, ...(allBookIds ?? [])])];
  const keys = new Set<string>();

  for (const bid of bookIds) {
    const snap = await db
      .collection(`users/${uid}/books/${bid}/transactions`)
      .where("date", ">=", Timestamp.fromDate(start))
      .get();

    for (const doc of snap.docs) {
      const data = doc.data();
      if (data.sourceKey) addKnownKey(keys, data.sourceKey as string);
      // Rebuild with Israel calendar day so legacy UTC-day keys still dedup
      // against new scrapes (same local day, different UTC midnight shapes).
      const date = data.date?.toDate?.() as Date | undefined;
      const amount = data.amount as number | undefined;
      const merchant = data.merchantNormalized as string | undefined;
      const installments = data.installments as
        | { number: number; total: number }
        | undefined;
      if (date && amount != null && merchant) {
        addKnownKey(keys, buildSourceKey(date, amount, merchant, installments));
        // Legacy keys (pre-installment suffix) still block re-import.
        if (installments) {
          addKnownKey(keys, buildSourceKey(date, amount, merchant));
        }
      }
    }
  }

  const startDay = israelCalendarDay(start);
  const endDay = israelCalendarDay(end);
  const suppressed = await db
    .collection(`users/${uid}/importSuppressions`)
    .where("day", ">=", startDay)
    .where("day", "<=", endDay)
    .get();
  for (const doc of suppressed.docs) {
    const softKey = doc.data().softKey as string | undefined;
    if (softKey) addKnownKey(keys, softKey);
  }

  return keys;
}

export async function importRows(
  uid: string,
  bookId: string,
  rows: Array<{
    date: Date;
    amount: number;
    merchantDisplay: string;
    merchantNormalized: string;
    categoryId: string;
    sourceKey: string;
    note?: string;
    installments?: { number: number; total: number };
    originalAmount?: number;
  }>,
  opts?: { skipMemoryCategoryIds?: Set<string> }
): Promise<number> {
  if (!rows.length) return 0;

  const db = getDb();
  const CHUNK = 400;
  let imported = 0;
  const skipMemory = opts?.skipMemoryCategoryIds ?? new Set<string>();

  for (let i = 0; i < rows.length; i += CHUNK) {
    const batch = db.batch();
    const chunk = rows.slice(i, i + CHUNK);
    const merchantUpdates = new Map<string, { display: string; categoryId: string }>();

    for (const row of chunk) {
      const ref = db.collection(`users/${uid}/books/${bookId}/transactions`).doc();
      batch.set(ref, {
        type: "expense",
        amount: row.amount,
        categoryId: row.categoryId,
        merchantDisplay: row.merchantDisplay,
        merchantNormalized: row.merchantNormalized,
        date: Timestamp.fromDate(row.date),
        tags: [],
        source: "max",
        sourceKey: row.sourceKey,
        ...(row.note ? { note: row.note } : {}),
        ...(row.installments ? { installments: row.installments } : {}),
        ...(row.originalAmount != null ? { originalAmount: row.originalAmount } : {}),
        createdAt: Timestamp.now(),
      });
      // Don't bake "unknown" into auto-memory — next sync should still try AI.
      if (!skipMemory.has(row.categoryId)) {
        merchantUpdates.set(row.merchantNormalized, {
          display: row.merchantDisplay,
          categoryId: row.categoryId,
        });
      }
      imported++;
    }

    for (const [normalized, m] of merchantUpdates) {
      const mRef = db.doc(`users/${uid}/books/${bookId}/merchants/${normalized}`);
      batch.set(
        mRef,
        {
          displayName: m.display,
          defaultCategoryId: m.categoryId,
          lastSeenAt: Timestamp.now(),
        },
        { merge: true }
      );
    }

    await batch.commit();
  }

  return imported;
}

export function pickDefaultCategoryId(categories: CategoryDoc[]): string {
  const expense = categories.filter((c) => c.type === "expense");
  return expense[0]?.id ?? categories[0]?.id ?? "uncategorized";
}

/** Fallback bucket when memory + AI both miss — prefer Other/Unknown, never first expense. */
export function pickUnknownCategoryId(categories: CategoryDoc[]): string {
  const expense = categories.filter((c) => c.type === "expense");
  const match = expense.find((c) => {
    const en = (c.nameEn ?? "").trim().toLowerCase();
    const he = (c.name ?? "").trim();
    return (
      en === "other" ||
      en === "unknown" ||
      he === "אחר" ||
      he === "לא ידוע"
    );
  });
  return match?.id ?? expense[expense.length - 1]?.id ?? "uncategorized";
}

export { normalizeMerchant };
