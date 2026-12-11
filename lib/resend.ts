// Sending the welcome email through Resend, with retries that can't double-send.
import "server-only";
import { WELCOME_SUBJECT, welcomeHtml, welcomeText } from "./email.ts";
import { SUPPORT_EMAIL } from "./config.ts";

export type SendOutcome =
  | { status: "SENT"; id: string; attempts: number }
  | { status: "FAILED"; error: string; attempts: number } // Resend clearly refused (bad address etc.)
  | { status: "REVIEW"; error: string; attempts: number }; // unclear: may or may not have gone out

const MAX_ATTEMPTS = 3;

function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

export async function sendWelcome(opts: { to: string; firstName: string; idempotencyKey: string }): Promise<SendOutcome> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return { status: "REVIEW", error: "RESEND_API_KEY is not set", attempts: 0 };

  const body = JSON.stringify({
    from: process.env.WELCOME_FROM || `Myth vs Market <${SUPPORT_EMAIL}>`,
    to: [opts.to],
    reply_to: process.env.WELCOME_REPLY_TO || SUPPORT_EMAIL,
    subject: WELCOME_SUBJECT,
    html: welcomeHtml(opts.firstName),
    text: welcomeText(opts.firstName),
    tags: [{ name: "type", value: "welcome" }],
  });

  let lastError = "";
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    try {
      const res = await fetch(`${process.env.RESEND_API_URL || "https://api.resend.com"}/emails`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${key}`,
          "Content-Type": "application/json",
          // Same key on every retry: Resend sends at most once per key (24h).
          "Idempotency-Key": opts.idempotencyKey,
        },
        body,
        cache: "no-store",
        signal: AbortSignal.timeout(10000),
      });
      const text = await res.text();
      if (res.ok) {
        const id = (JSON.parse(text) as { id?: string }).id ?? "";
        return { status: "SENT", id, attempts: attempt };
      }
      lastError = `Resend ${res.status}: ${text.slice(0, 300)}`;
      // 429 and 5xx are worth retrying; other 4xx are clear refusals.
      if (res.status !== 429 && res.status < 500) {
        return { status: "FAILED", error: lastError, attempts: attempt };
      }
    } catch (err) {
      // Timeout or network error: we can't tell if it was sent. Retrying with the
      // same idempotency key is safe.
      lastError = `Network: ${(err as Error).message}`;
    }
    if (attempt < MAX_ATTEMPTS) await sleep(500 * 2 ** (attempt - 1));
  }
  return { status: "REVIEW", error: lastError, attempts: MAX_ATTEMPTS };
}

/** Plain internal email (used for the weekly limits check). Throws on failure. */
export async function sendInternal(opts: { to: string; subject: string; text: string }): Promise<string> {
  const key = process.env.RESEND_API_KEY;
  if (!key) throw new Error("RESEND_API_KEY is not set");
  const res = await fetch(`${process.env.RESEND_API_URL || "https://api.resend.com"}/emails`, {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.WELCOME_FROM || `Myth vs Market <${SUPPORT_EMAIL}>`,
      to: [opts.to],
      subject: opts.subject,
      text: opts.text,
      tags: [{ name: "type", value: "internal" }],
    }),
    cache: "no-store",
    signal: AbortSignal.timeout(10000),
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`Resend ${res.status}: ${text.slice(0, 200)}`);
  return (JSON.parse(text) as { id?: string }).id ?? "";
}
