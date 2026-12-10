/**
 * Absolute public app URL for email CTAs.
 * Skips localhost (useless in inbox) and falls back to the known production host.
 */
export function resolveAppUrl(): string {
  const candidates = [
    process.env.VERCEL_APP_URL,
    process.env.NEXT_PUBLIC_APP_URL,
  ];
  for (const raw of candidates) {
    const url = raw?.trim().replace(/\/$/, "");
    if (!url) continue;
    if (/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(url)) continue;
    return url;
  }
  return "https://financeapp-afja.vercel.app";
}

export function appPath(path: string): string {
  const base = resolveAppUrl();
  if (!path.startsWith("/")) return `${base}/${path}`;
  return `${base}${path}`;
}
