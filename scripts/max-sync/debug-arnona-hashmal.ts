import "./load-env.js";
import { getDb } from "./firebase.js";
import { israelCalendarDay, requireEnv } from "./utils.js";

async function main() {
  const uid = requireEnv("SYNC_USER_UID");
  const bookId = requireEnv("SYNC_BOOK_ID");
  const snap = await getDb()
    .collection(`users/${uid}/books/${bookId}/transactions`)
    .where("source", "==", "max")
    .get();

  const keywords = ["חשמל", "ארנונ", "עירי", "מוניציפ"];
  const rows: Array<Record<string, unknown>> = [];
  for (const doc of snap.docs) {
    const d = doc.data();
    const merchant = String(d.merchantDisplay ?? "");
    const note = String(d.note ?? "");
    const hay = merchant + " " + note;
    if (!keywords.some((k) => hay.includes(k))) continue;
    const date = d.date?.toDate?.() as Date | undefined;
    rows.push({
      id: doc.id,
      day: date ? israelCalendarDay(date) : null,
      amount: d.amount,
      merchant,
      note,
      installments: d.installments ?? null,
      originalAmount: d.originalAmount ?? null,
      sourceKey: d.sourceKey ?? null,
      createdAt: d.createdAt?.toDate?.()?.toISOString?.() ?? null,
    });
  }
  rows.sort((a, b) =>
    String(a.day).localeCompare(String(b.day)) ||
    String(a.createdAt).localeCompare(String(b.createdAt))
  );
  console.log(JSON.stringify(rows, null, 2));
  console.log("count", rows.length);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
