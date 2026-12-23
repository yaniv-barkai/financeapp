# Release Notes

Newest first. Format: `vMAJOR.MINOR` (two-digit minor). See `.cursor/rules/versioning.mdc`.

## v1.21 — 2026-12-22

- MAX Excel import now matches MAX’s billing view: on the “עסקאות במועד החיוב” sheet, transactions use **תאריך חיוב** (not only תאריך עסקה), installment rows carry their “תשלום N מתוך M” note, and totals align with the statement total in the file.

## v1.20 — 2026-12-10

- Fixed the monthly budget editor and budget alerts to use your configured month start day from Settings (instead of always counting from the 1st of the calendar month) for current spending, previous month, and 3-month averages, and display the active period date range in the budget header.

## v1.19 — 2026-12-10

- You can now change a transaction’s book directly inside the Edit Transaction dialog (when you have multiple books), saving any other edits and moving it in one step.

## v1.18 — 2026-12-01

- Budget alert emails now mirror the home “Monthly Budget” rows (icon, spent/limit, progress bar, left/over) and always link back to the live app.
- Guide and next-month reminder emails use clearer wording (e.g. “חסר מידע לחודש הבא”, “פעולות פיננסיות חסרות”) with a direct “פתח באתר” button to the relevant page.
- Home Monthly Budget no longer shows the “carried from last month” overspend amount — only this month’s spent, limit, and left/over.

## v1.17 — 2026-12-01

- Import (and MAX sync) now skips expenses you already moved to another book, and expenses you deleted — they stay off with a badge (“in {book}” / “removed”) instead of coming back as new rows. Turn the switch back on only if you really want them again.

## v1.16 — 2026-11-30

- Import now recognizes expenses that already exist even when the file adds card tags (e.g. last-4). Matching uses date, amount, and merchant, so re-uploads skip known rows (toggle off, faded, “known” badge) instead of offering them as new.

## v1.15 — 2026-11-29

- Open debt balances now go down automatically each month. When you open Debts (or Budget / Simulation), interest is added and then the monthly payment is subtracted — same order as the pay-off plan. If a debt hits zero it is marked paid. Editing a balance yourself sets it as of this month so that month isn’t applied twice.

## v1.14 — 2026-11-29

- Simulation → Budget now has the same “Suggest solution” AI helper as the monthly budget. It reallocates simulated expense amounts across categories using recurring costs and last month’s spending, so you can balance a plan before saving it.
- Settings → Budget email alerts now has “Send test email” so you can verify Resend delivery to your alert address.
- Budget alert cron no longer stops for everyone when one account’s email fails (for example an address Resend rejects before a domain is verified). Failures are logged per user.

## v1.13 — 2026-11-29

- MAX credit card sync no longer runs automatically every day. Import when you want (daily or weekly) from Settings → MAX Sync → “Run sync manually”, or from the GitHub Actions workflow. The sync scripts and credentials setup are unchanged.

## v1.12 — 2026-11-16

- The monthly budget (Categories / Budget page) now includes open debt payments. Under Expenses there's a "Debt payments" list (same idea as Simulation), pre-filled from each debt's monthly payment. Those amounts are part of Budgeted and Left, so what's left after income is accurate.
- Debt auto-payments are no longer double-counted: their recurring amounts stay out of the category "Recurring" column and are pulled out of older category budgets the first time you open a month that didn't have separate debt rows yet. Save the month to keep that split. "Copy from simulation" also copies debt payment amounts.

## v1.11 — 2026-10-11

- AI assistants with a Read + Write token can now fix a category: rename it, change its English name, emoji or color. Renaming to a name that another category of the same type already has is blocked.
- An assistant can also switch a category between income and expense, but only while no transactions or recurring items use it (for example, right after creating it with the wrong type). Otherwise it's told to create a new category instead, so your existing data stays consistent.

## v1.10 — 2026-10-11

- AI assistants connected with a Read + Write token can now create new income or expense categories (name, optional English name, emoji and color). The new category goes to the end of its list, just like one you add on the Categories page. To avoid duplicates, the assistant can't create a category with the same name as an existing one of the same type.

## v1.09 — 2026-10-02

