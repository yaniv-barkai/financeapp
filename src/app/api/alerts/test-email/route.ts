import { NextRequest } from "next/server";
import { verifyIdToken } from "@/lib/firebase-admin";
import { getAccountRegistry } from "@/lib/server/account-registry";
import { sendTestAlertEmail } from "@/lib/server/budget-alerts";

export async function POST(req: NextRequest) {
  const authHeader = req.headers.get("authorization");
  const token = authHeader?.startsWith("Bearer ") ? authHeader.slice(7) : null;
  if (!token) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  let uid: string;
  try {
    uid = (await verifyIdToken(token)).uid;
  } catch {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const registry = await getAccountRegistry(uid);
  if (registry?.status !== "active") {
    return Response.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const result = await sendTestAlertEmail(uid);
    return Response.json({ ok: true, ...result });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return Response.json({ error: message }, { status: 500 });
  }
}
