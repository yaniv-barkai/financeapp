/**
 * Send improved alert emails.
 * - If Firebase Admin is configured: live digest + reminder + guide from Firestore.
 * - Otherwise: reminder + guide templates only (no invented budget numbers).
 *
 * Usage: npx tsx scripts/force-send-alert-emails.ts
 */
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

function loadEnvFile(filePath: string) {
  if (!existsSync(filePath)) return;
  for (const line of readFileSync(filePath, "utf8").split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq <= 0) continue;
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if (
      (value.startsWith("'") && value.endsWith("'")) ||
      (value.startsWith('"') && value.endsWith('"'))
    ) {
      value = value.slice(1, -1);
    }
    if (process.env[key] === undefined) process.env[key] = value;
  }
}

loadEnvFile(resolve(process.cwd(), ".env.local"));
loadEnvFile(resolve(process.cwd(), ".env"));

function hasFirebaseAdmin(): boolean {
  if (process.env.FIREBASE_SERVICE_ACCOUNT_KEY?.trim()) {
    return process.env.FIREBASE_SERVICE_ACCOUNT_KEY.trim() !== "[SENSITIVE]";
  }
  const file = process.env.FIREBASE_SERVICE_ACCOUNT_KEY_FILE?.trim();
  if (!file) return false;
  return existsSync(resolve(process.cwd(), file));
}

async function sendEmail(to: string, subject: string, html: string) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) throw new Error("RESEND_API_KEY not configured");
  const from =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    "Finance Alert <onboarding@resend.dev>";
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ from, to, subject, html }),
  });
  const body = await res.text();
  if (!res.ok) throw new Error(`Resend ${res.status}: ${body}`);
  return JSON.parse(body) as { id?: string };
}

async function sendWithoutFirebase(to: string) {
  const { appPath } = await import("../src/lib/server/app-url");
  const { translations } = await import("../src/lib/i18n");
  const t = translations.he;
  const categoriesUrl = appPath("/categories");
  const homeUrl = appPath("/");
  const importUrl = appPath("/import");
  const sent: Array<{ kind: string; id?: string; subject: string }> = [];

  {
    const subject = "חסר מידע לחודש הבא: תקציב ל־דצמבר 2026";
    const html = `<!DOCTYPE html>
<html lang="he" dir="rtl">
<body dir="rtl" style="margin:0;padding:0;background:#f3f4f6;font-family:system-ui,sans-serif;direction:rtl;text-align:right;">
  <table width="100%" cellpadding="0" cellspacing="0" dir="rtl" style="background:#f3f4f6;padding:24px 12px;">
    <tr><td align="center">
      <table width="100%" style="max-width:560px;background:#fff;border-radius:12px;overflow:hidden;border:1px solid #e5e7eb;">
        <tr><td style="padding:24px 28px;background:#111827;color:#fff;text-align:right;">
          <div style="font-size:12px;opacity:.7;">חסר מידע לחודש הבא</div>
          <div style="font-size:22px;font-weight:700;margin-top:4px;">דצמבר 2026</div>
        </td></tr>
        <tr><td style="padding:24px 28px;text-align:right;">
          <p style="margin:0;font-size:15px;line-height:1.6;">נותרו 0 ימים עד סוף החודש, ועדיין לא הוגדר תקציב לחודש <strong>דצמבר 2026</strong>.</p>
          <p style="margin:12px 0 0;font-size:14px;color:#6b7280;line-height:1.6;">הגדרת תקציב חודשי עוזרת לעקוב אחרי הוצאות ולתכנן לפי תשלומים קבועים.</p>
          <p style="margin:28px 0 0;text-align:center;">
            <a href="${categoriesUrl}" style="display:inline-block;padding:10px 18px;background:#111827;color:#fff;text-decoration:none;border-radius:8px;font-size:14px;font-weight:600;">הגדר תקציב לחודש הבא</a>
          </p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body></html>`;
    const result = await sendEmail(to, subject, html);
    sent.push({ kind: "next-month-reminder", id: result.id, subject });
  }

  {
    const items = [
      {
        title: t.guide_habit_budget_next_title,
        reason: t.guide_habit_budget_next_reason,
        href: categoriesUrl,
      },
      {
        title: t.guide_habit_weekly_activity_title,
        reason: t.guide_habit_weekly_activity_reason,
        href: homeUrl,
      },
      {
        title: t.guide_setup_import_title,
        reason: t.guide_setup_import_reason,
        href: importUrl,
      },
    ];
    const primary = items[0]!;
    const subject = `תזכורת: ${primary.title}`;
    const rows = items
      .map(
        (item) => `<tr>
        <td style="padding:16px 0;border-bottom:1px solid #e5e7eb;text-align:right;">
          <div style="font-weight:600;font-size:15px;margin-bottom:4px;color:#111827;">${item.title}</div>
          <div style="color:#6b7280;font-size:14px;line-height:1.5;margin-bottom:12px;">${item.reason}</div>
          <a href="${item.href}" style="display:inline-block;padding:8px 14px;background:#111827;color:#fff;text-decoration:none;border-radius:8px;font-size:13px;font-weight:600;">${t.guide_email_cta}</a>
        </td>
      </tr>`
      )
      .join("");
    const html = `<!DOCTYPE html>
<html lang="he" dir="rtl">
<body style="font-family:system-ui,sans-serif;background:#f3f4f6;padding:24px;margin:0;" dir="rtl">
  <table width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;margin:0 auto;background:#fff;border-radius:12px;border:1px solid #e5e7eb;overflow:hidden;">
    <tr><td style="padding:20px 24px;background:#111827;color:#fff;text-align:right;">
      <div style="font-size:12px;opacity:.7;">${t.guide_bell_title}</div>
      <div style="font-size:18px;font-weight:700;margin-top:4px;">${primary.title}</div>
    </td></tr>
    <tr><td style="padding:8px 24px 20px;text-align:right;">
      <p style="color:#6b7280;font-size:14px;margin:16px 0 8px;">יש כמה דברים שדורשים פעולה באתר:</p>
      <table width="100%" cellpadding="0" cellspacing="0">${rows}</table>
    </td></tr>
  </table>
</body></html>`;
    const result = await sendEmail(to, subject, html);
    sent.push({ kind: "guide-digest", id: result.id, subject });
  }

  return {
    to,
    sent,
    skipped: ["budget-digest"],
    note: "Budget digest skipped — add .secrets/firebase-service-account.json to send live dashboard data.",
  };
}

async function main() {
  const to =
    process.env.BUDGET_ALERTS_TO?.trim() ||
    process.argv[2]?.trim() ||
    "yanivbarkai@gmail.com";

  if (hasFirebaseAdmin()) {
    const uid = process.env.SYNC_USER_UID?.trim();
    if (!uid) throw new Error("SYNC_USER_UID is required");
    const { forceSendAlertEmails } = await import("../src/lib/server/budget-alerts");
    const result = await forceSendAlertEmails(uid);
    console.log(JSON.stringify({ ok: true, mode: "live", ...result }, null, 2));
    return;
  }

  const result = await sendWithoutFirebase(to);
  console.log(JSON.stringify({ ok: true, mode: "partial", ...result }, null, 2));
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