- New setting: Settings → Preferences → "Month starts on". Pick any day from the 1st to the 28th, for example your credit card billing day (the 10th). The Dashboard and Transactions then show each month from that day to the day before it in the next month (e.g. Oct 10 – Nov 9) instead of the calendar month. The month picker shows the exact dates under the month name.
- A month is named after the month it starts in, and uses that month's budget. For example, with the 10th, "October" runs Oct 10 – Nov 9. Budget overspend carried over from earlier months is counted the same way.
- The default is still the 1st, so nothing changes unless you pick another day.
- Simulation → Budget now fills in your debts automatically. Under Expenses there's a new "Debt payments" list with one row per open debt (in pay-off order), pre-filled with its monthly payment and showing its balance. You can change any row to try a different payment, and "Fill from debts" puts the real monthly payments back. Your changes are saved with the simulation.
- A new card under the monthly picture shows whether you can make your debt payments: the monthly debt payments needed, what's left for debts (income minus all other expenses), and either "with X to spare" in green or "X a month short" in red. It also warns you if the debt payments you typed add up to less than what your debts need.
- Debt payments are no longer counted twice. Their automatic recurring payments used to be included in the "Debts" category as well; now they only appear in their own rows. Simulations you saved before have that amount taken out of the category once, the first time you open them.
- In "Pay off debts", the Budget tab button now uses what's left for debts (income minus non-debt expenses) instead of the net after debts. The plan pays the monthly payments out of that amount, so before this the payments were counted twice.
- Fixed: the Recurring page looked cramped on phones. Each item's buttons (add to transactions, on/off, edit, delete) now sit on their own line under the item, so the name, amount and details have room. Suggestions get the same layout, and the monthly summary amounts no longer overflow on small screens.

## v1.08 — 2026-09-29

- You can now connect AI assistants (Claude Desktop, Cursor, LM Studio and other MCP apps) to your finances. In Settings → "AI assistants (MCP)", create a personal access token and paste the ready-made config snippet into your assistant.
- Assistants can look up your books, categories and transactions, get a monthly summary with budget vs. actual, and see your recurring items, debts with the pay-off plan, and tasks.
- Choose "Read only" or "Read + Write" per token. Write tokens can add transactions, change a transaction's category, note or tags, and create or complete tasks. They can't delete anything. You can revoke a token at any time, and it stops working right away.
- ChatGPT and Claude.ai web connectors need OAuth sign-in, which isn't supported yet. Use a desktop app for now.

## v1.07 — 2026-09-27

