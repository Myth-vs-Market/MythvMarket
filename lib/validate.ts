// Pure input checks for the signup form. No network calls here, so it is easy to test.

export type SignupInput = {
  firstName: string;
  email: string;
  normalizedEmail: string;
  marketingConsent: boolean;
  termsAccepted: true;
  utm: {
    source: string;
    medium: string;
    campaign: string;
    content: string;
  };
  landingPage: string;
  referrer: string;
  firstSource: string;
};

export type ValidationResult =
  | { ok: true; value: SignupInput }
  | { ok: false; field: string; message: string }
  | { ok: false; bot: true };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Minimum time a human needs to fill in the form (ms). Faster means a bot.
export const MIN_FILL_MS = 2500;
// A form loaded more than a day ago is stale; still accept it.

function str(v: unknown, max: number): string {
  if (typeof v !== "string") return "";
  // Drop control characters and trim.
  return v.replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, max);
}

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

function hostOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

export function deriveFirstSource(utmSource: string, referrer: string, ownHost = "mythvsmarket.com"): string {
  if (utmSource) return utmSource.toLowerCase();
  const host = hostOf(referrer);
  if (!host || host === ownHost || host.endsWith(".vercel.app")) return "direct";
  return host;
}

export function validateSignup(body: unknown, now = Date.now()): ValidationResult {
  const b = (body && typeof body === "object" ? body : {}) as Record<string, unknown>;

  // Honeypot: real people never see or fill this field.
  if (str(b.company, 200) !== "") return { ok: false, bot: true };
  const startedAt = Number(b.startedAt);
  if (Number.isFinite(startedAt) && now - startedAt < MIN_FILL_MS) return { ok: false, bot: true };

  const firstName = str(b.firstName, 60);
  if (!firstName) return { ok: false, field: "firstName", message: "Please enter your first name." };

  const email = str(b.email, 254);
  if (!EMAIL_RE.test(email)) return { ok: false, field: "email", message: "Please enter a valid email address." };

  if (b.termsAccepted !== true) {
    return { ok: false, field: "termsAccepted", message: "Please tick the box to agree to the Terms and Risk Disclosure." };
  }

  const utmSource = str(b.utmSource, 100);
  const referrer = str(b.referrer, 500);

  return {
    ok: true,
    value: {
      firstName,
      email: normalizeEmail(email),
      normalizedEmail: normalizeEmail(email),
      marketingConsent: b.marketingConsent === true,
      termsAccepted: true,
      utm: {
        source: utmSource,
        medium: str(b.utmMedium, 100),
        campaign: str(b.utmCampaign, 150),
        content: str(b.utmContent, 150),
      },
      landingPage: str(b.landingPage, 500),
      referrer,
      firstSource: deriveFirstSource(utmSource, referrer),
    },
  };
}
