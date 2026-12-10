// Verifies Resend webhook signatures (Resend signs with Svix).
// Signed content: `${svix-id}.${svix-timestamp}.${raw body}`, HMAC-SHA256 with the
// base64 secret after the "whsec_" prefix. Header "svix-signature" holds one or
// more space-separated "v1,<base64>" values.
import { createHmac, timingSafeEqual } from "node:crypto";

const TOLERANCE_SECONDS = 5 * 60;

export function verifySvixSignature(opts: {
  secret: string;
  id: string | null;
  timestamp: string | null;
  signature: string | null;
  body: string;
  nowSeconds?: number;
}): boolean {
  const { secret, id, timestamp, signature, body } = opts;
  if (!secret || !id || !timestamp || !signature) return false;

  const ts = Number(timestamp);
  const now = opts.nowSeconds ?? Math.floor(Date.now() / 1000);
  if (!Number.isFinite(ts) || Math.abs(now - ts) > TOLERANCE_SECONDS) return false;

  const key = Buffer.from(secret.startsWith("whsec_") ? secret.slice(6) : secret, "base64");
  const expected = createHmac("sha256", key).update(`${id}.${timestamp}.${body}`).digest();

  for (const part of signature.split(" ")) {
    const [version, sig] = part.split(",");
    if (version !== "v1" || !sig) continue;
    const given = Buffer.from(sig, "base64");
    if (given.length === expected.length && timingSafeEqual(given, expected)) return true;
  }
  return false;
}

export type ResendEvent = {
  type?: string;
  data?: { to?: string[] | string; bounce?: { type?: string } };
};

export function statusForEvent(evt: ResendEvent): "BOUNCED" | "COMPLAINT" | null {
  if (evt.type === "email.complained") return "COMPLAINT";
  if (evt.type === "email.bounced") {
    // Only hard bounces suppress. Temporary ones (full inbox etc.) don't.
    const kind = (evt.data?.bounce?.type || "").toLowerCase();
    return kind === "transient" || kind === "temporary" ? null : "BOUNCED";
  }
  return null;
}

