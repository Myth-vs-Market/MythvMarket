// Values that may change. Bump a *_VERSION whenever the matching wording changes,
// so every Airtable record shows which wording the person saw.

export const SITE_NAME = "Myth vs Market";
export const SUPPORT_EMAIL = "support@mythvsmarket.com";
export const WHATSAPP_CHANNEL_URL =
  "https://www.whatsapp.com/channel/0029VbEVyVnDzgT7SS2bvb3x";

export const MARKETING_CONSENT_TEXT =
  "Yes, also email me Myth vs Market updates and offers. Optional; you can unsubscribe any time.";
export const CONSENT_TEXT_VERSION = "consent-v1-2026-12";

export const TERMS_TEXT = "I agree to the Terms and Risk Disclosure and have read the Privacy Policy.";
export const TERMS_VERSION = "terms-v1-2026-12";

export const SOURCE_SYSTEM = "mvm-site";

// Public site address, used for links inside emails.
export const SITE_URL = "https://mythvsmarket.com";

// The only public name for the monitoring technology. Never use internal tool names.
export const ENGINE_NAME = "Market Behavior Engine";

export function isProductionDeploy(): boolean {
  return process.env.VERCEL_ENV === "production";
}
