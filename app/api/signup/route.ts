import { NextResponse, after } from "next/server";
import { randomUUID } from "node:crypto";
import { validateSignup } from "@/lib/validate.ts";
import { findByNormalizedEmail, upsertByNormalizedEmail, updateRecord } from "@/lib/airtable.ts";
import { sendWelcome } from "@/lib/resend.ts";
import { CONSENT_TEXT_VERSION, SOURCE_SYSTEM, TERMS_VERSION, isProductionDeploy } from "@/lib/config.ts";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const TRY_AGAIN = "Something went wrong saving your signup. Nothing was saved. Please try again.";

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  const result = validateSignup(body);
  if (!result.ok) {
    // Bots get a normal-looking reply and nothing is stored.
    if ("bot" in result) return NextResponse.json({ ok: true });
    return NextResponse.json({ ok: false, field: result.field, message: result.message }, { status: 422 });
  }
  const s = result.value;

  // 1. Save first. If saving fails, the person sees "try again", never a fake success.
  let recordId: string;
  try {
    const existing = await findByNormalizedEmail(s.normalizedEmail, ["email_status"]);
    if (existing) {
      // Repeat signup: keep the original consent, source and welcome status untouched.
      return NextResponse.json({ ok: true });
    }

    const now = new Date().toISOString();
    const saved = await upsertByNormalizedEmail({
      email: s.email,
      normalized_email: s.normalizedEmail,
      first_name: s.firstName,
      subscriber_id: `mvm_${randomUUID()}`,
      created_at: now,
      source_system: SOURCE_SYSTEM,
      utm_source: s.utm.source,
      utm_medium: s.utm.medium,
      utm_campaign: s.utm.campaign,
      utm_content: s.utm.content,
      landing_page: s.landingPage,
      referrer: s.referrer,
      first_source: s.firstSource,
      marketing_consent: s.marketingConsent,
      consent_at: now, // when the marketing choice (yes or no) was made
      consent_text_version: CONSENT_TEXT_VERSION,
      terms_accepted: true,
      terms_accepted_at: now,
      terms_version: TERMS_VERSION,
      email_status: "ACTIVE",
      welcome_status: "PENDING",
      welcome_attempts: 0,
      membership_status: "FREE",
      access_status: "NONE",
      // Anything not on the live site is test data.
      is_test: !isProductionDeploy(),
    });

    if (!saved.created) {
      // Another submit with the same email won the race; it handles the welcome.
      return NextResponse.json({ ok: true });
    }
    recordId = saved.id;
  } catch (err) {
    console.error("signup save failed:", (err as Error).message);
    return NextResponse.json({ ok: false, message: TRY_AGAIN }, { status: 503 });
  }

  // 2. Send the welcome after replying, so the person goes straight to /welcome.
  after(async () => {
    const outcome = await sendWelcome({
      to: s.email,
      firstName: s.firstName,
      idempotencyKey: `welcome-${recordId}`,
    });
    try {
      await updateRecord(recordId, {
        welcome_status: outcome.status,
        welcome_attempts: outcome.attempts,
        welcome_sent_at: outcome.status === "SENT" ? new Date().toISOString() : null,
        resend_email_id: outcome.status === "SENT" ? outcome.id : null,
        last_error: outcome.status === "SENT" ? null : outcome.error,
      });
    } catch (err) {
      // The record stays PENDING; the daily check catches it.
      console.error(`welcome status update failed for ${recordId}:`, (err as Error).message);
    }
    if (outcome.status !== "SENT") console.error(`welcome ${outcome.status} for ${recordId}: ${outcome.error}`);
  });

  return NextResponse.json({ ok: true });
}