- The Debts page now opens with your total debt (sum of open balances, number of debts, and total monthly payments), with the interest totals right under it. The list is in pay-off order — #1 is the first debt to close. The suggested order is "Pay first" debts, then debts with interest (smallest first), then interest-free debts (smallest first).
- You can change the pay-off order on the Debts page by dragging a debt by its handle (the grip next to its number), with mouse, touch or keyboard. Debts marked "Pay first" always stay on top. Your order is saved, and the Simulation pays debts in exactly that order; new debts join at the end. "Reset to suggested order" brings back the default. Once you've saved a plan in Simulation, each debt also shows when it closes (e.g. "Closes: month 4 · Jan 2027").
- Optional "Pay by" date on each debt (fines, loans from friends or family). The list shows the date, highlights debts due within 30 days, and marks overdue ones in red; the Simulation warns when your plan would pay a debt off after its date.
- Adding a debt is quicker: the "Attach transactions" picker is now at the top of the form, and picking a transaction fills in the debt name and monthly payment for you. Anything you've typed yourself is never overwritten.
- Debts now have an annual interest rate: either a fixed rate, or Prime ± a margin (Israeli prime, currently 4.75%, is built in and the form shows your resulting rate). The Debts page shows how much interest each debt will cost if you pay only the monthly payment, plus a total for all open debts. Debts with no end date (no monthly payment, like an overdraft, or a payment that doesn't cover the interest) show their ongoing interest per month and per year, with their own total.
- The pay-off plan in Simulation follows the same order: step 1 is "Pay first" debts, step 2 the emergency fund (renamed from "cushion"; in Hebrew "קרן לשעת חירום"), step 3 the rest of your debts. The order is fixed from the start (it no longer reshuffles month to month), and the per-debt list is numbered in the same order as the Debts page.
- The pay-off plan in Simulation now charges interest every month, so timelines are realistic, and it shows the total interest you'll pay under your plan (and per debt).
- Redesigned Simulation → "Pay off debts". The top card shows the month and year you'll be debt-free (e.g. "Debt-free by December 2027 — in 15 months"), with your total debt today, the total interest you'll pay, and the emergency fund target. Below it is a timeline showing the month and year each debt gets paid off (plus when the emergency fund fills up), from today to "Debt-free!". Each debt shows its balance, interest and any "Pay by" warning. The plan steps now show a colored progress bar and when each step ends ("until Apr 2027"). "Your numbers" is tidier, and on wide screens it sits next to the results.
- Fixed: the pay-off plan was wasting money. Each month, money left over after one step (paying off "Pay first" debts, or filling the emergency fund) was thrown away instead of moving on to the next step. So a big one-time amount or a big monthly amount barely changed the timeline. Leftover money now moves on to the next step in the same month, so extra money shortens the plan as you'd expect. A step that finishes within the same month as the step before it now says "Same month". Amounts typed with commas (e.g. 100,000) are now read correctly; before, they were read as 100.
- One-time money now has a month and year picker (e.g. "January 2027") instead of the confusing "After months" number. The date you pick is saved as that calendar month, so it doesn't shift as time passes. Plans you saved before are moved to the month they pointed to, and if that month has already passed you'll see a note asking you to pick a new one.
- The Recurring list is now sorted by amount, highest first, with monthly debt payments grouped at the end (also highest first).
- Fixed: deleting a debt left its monthly payment behind in Recurring (switched off, but still listed). Deleting a debt now removes its payment too, and leftover payments from debts you already deleted are cleaned up automatically when you open Recurring.
- The monthly budget (Categories page) now includes income: each income category (salary, etc.) has its own row with its recurring amount, last month, 3-month average, what you've received so far this month, and a planned amount. The Income total at the top is now the sum of those rows and can't be typed over, so Income, Budgeted and Left always add up. Months saved before this start with your recurring income per category.
- New "Copy from simulation" button on the monthly budget: fills this month's income and expense budgets from your saved Simulation (what-if rows are skipped because they aren't real categories). Review the numbers, then Save.
- Fixed: clearing a category's budget and saving didn't always remove it — the old amount could come back next time you opened the month. Saving now stores exactly what's on screen.
- Fixed: saving in Simulation didn't always keep your changes. Amounts you cleared or set to 0 (on both tabs) came back after reopening; setting the emergency fund to 0 months jumped back to 3; switching from "Pay off debts" to "Budget" and back threw away changes you hadn't saved yet; and the one-time amount field wouldn't accept decimals or a leading 0 while typing. Saving now stores exactly what's on screen.
- Fixed: MAX card purchases were dated on the day the card is billed (usually the 10th of the next month), so late-month purchases showed up as next month's spending — e.g. September purchases appeared as "already spent" in October while you were still planning it. Regular purchases now count in the month you made them. Installment payments ("תשלום 2 מתוך 3") still land in the month each payment is billed, so they show up in future months as planned spending. Transactions already imported are moved to their purchase date with a one-time repair, keeping their categories.
- See the math behind the pay-off plan: tap "Show month-by-month calculation", any step's number of months, or a debt's "Month N" to open a month-by-month breakdown. Each month shows the money coming in, interest added, what was paid to each debt (start → + interest → − paid → left), what went into the emergency fund, and when each debt gets paid off.

## v1.06 — 2026-09-27

- Fixed: the Simulation page was showing a copy of the Dashboard instead of the simulation. It now opens the budget simulation again, with "Budget" and "Pay off debts" tabs (the debt pay-off planner uses the net from the budget simulation).

## v1.05 — 2026-09-26

- Recurring suggestions are stricter: only the same business, exact same amount, and day of month within ±3 days — and it must appear in all of the last 3 months — so one-off purchases are no longer suggested.

## v1.04 — 2026-09-26

- Mobile navigation redesigned: primary tabs (Dashboard, Transactions, Budget, Debts) plus a More sheet for the rest, so labels no longer overflow or collide on small screens.
- Tighter mobile chrome (book switcher, headers, padding) and horizontal overflow guardrails so content stays within the viewport.
- Simulation page respects Hebrew RTL (including the recurring / last month / 3-month avg lines).

## v1.03 — 2026-09-26

- Full-screen celebration when you mark a debt as paid (confetti + big “Debt paid off!” moment).

## v1.02 — 2026-09-26

- Debts page is debt tracking only (balances, monthly payments → recurring, attach transactions).
- Pay-off planner moved to Simulation → “Pay off debts” / “סגירת חובות”, with plain-language fields (available each month, emergency cushion) — no “snowball” or “nominal” wording.

## v1.01 — 2026-09-26

- New Debts page: track real obligations (bank loans, family loans, unpaid bills) with balance and optional monthly payment.
- Monthly payments sync automatically to recurring expenses; attach transactions so merchants are recognized on future imports.
- Debt pay-off simulator with three steps: small debts first, emergency cushion, then remaining debts (freed monthly payments roll into the next debt).

## v1.00 — 2026-09-26

- Baseline release: versioning and release notes tracking starts here.
- Future features and fixes will bump the version and add an entry above this one.
