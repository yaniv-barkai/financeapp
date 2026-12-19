import { Timestamp } from "firebase-admin/firestore";
import { getAdminFirestore } from "@/lib/firebase-admin";
import {
  buildCategoryBudgetRows,
  computeExpenseByCategory,
  findNewThresholdCrossings,
  type CategoryBudgetRow,
} from "@/lib/budget";
import { UserSettings } from "@/lib/types";
import {
  daysUntilMonthEnd,
  getMonthRange,
  getNextMonthKey,
  getPeriodKey,
} from "@/lib/utils";
import {
  buildGuideEmailDigest,
  persistGuideEmailState,
} from "@/lib/server/guide-alerts";
import { appPath, resolveAppUrl } from "@/lib/server/app-url";
import {
  loadCategories,
  loadLimits,
  loadMonthTransactions,
  loadMonthlyBudgetAmounts,
} from "@/lib/server/finance-data";

const DEFAULT_THRESHOLDS = [80, 100];
const UNSET_BUDGET_ALERT_DAYS = 7;
const UNSET_BUDGET_STATE_ID = "unset_next_month";

async function isMonthlyBudgetSet(
  uid: string,
  bookId: string,
  monthKey: string
): Promise<boolean> {
  const amounts = await loadMonthlyBudgetAmounts(uid, bookId, monthKey);
  return amounts !== null;
}

async function loadAlertState(
  uid: string,
  monthKey: string
): Promise<Record<string, number>> {
  const snap = await getAdminFirestore()
    .collection(`users/${uid}/alertState`)
    .get();
  const prefix = `${monthKey}_`;
  const map: Record<string, number> = {};
  for (const doc of snap.docs) {
    if (!doc.id.startsWith(prefix)) continue;
    const catId = doc.id.slice(prefix.length);
    const data = doc.data();
    map[catId] = (data.lastThresholdSent as number) ?? 0;
  }
  return map;
}

async function saveAlertState(
  uid: string,
  monthKey: string,
  catId: string,
  threshold: number
): Promise<void> {
  await getAdminFirestore()
    .doc(`users/${uid}/alertState/${monthKey}_${catId}`)
    .set({
      lastThresholdSent: threshold,
      sentAt: Timestamp.now(),
    });
}

async function sendBudgetEmail(
  to: string,
  subject: string,
  html: string
): Promise<string | undefined> {
  const apiKey = process.env.RESEND_API_KEY;
  const from =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    "Finance Alert <onboarding@resend.dev>";
  if (!apiKey) throw new Error("RESEND_API_KEY not configured");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ from, to, subject, html }),
  });

  if (!res.ok) {
    const body = await res.text();
    let detail = body;
    try {
      const parsed = JSON.parse(body) as { message?: string };
      if (parsed.message) detail = parsed.message;
    } catch {
      /* keep raw body */
    }
    throw new Error(`Resend error ${res.status} (to=${to}): ${detail}`);
  }

  try {
    const parsed = (await res.json()) as { id?: string };
    return parsed.id;
  } catch {
    return undefined;
  }
}

async function resolveAlertRecipient(uid: string): Promise<string | undefined> {
  const auth = await import("firebase-admin/auth").then((m) => m.getAuth());
  const userRecord = await auth.getUser(uid);
  const userSnap = await getAdminFirestore().doc(`users/${uid}`).get();
  const settings = userSnap.data() as UserSettings | undefined;
  return (
    process.env.BUDGET_ALERTS_TO?.trim() ||
    settings?.alertSettings?.alertEmail?.trim() ||
    userRecord.email ||
    undefined
  );
}

/** Send a one-off test email to the user's alert address. */
export async function sendTestAlertEmail(
  uid: string
): Promise<{ to: string; id?: string }> {
  const to = await resolveAlertRecipient(uid);
  if (!to) throw new Error("No email address on this account");

  const id = await sendBudgetEmail(
    to,
    "FinanceApp email test",
    `<p>This is a test alert from FinanceApp.</p>
<p>If you received this, Resend delivery is working for <strong>${escapeHtml(to)}</strong>.</p>
<p style="color:#64748b;font-size:12px;">Sent at ${new Date().toISOString()}</p>`
  );
  return { to, id };
}

function formatMoney(amount: number, currency: string): string {
  return new Intl.NumberFormat("he-IL", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
  }).format(amount);
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatMonthLabel(monthKey: string): string {
  const [year, month] = monthKey.split("-").map(Number);
  return new Intl.DateTimeFormat("he-IL", {
    month: "long",
    year: "numeric",
  }).format(new Date(year, month - 1, 1));
}

