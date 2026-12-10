// Resend → Airtable: marks bounced and complaining addresses so nobody emails them again.
import { NextResponse } from "next/server";
import { verifySvixSignature, statusForEvent, type ResendEvent } from "@/lib/webhook.ts";
import { findByNormalizedEmail, updateRecord } from "@/lib/airtable.ts";
import { normalizeEmail } from "@/lib/validate.ts";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Higher rank wins; an event never downgrades a stronger status.
const RANK: Record<string, number> = { ACTIVE: 0, UNSUBSCRIBED: 1, BOUNCED: 2, COMPLAINT: 3 };

export async function POST(req: Request) {
  const raw = await req.text();
  const valid = verifySvixSignature({
    secret: process.env.RESEND_WEBHOOK_SECRET || "",
    id: req.headers.get("svix-id"),
    timestamp: req.headers.get("svix-timestamp"),
    signature: req.headers.get("svix-signature"),
    body: raw,
  });
  if (!valid) return NextResponse.json({ ok: false }, { status: 401 });

  let evt: ResendEvent;
  try {
    evt = JSON.parse(raw) as ResendEvent;
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const next = statusForEvent(evt);
  if (!next) return NextResponse.json({ ok: true, ignored: true });

  const to = Array.isArray(evt.data?.to) ? evt.data?.to[0] : evt.data?.to;
  if (!to) return NextResponse.json({ ok: true, ignored: true });

  try {
    const rec = await findByNormalizedEmail(normalizeEmail(to), ["email_status"]);
    if (!rec) return NextResponse.json({ ok: true, ignored: true });
    const current = String(rec.fields.email_status || "ACTIVE");
    // Repeats and out-of-order events are safe: we only ever move "up".
    if ((RANK[next] ?? 0) > (RANK[current] ?? 0)) {
      await updateRecord(rec.id, { email_status: next });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("webhook update failed:", (err as Error).message);
    // 500 makes Resend retry later.
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
