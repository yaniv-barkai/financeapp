import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { Timestamp } from "firebase/firestore";
import {
  buildSoftSourceKey,
  buildDuplicateMatchKey,
  buildImportSourceKey,
  tagsFingerprint,
  markDuplicateRows,
  markKnownRows,
  collectSoftKeyHits,
  countExistingSoftKeys,
  softKeyFromTransaction,
} from "./source-key";
import { ImportRow, Transaction } from "@/lib/types";

function row(partial: Partial<ImportRow> & Pick<ImportRow, "id" | "date" | "amount" | "merchantNormalized">): ImportRow {
  return {
    merchantDisplay: partial.merchantDisplay ?? partial.merchantNormalized,
    type: "expense",
    categoryId: "cat1",
    bookId: "book1",
    skip: false,
    tags: [],
    ...partial,
  };
}

describe("tagsFingerprint", () => {
  it("sorts and dedupes tag ids", () => {
    assert.equal(tagsFingerprint(["b", "a", "b"]), "a,b");
    assert.equal(tagsFingerprint([]), "");
    assert.equal(tagsFingerprint(undefined), "");
  });
});

describe("buildSoftSourceKey", () => {
  it("uses Israel calendar day + amount + merchant", () => {
    // 2026-03-15 12:00 UTC → still 15th in Israel (UTC+2/+3)
    const d = new Date("2026-03-15T12:00:00.000Z");
    assert.equal(
      buildSoftSourceKey(d, 19.9, "פינק מרקט"),
      "2026-03-15:19.90:פינק מרקט"
    );
  });

  it("appends tags when present", () => {
    const d = new Date("2026-03-15T12:00:00.000Z");
    assert.equal(
      buildSoftSourceKey(d, 19.9, "פינק מרקט", ["tag-b", "tag-a"]),
      "2026-03-15:19.90:פינק מרקט:tags:tag-a,tag-b"
    );
  });

  it("does not append tags segment when empty", () => {
    const d = new Date("2026-03-15T12:00:00.000Z");
    assert.equal(
      buildSoftSourceKey(d, 10, "shop", []),
      "2026-03-15:10.00:shop"
    );
  });
});

describe("buildDuplicateMatchKey", () => {
  it("ignores tags", () => {
    const d = new Date("2026-03-15T12:00:00.000Z");
    assert.equal(
      buildDuplicateMatchKey(d, 19.9, "פינק מרקט"),
      "2026-03-15:19.90:פינק מרקט"
    );
    assert.equal(
      buildDuplicateMatchKey(d, 19.9, "פינק מרקט"),
      buildSoftSourceKey(d, 19.9, "פינק מרקט", ["card-3045"])
        .replace(/:tags:[^:]+/, "")
    );
  });
});

describe("buildImportSourceKey", () => {
  it("prefixes source", () => {
    const d = new Date("2026-03-15T12:00:00.000Z");
    assert.equal(
      buildImportSourceKey("csv", d, 10, "shop", ["t1"]),
      "csv:2026-03-15:10.00:shop:tags:t1"
    );
  });
});

describe("softKeyFromTransaction", () => {
  it("ignores tags when matching existing txs", () => {
    const soft = softKeyFromTransaction({
      date: Timestamp.fromDate(new Date("2026-03-15T12:00:00.000Z")),
      amount: 50,
      merchantNormalized: "cafe",
      tags: ["card-1234"],
    });
    assert.equal(soft, "2026-03-15:50.00:cafe");
  });

  it("strips tags from stored sourceKey fallback", () => {
    const soft = softKeyFromTransaction({
      date: Timestamp.fromDate(new Date("2026-03-15T12:00:00.000Z")),
      amount: 50,
      sourceKey: "max:2026-03-15:50.00:cafe:tags:abc",
    });
    assert.equal(soft, "2026-03-15:50.00:cafe");
  });
});