function statusForPct(pct: number): { label: string; color: string; bg: string } {
  if (pct >= 100) return { label: "חריגה", color: "#991b1b", bg: "#fee2e2" };
  if (pct >= 80) return { label: "אזהרה", color: "#92400e", bg: "#fef3c7" };
  return { label: "תקין", color: "#166534", bg: "#dcfce7" };
}

/** Highest newly crossed threshold per category (for alertState). */
function highestNewThresholdByCategory(
  crossings: { catId: string; threshold: number }[]
): Record<string, number> {
  const map: Record<string, number> = {};
  for (const c of crossings) {
    map[c.catId] = Math.max(map[c.catId] ?? 0, c.threshold);
  }
  return map;
}

/** Dashboard-style category row (matches home Monthly Budget card). */
function dashboardBudgetRowHtml(
  r: CategoryBudgetRow,
  currency: string,
  highlight: boolean
): string {
  const barColor = r.pct >= 100 ? "#ef4444" : r.pct >= 80 ? "#f59e0b" : "#22c55e";
  const amountColor =
    r.pct >= 100 ? "#ef4444" : r.pct >= 80 ? "#d97706" : "#16a34a";
  const amountWeight = r.pct >= 80 ? "700" : "600";
  const width = Math.min(100, Math.max(0, Math.round(r.pct)));
  const remaining = r.limit - r.spent;
  const remainingLabel =
    remaining >= 0
      ? `${formatMoney(remaining, currency)} נותר`
      : `${formatMoney(-remaining, currency)} חריגה`;
  const remainingColor = remaining >= 0 ? "#6b7280" : "#ef4444";
  const icon = escapeHtml(r.icon || "📦");
  const iconColor = escapeHtml(r.color || "#6b7280");
  const bg = highlight ? "#fff7ed" : "#ffffff";
  const badge = highlight
    ? `<span style="display:inline-block;margin-right:6px;padding:1px 6px;border-radius:999px;font-size:10px;font-weight:600;background:#fed7aa;color:#9a3412;">חדש</span>`
    : "";

  return `<tr style="background:${bg};">
    <td style="padding:12px 16px;border-bottom:1px solid #e5e7eb;text-align:right;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" dir="rtl">
        <tr>
          <td style="text-align:right;vertical-align:middle;">
            <span style="font-size:16px;color:${iconColor};margin-left:8px;">${icon}</span>
            <span style="font-size:14px;font-weight:500;color:#111827;">${badge}${escapeHtml(r.name)}</span>
          </td>
          <td style="text-align:left;vertical-align:middle;white-space:nowrap;font-size:12px;font-weight:${amountWeight};color:${amountColor};" dir="ltr">
            ${formatMoney(r.spent, currency)} / ${formatMoney(r.limit, currency)}
          </td>
        </tr>
        <tr>
          <td colspan="2" style="padding-top:8px;">
            <div style="background:#e5e7eb;border-radius:999px;height:6px;overflow:hidden;direction:ltr;">
              <div style="background:${barColor};height:6px;width:${width}%;"></div>
            </div>
            <div style="font-size:12px;margin-top:4px;color:${remainingColor};" dir="ltr">${remainingLabel}</div>
          </td>
        </tr>
      </table>
    </td>
  </tr>`;
}

