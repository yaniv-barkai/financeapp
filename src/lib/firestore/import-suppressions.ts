import {
  collection,
  doc,
  getDocs,
  query,
  where,
  writeBatch,
  Timestamp,
} from "firebase/firestore";
import { db } from "../firebase";
import { assertOwner } from "./auth";

export interface ImportSuppression {
  id: string;
  softKey: string;
  /** Israel calendar day (YYYY-MM-DD) for range queries. */
  day: string;
  amount: number;
  merchantNormalized: string;
  bookId: string;
  reason: "deleted";
  createdAt?: Timestamp;
}

/** Deterministic Firestore doc id from a soft key (safe for Hebrew / punctuation). */
export function importSuppressionDocId(softKey: string): string {
  const bytes = new TextEncoder().encode(softKey);
  let binary = "";
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function suppressionsRef(uid: string) {
  assertOwner(uid);
  return collection(db, "users", uid, "importSuppressions");
}

/** Load suppressions whose Israel day falls in [startDay, endDay] inclusive. */
export async function getImportSuppressionsByDayRange(
  uid: string,
  startDay: string,
  endDay: string
): Promise<ImportSuppression[]> {
  assertOwner(uid);
  const snap = await getDocs(
    query(
      suppressionsRef(uid),
      where("day", ">=", startDay),
      where("day", "<=", endDay)
    )
  );
  return snap.docs.map(
    (d) => ({ id: d.id, ...d.data() }) as ImportSuppression
  );
}

/** Drop suppressions after the user intentionally re-imports those fingerprints. */
export async function clearImportSuppressions(
  uid: string,
  softKeys: string[]
): Promise<void> {
  assertOwner(uid);
  const unique = [...new Set(softKeys.filter(Boolean))];
  if (unique.length === 0) return;

  const CHUNK = 400;
  for (let i = 0; i < unique.length; i += CHUNK) {
    const batch = writeBatch(db);
    for (const softKey of unique.slice(i, i + CHUNK)) {
      batch.delete(doc(suppressionsRef(uid), importSuppressionDocId(softKey)));
    }
    await batch.commit();
  }
}