describe("markDuplicateRows", () => {
  const day = new Date("2026-03-15T12:00:00.000Z");

  it("marks matches as duplicates even when tags differ", () => {
    const existing = countExistingSoftKeys([
      {
        id: "tx1",
        type: "expense",
        amount: 100,
        categoryId: "c",
        merchantNormalized: "shop",
        date: Timestamp.fromDate(day),
        tags: [],
        createdAt: Timestamp.now(),
      } as Transaction,
    ]);

    const rows = markDuplicateRows(
      [
        row({
          id: "r1",
          date: day,
          amount: 100,
          merchantNormalized: "shop",
          tags: ["card-1"],
        }),
        row({
          id: "r2",
          date: day,
          amount: 100,
          merchantNormalized: "shop",
          tags: [],
        }),
        row({
          id: "r3",
          date: day,
          amount: 200,
          merchantNormalized: "shop",
          tags: ["card-1"],
        }),
      ],
      existing
    );

    // One existing "shop"/100 → first file row consumes it; second stays new
    assert.equal(rows[0].isDuplicate, true);
    assert.equal(rows[0].skip, true);
    assert.ok(rows[0].sourceKey?.startsWith("csv:"));
    assert.equal(rows[1].isDuplicate, false);
    assert.equal(rows[1].skip, false);
    assert.equal(rows[2].isDuplicate, false);
  });

  it("uses occurrence counts for same fingerprint", () => {
    const existing = countExistingSoftKeys([
      {
        id: "tx1",
        type: "expense",
        amount: 12,
        categoryId: "c",
        merchantNormalized: "coffee",
        date: Timestamp.fromDate(day),
        tags: [],
        createdAt: Timestamp.now(),
      } as Transaction,
    ]);

    const rows = markDuplicateRows(
      [
        row({ id: "a", date: day, amount: 12, merchantNormalized: "coffee" }),
        row({ id: "b", date: day, amount: 12, merchantNormalized: "coffee" }),
      ],
      existing
    );

    assert.equal(rows[0].isDuplicate, true);
    assert.equal(rows[1].isDuplicate, false);
  });

  it("keeps both when nothing exists yet", () => {
    const rows = markDuplicateRows(
      [
        row({ id: "a", date: day, amount: 12, merchantNormalized: "coffee" }),
        row({ id: "b", date: day, amount: 12, merchantNormalized: "coffee" }),
      ],
      new Map()
    );
    assert.equal(rows.every((r) => !r.isDuplicate), true);
    assert.equal(rows.every((r) => r.sourceKey), true);
  });
});

describe("collectSoftKeyHits + markKnownRows", () => {
  const day = new Date("2026-03-15T12:00:00.000Z");

  function tx(partial: Partial<Transaction> & Pick<Transaction, "id" | "amount" | "merchantNormalized">): Transaction {
    return {
      type: "expense",
      categoryId: "c",
      date: Timestamp.fromDate(day),
      tags: [],
      createdAt: Timestamp.now(),
      ...partial,
    } as Transaction;
  }

  it("marks expenses that live in another book", () => {
    const txsByBook = new Map([
      ["book-a", [] as Transaction[]],
      [
        "book-b",
        [tx({ id: "1", amount: 40, merchantNormalized: "refund-shop" })],
      ],
    ]);
    const hits = collectSoftKeyHits("book-a", txsByBook, []);
    const rows = markKnownRows(
      [
        row({
          id: "r1",
          bookId: "book-a",
          date: day,
          amount: 40,
          merchantNormalized: "refund-shop",
        }),
      ],
      hits
    );
    assert.equal(rows[0].isDuplicate, true);
    assert.equal(rows[0].skipReason, "other_book");
    assert.equal(rows[0].matchedBookId, "book-b");
  });

  it("marks previously deleted expenses", () => {
    const soft = buildDuplicateMatchKey(day, 19.9, "פינק מרקט");
    const hits = collectSoftKeyHits("book-a", new Map([["book-a", []]]), [soft]);
    const rows = markKnownRows(
      [
        row({
          id: "r1",
          date: day,
          amount: 19.9,
          merchantNormalized: "פינק מרקט",
        }),
      ],
      hits
    );
    assert.equal(rows[0].isDuplicate, true);
    assert.equal(rows[0].skipReason, "deleted");
  });

  it("prefers same-book match over deleted when both exist", () => {
    const soft = buildDuplicateMatchKey(day, 10, "cafe");
    const txsByBook = new Map([
      ["book-a", [tx({ id: "1", amount: 10, merchantNormalized: "cafe" })]],
    ]);
    const hits = collectSoftKeyHits("book-a", txsByBook, [soft]);
    const rows = markKnownRows(
      [row({ id: "r1", date: day, amount: 10, merchantNormalized: "cafe" })],
      hits
    );
    assert.equal(rows[0].skipReason, "duplicate");
    assert.equal(rows[0].matchedBookId, "book-a");
  });
});