function buildBudgetDigestHtml(opts: {
  monthKey: string;
  currency: string;
  rows: CategoryBudgetRow[];
  newCrossingCatIds: Set<string>;
}): string {
  const { monthKey, currency, rows, newCrossingCatIds } = opts;
  const monthLabel = formatMonthLabel(monthKey);
  const sorted = [...rows].sort((a, b) => b.pct - a.pct);

  const totalSpent = sorted.reduce((s, r) => s + r.spent, 0);
  const totalLimit = sorted.reduce((s, r) => s + r.limit, 0);
  const totalPct = totalLimit > 0 ? (totalSpent / totalLimit) * 100 : 0;
  const over = sorted.filter((r) => r.pct >= 100);
  const warning = sorted.filter((r) => r.pct >= 80 && r.pct < 100);
  const ok = sorted.filter((r) => r.pct < 80);
  const homeUrl = resolveAppUrl();

  const section = (title: string, items: CategoryBudgetRow[]) => {
    if (!items.length) return "";
    return `
      <h3 style="margin:20px 0 8px;font-size:14px;font-weight:600;color:#111827;text-align:right;">${escapeHtml(title)}</h3>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e5e7eb;border-radius:10px;overflow:hidden;" dir="rtl">
        ${items.map((r) => dashboardBudgetRowHtml(r, currency, newCrossingCatIds.has(r.catId))).join("")}
      </table>`;
  };

  return `<!DOCTYPE html>
<html lang="he" dir="rtl">
<body dir="rtl" style="margin:0;padding:0;background:#f3f4f6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,'Noto Sans Hebrew',sans-serif;direction:rtl;text-align:right;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" dir="rtl" style="background:#f3f4f6;padding:24px 12px;direction:rtl;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" dir="rtl" style="max-width:560px;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e5e7eb;direction:rtl;text-align:right;">
          <tr>
            <td style="padding:20px 24px;background:#111827;color:#ffffff;text-align:right;">
              <div style="font-size:12px;letter-spacing:0.08em;opacity:0.7;">תקציב חודשי</div>
              <div style="font-size:22px;font-weight:700;margin-top:4px;">${escapeHtml(monthLabel)}</div>
              <div style="font-size:13px;margin-top:6px;opacity:0.8;">${over.length} חריגה · ${warning.length} אזהרה</div>
            </td>
          </tr>
          <tr>
            <td style="padding:20px 24px;text-align:right;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" dir="rtl" style="margin-bottom:4px;">
                <tr>
                  <td style="padding:12px;background:#f9fafb;border-radius:8px;border:1px solid #e5e7eb;width:33%;text-align:right;">
                    <div style="font-size:11px;color:#6b7280;">הוצאה</div>
                    <div style="font-size:16px;font-weight:700;color:#111827;margin-top:4px;" dir="ltr">${formatMoney(totalSpent, currency)}</div>
                  </td>
                  <td width="8"></td>
                  <td style="padding:12px;background:#f9fafb;border-radius:8px;border:1px solid #e5e7eb;width:33%;text-align:right;">
                    <div style="font-size:11px;color:#6b7280;">תקציב</div>
                    <div style="font-size:16px;font-weight:700;color:#111827;margin-top:4px;" dir="ltr">${formatMoney(totalLimit, currency)}</div>
                  </td>
                  <td width="8"></td>
                  <td style="padding:12px;background:#f9fafb;border-radius:8px;border:1px solid #e5e7eb;width:33%;text-align:right;">
                    <div style="font-size:11px;color:#6b7280;">סה״כ</div>
                    <div style="font-size:16px;font-weight:700;color:${statusForPct(totalPct).color};margin-top:4px;" dir="ltr">${Math.round(totalPct)}%</div>
                  </td>
                </tr>
              </table>

              ${section(`חריגה (${over.length})`, over)}
              ${section(`אזהרה (${warning.length})`, warning)}
              ${section(`במסלול (${ok.length})`, ok)}

              <p style="margin:24px 0 0;text-align:center;">
                <a href="${escapeHtml(homeUrl)}" style="display:inline-block;padding:10px 18px;background:#111827;color:#ffffff;text-decoration:none;border-radius:8px;font-size:14px;font-weight:600;">פתח את התקציב החודשי</a>
              </p>
              <p style="margin:16px 0 0;font-size:11px;color:#9ca3af;text-align:center;">
                קטגוריות מסומנות ב־״חדש״ חצו סף התראה מאז המייל הקודם.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function buildUnsetBudgetHtml(opts: {
  nextMonthKey: string;
  daysLeft: number;
}): string {
  const { nextMonthKey, daysLeft } = opts;
  const nextLabel = formatMonthLabel(nextMonthKey);
  const categoriesUrl = appPath("/categories");

  return `<!DOCTYPE html>
<html lang="he" dir="rtl">
<body dir="rtl" style="margin:0;padding:0;background:#f3f4f6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,'Noto Sans Hebrew',sans-serif;direction:rtl;text-align:right;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" dir="rtl" style="background:#f3f4f6;padding:24px 12px;direction:rtl;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" dir="rtl" style="max-width:560px;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e5e7eb;direction:rtl;text-align:right;">
          <tr>
            <td style="padding:24px 28px;background:#111827;color:#ffffff;text-align:right;">
              <div style="font-size:12px;letter-spacing:0.08em;opacity:0.7;">חסר מידע לחודש הבא</div>
              <div style="font-size:22px;font-weight:700;margin-top:4px;">${escapeHtml(nextLabel)}</div>
            </td>
          </tr>
          <tr>
            <td style="padding:24px 28px;text-align:right;">
              <p style="margin:0;font-size:15px;color:#111827;line-height:1.6;">
                נותרו ${daysLeft} ימים עד סוף החודש, ועדיין לא הוגדר תקציב לחודש <strong>${escapeHtml(nextLabel)}</strong>.
              </p>
              <p style="margin:12px 0 0;font-size:14px;color:#6b7280;line-height:1.6;">
                הגדרת תקציב חודשי עוזרת לעקוב אחרי הוצאות ולתכנן לפי תשלומים קבועים.
              </p>
              <p style="margin:28px 0 0;text-align:center;">
                <a href="${escapeHtml(categoriesUrl)}" style="display:inline-block;padding:10px 18px;background:#111827;color:#ffffff;text-decoration:none;border-radius:8px;font-size:14px;font-weight:600;">הגדר תקציב לחודש הבא</a>
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

/**
 * Force-send digest + next-month reminder + guide using live Firestore data.
 * Ignores alertState / threshold gates. For manual demos only.
 */
export async function forceSendAlertEmails(
  uid: string
): Promise<{ to: string; sent: string[] }> {
  const userSnap = await getAdminFirestore().doc(`users/${uid}`).get();
  if (!userSnap.exists) throw new Error("User not found");

  const settings = userSnap.data() as UserSettings;
  const bookId = settings.maxSync?.bookId ?? settings.defaultBookId;
  if (!bookId) throw new Error("No book configured");

  const to = await resolveAlertRecipient(uid);
  if (!to) throw new Error("No email address on this account");

  const monthStartDay = settings.monthStartDay ?? 1;
  const monthKey = getPeriodKey(new Date(), monthStartDay);
  const nextMonthKey = getNextMonthKey(monthKey);
  const { start, end } = getMonthRange(monthKey, monthStartDay);
  const currency = settings.currency ?? "ILS";

  const categories = await loadCategories(uid, bookId);
  const [limits, transactions] = await Promise.all([
    loadLimits(uid, bookId, monthKey, categories),
    loadMonthTransactions(uid, bookId, start, end),
  ]);
  const expenseByCategory = computeExpenseByCategory(transactions);
  const rows = buildCategoryBudgetRows(categories, limits, expenseByCategory);
  const newCrossingCatIds = new Set(
    rows.filter((r) => r.pct >= 80).map((r) => r.catId)
  );
  const overCount = rows.filter((r) => r.pct >= 100).length;
  const warnCount = rows.filter((r) => r.pct >= 80 && r.pct < 100).length;

  const digestSubject =
    overCount > 0
      ? `דוח תקציב: ${overCount} חריגה · ${warnCount} אזהרה (${formatMonthLabel(monthKey)})`
      : warnCount > 0
        ? `דוח תקציב: ${warnCount} אזהרות (${formatMonthLabel(monthKey)})`
        : `דוח תקציב (${formatMonthLabel(monthKey)})`;

  const sent: string[] = [];

  await sendBudgetEmail(
    to,
    digestSubject,
    buildBudgetDigestHtml({
      monthKey,
      currency,
      rows,
      newCrossingCatIds,
    })
  );
  sent.push("budget-digest");

  await sendBudgetEmail(
    to,
    `חסר מידע לחודש הבא: תקציב ל־${formatMonthLabel(nextMonthKey)}`,
    buildUnsetBudgetHtml({
      nextMonthKey,
      daysLeft: Math.max(0, daysUntilMonthEnd(new Date())),
    })
  );
  sent.push("next-month-reminder");

  const guideMail = await buildGuideEmailDigest(uid, settings, {
    ignoreState: true,
  });
  if (guideMail) {
    await sendBudgetEmail(to, guideMail.subject, guideMail.html);
    sent.push("guide-digest");
  }

  return { to, sent };
}

export async function runBudgetAlertsForUser(uid: string): Promise<number> {
  const userSnap = await getAdminFirestore().doc(`users/${uid}`).get();
  if (!userSnap.exists) {
  
    return 0;
  }

  const settings = userSnap.data() as UserSettings;
  const alertSettings = settings.alertSettings;
  if (alertSettings?.emailEnabled === false) {
  
    return 0;
  }

  const thresholds = alertSettings?.thresholds?.length
    ? alertSettings.thresholds
    : DEFAULT_THRESHOLDS;

  const bookId = settings.maxSync?.bookId ?? settings.defaultBookId;
  if (!bookId) {
  
    return 0;
  }

  const monthStartDay = settings.monthStartDay ?? 1;
  const monthKey = getPeriodKey(new Date(), monthStartDay);
  const { start, end } = getMonthRange(monthKey, monthStartDay);
  const currency = settings.currency ?? "ILS";
  const nextMonthKey = getNextMonthKey(monthKey);

  const categories = await loadCategories(uid, bookId);
  const [limits, transactions, alreadySentRaw] = await Promise.all([
    loadLimits(uid, bookId, monthKey, categories),
    loadMonthTransactions(uid, bookId, start, end),
    loadAlertState(uid, monthKey),
  ]);

  const ignoreState = process.env.BUDGET_ALERTS_IGNORE_STATE === "1";
  const alreadySent = ignoreState ? {} : alreadySentRaw;

  const to = await resolveAlertRecipient(uid);

  let emailsSent = 0;

  // Reminder: next month budget not set (within last 7 days of month)
  const daysLeft = daysUntilMonthEnd(new Date());
  if (to && daysLeft <= UNSET_BUDGET_ALERT_DAYS) {
    const nextSet = await isMonthlyBudgetSet(uid, bookId, nextMonthKey);
    const unsetStateId = `${monthKey}_${UNSET_BUDGET_STATE_ID}`;
    const unsetAlreadySent = ignoreState
      ? false
      : (
          await getAdminFirestore().doc(`users/${uid}/alertState/${unsetStateId}`).get()
        ).exists;

    if (!nextSet && !unsetAlreadySent) {
      const nextLabel = formatMonthLabel(nextMonthKey);
      const subject = `חסר מידע לחודש הבא: תקציב ל־${nextLabel}`;
      const html = buildUnsetBudgetHtml({
        nextMonthKey,
        daysLeft,
      });
      await sendBudgetEmail(to, subject, html);
      if (!ignoreState) {
        await getAdminFirestore()
          .doc(`users/${uid}/alertState/${unsetStateId}`)
          .set({ lastThresholdSent: 1, sentAt: Timestamp.now() });
      }
      emailsSent += 1;
    }
  }

  const expenseByCategory = computeExpenseByCategory(transactions);
  const rows = buildCategoryBudgetRows(categories, limits, expenseByCategory);
  const crossings = findNewThresholdCrossings(rows, thresholds, alreadySent);


  const highestByCat = crossings.length
    ? highestNewThresholdByCategory(crossings)
    : ({} as Record<string, number>);

  if (crossings.length && to) {
    const newCrossingCatIds = new Set(crossings.map((c) => c.catId));
    const overCount = rows.filter((r) => r.pct >= 100).length;
    const warnCount = rows.filter((r) => r.pct >= 80 && r.pct < 100).length;

    const subject =
      overCount > 0
        ? `דוח תקציב: ${overCount} חריגה · ${warnCount} אזהרה (${formatMonthLabel(monthKey)})`
        : `דוח תקציב: ${warnCount} אזהרות (${formatMonthLabel(monthKey)})`;

    const html = buildBudgetDigestHtml({
      monthKey,
      currency,
      rows,
      newCrossingCatIds,
    });

    await sendBudgetEmail(to, subject, html);

    if (!ignoreState) {
      await Promise.all(
        Object.entries(highestByCat).map(([catId, threshold]) =>
          saveAlertState(uid, monthKey, catId, threshold)
        )
      );
    }

    emailsSent += 1;
  }

  // Guide digest (setup / weekly / mismatch) — same cron, separate combined email
  const skipMismatch = new Set<string>();
  for (const [catId, thr] of Object.entries({ ...alreadySent, ...highestByCat })) {
    if (thr >= 100) skipMismatch.add(catId);
  }
  const guideMail = await buildGuideEmailDigest(uid, settings, {
    ignoreState,
    skipMismatchCatIds: skipMismatch,
  });
  if (guideMail && to) {
    await sendBudgetEmail(to, guideMail.subject, guideMail.html);
    await persistGuideEmailState(uid, guideMail.stateIds, ignoreState);
    emailsSent += 1;
  }

  return emailsSent;
}

export async function runBudgetAlertsForAllConfiguredUsers(): Promise<number> {
  const snap = await getAdminFirestore().collection("users").get();
  let total = 0;
  const errors: string[] = [];
  for (const doc of snap.docs) {
    const data = doc.data() as UserSettings;
    if (data.alertSettings?.emailEnabled === false) continue;
    try {
      total += await runBudgetAlertsForUser(doc.id);
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      console.error(`[budget-alerts] uid=${doc.id}: ${message}`);
      errors.push(`${doc.id}: ${message}`);
    }
  }
  if (errors.length > 0 && total === 0) {
    throw new Error(`Budget alerts failed: ${errors.join("; ")}`);
  }
  return total;
}
