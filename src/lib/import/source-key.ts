import { Timestamp } from "firebase/firestore";
import { ImportRow, ImportSkipReason, Transaction } from "@/lib/types";

export interface SoftKeyHit {
  reason: ImportSkipReason;
  bookId?: string;
}

/** Calendar day in Israel — matches MAX sync / IL bank exports. */
export function israelCalendarDay(date: Date): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jerusalem",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

/** Stable tag fingerprint: sorted unique ids (empty → ""). */
export function tagsFingerprint(tags: string[] | undefined | null): string {
  if (!tags?.length) return "";
  return [...new Set(tags.filter(Boolean))].sort().join(",");
}

/**
 * Soft fingerprint (may include tags). Prefer `buildDuplicateMatchKey` for
 * whether a row already exists — card tags often differ between sync and re-import.
 */
export function buildSoftSourceKey(
  date: Date,
  amount: number,
  merchantNormalized: string,
  tags?: string[] | null,
  installments?: { number: number; total: number } | null
): string {
  const day = israelCalendarDay(date);
  let key = `${day}:${amount.toFixed(2)}:${merchantNormalized}`;
  const tagFp = tagsFingerprint(tags);
  if (tagFp) key += `:tags:${tagFp}`;
  if (installments) key += `:${installments.number}/${installments.total}`;
  return key;
}

/**
 * Duplicate identity = Israel calendar day + amount + merchant (+ installments).
 * Tags are intentionally ignored so Excel re-imports with card last-4 tags still
 * match existing txs from MAX sync / earlier imports without those tags.
 */
export function buildDuplicateMatchKey(
  date: Date,
  amount: number,
  merchantNormalized: string,
  installments?: { number: number; total: number } | null
): string {
  return buildSoftSourceKey(date, amount, merchantNormalized, null, installments);
}

/** Stored on Transaction.sourceKey — prefix keeps origin clear. */
export function buildImportSourceKey(
  source: "csv" | "max",
  date: Date,
  amount: number,
  merchantNormalized: string,
  tags?: string[] | null,
  installments?: { number: number; total: number } | null
): string {
  return `${source}:${buildSoftSourceKey(date, amount, merchantNormalized, tags, installments)}`;
}

/** Strip known prefixes so csv/max keys compare equal for soft matching. */
export function softKeyFromStored(sourceKey: string): string {
  return sourceKey.replace(/^(max|csv|isracard):/, "");
}

/** Match key for an existing transaction (tags ignored). */
export function softKeyFromTransaction(tx: {
  date: Date | Timestamp;
  amount: number;
  merchantNormalized?: string;
  tags?: string[];
  installments?: { number: number; total: number };
  sourceKey?: string;
}): string | null {
  const date =
    tx.date instanceof Timestamp
      ? tx.date.toDate()
      : tx.date instanceof Date
        ? tx.date
        : null;
  if (!date || tx.amount == null) return null;

  const merchant = (tx.merchantNormalized ?? "").trim();
  if (merchant) {
    return buildDuplicateMatchKey(date, tx.amount, merchant, tx.installments);
  }
  if (tx.sourceKey) {
    // Drop optional :tags:… segment so stored keys with card tags still match.
    return softKeyFromStored(tx.sourceKey).replace(/:tags:[^:]+/, "");
  }
  return null;
}

/** Count how many times each duplicate match key already exists in the book. */
export function countExistingSoftKeys(txs: Transaction[]): Map<string, number> {
  const counts = new Map<string, number>();
  for (const tx of txs) {
    const soft = softKeyFromTransaction(tx);
    if (!soft) continue;
    counts.set(soft, (counts.get(soft) ?? 0) + 1);
  }
  return counts;
}

const SKIP_REASON_RANK: Record<ImportSkipReason, number> = {
  duplicate: 0,
  other_book: 1,
  deleted: 2,
};

/**
 * Build per-soft-key hit queues from live txs (all books) + deleted suppressions.
 * Prefer same-book matches, then other books, then deletions when assigning reasons.
 */
export function collectSoftKeyHits(
  targetBookId: string,
  txsByBook: Map<string, Transaction[]>,
  suppressedSoftKeys: Iterable<string>
): Map<string, SoftKeyHit[]> {
  const map = new Map<string, SoftKeyHit[]>();
  const push = (key: string, hit: SoftKeyHit) => {
    const arr = map.get(key) ?? [];
    arr.push(hit);
    map.set(key, arr);
  };

  for (const [bookId, txs] of txsByBook) {
    for (const tx of txs) {
      const soft = softKeyFromTransaction(tx);
      if (!soft) continue;
      push(soft, {
        reason: bookId === targetBookId ? "duplicate" : "other_book",
        bookId,
      });
    }
  }
  for (const soft of suppressedSoftKeys) {
    if (!soft) continue;
    push(soft, { reason: "deleted" });
  }

  for (const [key, hits] of map) {
    hits.sort(
      (a, b) => SKIP_REASON_RANK[a.reason] - SKIP_REASON_RANK[b.reason]
    );
    map.set(key, hits);
  }
  return map;
}

/**
 * Mark rows that match live expenses or deleted suppressions (day + amount + merchant).
 * Occurrence-based: if we know N fingerprints and the file has M, min(N,M) are skipped.
 */
export function markKnownRows(
  rows: ImportRow[],
  hits: Map<string, SoftKeyHit[]>,
  source: "csv" | "max" = "csv"
): ImportRow[] {
  const remaining = new Map<string, SoftKeyHit[]>();
  for (const [key, list] of hits) {
    remaining.set(key, [...list]);
  }

  return rows.map((row) => {
    const soft = buildDuplicateMatchKey(
      row.date,
      row.amount,
      row.merchantNormalized,
      row.installments
    );
    const sourceKey = buildImportSourceKey(
      source,
      row.date,
      row.amount,
      row.merchantNormalized,
      row.tags,
      row.installments
    );
    const queue = remaining.get(soft);
    if (queue && queue.length > 0) {
      const hit = queue.shift()!;
      return {
        ...row,
        sourceKey,
        isDuplicate: true,
        skip: true,
        skipReason: hit.reason,
        matchedBookId: hit.bookId,
      };
    }
    return {
      ...row,
      sourceKey,
      isDuplicate: false,
      skipReason: undefined,
      matchedBookId: undefined,
    };
  });
}

/**
 * Mark rows that already exist in `existingCounts` (day + amount + merchant).
 * Occurrence-based: if DB has N matches and the file has M, min(N,M) are
 * duplicates and the rest stay new.
 */
export function markDuplicateRows(
  rows: ImportRow[],
  existingCounts: Map<string, number>,
  source: "csv" | "max" = "csv"
): ImportRow[] {
  const hits = new Map<string, SoftKeyHit[]>();
  for (const [soft, n] of existingCounts) {
    hits.set(
      soft,
      Array.from({ length: n }, () => ({ reason: "duplicate" as const }))
    );
  }
  return markKnownRows(rows, hits, source);
}

/** Inclusive padded range for loading existing txs (timezone buffer). */
export function importDateRange(rows: ImportRow[]): { start: Date; end: Date } | null {
  if (rows.length === 0) return null;
  let min = rows[0].date.getTime();
  let max = min;
  for (const r of rows) {
    const t = r.date.getTime();
    if (t < min) min = t;
    if (t > max) max = t;
  }
  const dayMs = 24 * 60 * 60 * 1000;
  return {
    start: new Date(min - dayMs),
    end: new Date(max + dayMs),
  };
}
