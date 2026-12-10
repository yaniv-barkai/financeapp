/**
 * Dump raw Max API rows for electricity / municipality merchants.
 * Usage: npx tsx debug-raw-utilities.ts
 */
import "./load-env.js";
import { writeFileSync } from "node:fs";
import { createScraper, CompanyTypes } from "@sergienko4/israeli-bank-scrapers";
import { extractMaxTxnRows, type MaxRawTxn } from "./max-installments.js";
import { keepEventLoopAlive, requireEnv } from "./utils.js";

function subtractDays(date: Date, days: number): Date {
  const d = new Date(date);
  d.setDate(d.getDate() - days);
  return d;
}

function match(row: MaxRawTxn): boolean {
  const name = String(row.merchantName ?? "");
  return ["חשמל", "ארנונ", "עירי", "עירית", "מוניציפ", "ביטוח לאומי"].some((k) =>
    name.includes(k)
  );
}

async function main() {
  const username = requireEnv("MAX_USERNAME");
  const password = requireEnv("MAX_PASSWORD");
  const startDate = subtractDays(new Date(), Number(process.env.PREVIEW_DAYS ?? "120"));
  const capturedBodies: unknown[] = [];

  const scraper = createScraper({
    companyId: CompanyTypes.Max,
    startDate,
    futureMonthsToScrape: 3,
    defaultTimeout: 120000,
    preparePage: async (page) => {
      page.on("response", async (response) => {
        try {
          const url = response.url();
          if (!/getTransactionsAndGraphs|transactionDetails/i.test(url)) return;
          const json = await response.json();
          capturedBodies.push(json);
        } catch {
          /* ignore */
        }
      });
    },
  });

  const result = await keepEventLoopAlive(() =>
    scraper.scrape({ username, password })
  );
  if (!result.success) {
    throw new Error(result.errorMessage ?? result.errorType ?? "scrape failed");
  }

  const rawRows: MaxRawTxn[] = [];
  for (const body of capturedBodies) rawRows.push(...extractMaxTxnRows(body));
  const matched = rawRows.filter(match);

  const slim = matched.map((r) => ({
    merchantName: r.merchantName,
    actualPaymentAmount: r.actualPaymentAmount,
    originalAmount: r.originalAmount,
    comments: r.comments,
    purchaseDate: r.purchaseDate,
    paymentDate: r.paymentDate,
    arn: r.arn,
    dealData: (r as { dealData?: unknown }).dealData ?? null,
  }));

  writeFileSync("last-raw-utilities.json", JSON.stringify(slim, null, 2));
  console.log(`Matched ${slim.length} raw rows (of ${rawRows.length}). Saved last-raw-utilities.json`);
  for (const r of slim) {
    console.log(
      `${String(r.purchaseDate).slice(0, 10)} pay=${String(r.paymentDate).slice(0, 10)} ` +
        `${Number(r.actualPaymentAmount).toFixed(2).padStart(10)} orig=${r.originalAmount} ` +
        `comment=${JSON.stringify(r.comments)} | ${r.merchantName}`
    );
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
