// The welcome email. Copy approved by Gloria (Handoff section 05 + Addendum, December 2026),
// with the Follow / bell steps kept so people actually get notifications.
// Edit the wording here; it applies to signups after the next deploy.
import { ENGINE_NAME, SITE_NAME, SITE_URL, SUPPORT_EMAIL, WHATSAPP_CHANNEL_URL } from "./config.ts";

export const WELCOME_SUBJECT = "Welcome to Myth vs Market";

export function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function greetingName(firstName: string): string {
  const n = firstName.trim();
  return n ? n : "there";
}

const RECEIPTS_URL = `${SITE_URL}/receipts`;
const FAQ_URL = `${SITE_URL}/faq`;
const UNSUB_URL = `${SITE_URL}/unsubscribe`;

export function welcomeText(firstName: string): string {
  return `Hi ${greetingName(firstName)},

Welcome to ${SITE_NAME}. We share selective four-hour forex and gold ideas for people with lives outside the markets, powered by our proprietary ${ENGINE_NAME}. Some weeks offer opportunities; others don't.

We watch the markets. You decide whether to participate.

Join our free WhatsApp channel here:
${WHATSAPP_CHANNEL_URL}

1. Open the link (it opens in WhatsApp).
2. Tap Follow.
3. Tap the bell icon to turn on notifications, so new posts reach you.

See how we operate:
The Receipts: ${RECEIPTS_URL}
FAQ: ${FAQ_URL}

No payment or obligation to upgrade.

— Gloria, ${SITE_NAME}

--
You're getting this one-time email because you signed up at mythvsmarket.com.
Questions? Reply to this email or write to ${SUPPORT_EMAIL}.
Email preferences and removing your details: ${UNSUB_URL}
Trading involves substantial risk of loss. ${SITE_NAME} is educational content, not financial advice.
`;
}

export function welcomeHtml(firstName: string): string {
  const name = escapeHtml(greetingName(firstName));
  const link = WHATSAPP_CHANNEL_URL;
  const font = "font-family:Arial,Helvetica,sans-serif;";
  const p = `margin:0 0 16px 0;`;
  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${escapeHtml(WELCOME_SUBJECT)}</title></head>
<body style="margin:0;padding:0;background:#f4f4f5;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">Your free WhatsApp channel link, plus how to turn on notifications.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f4f4f5;">
<tr><td align="center" style="padding:32px 16px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;background:#ffffff;border-radius:8px;">
<tr><td style="padding:32px 32px 8px 32px;${font}font-size:20px;font-weight:bold;color:#111827;">Myth <span style="color:#b91c1c;font-style:italic;">vs</span> Market</td></tr>
<tr><td style="padding:8px 32px 0 32px;${font}font-size:16px;line-height:24px;color:#111827;">
<p style="${p}">Hi ${name},</p>
<p style="${p}">Welcome to ${SITE_NAME}. We share selective four-hour forex and gold ideas for people with lives outside the markets, powered by our proprietary ${ENGINE_NAME}. Some weeks offer opportunities; others don't.</p>
<p style="${p}"><strong>We watch the markets. You decide whether to participate.</strong></p>
<p style="${p}">Join our free WhatsApp channel here:</p>
</td></tr>
<tr><td align="center" style="padding:0 32px 24px 32px;">
<a href="${link}" style="display:inline-block;background:#16a34a;color:#ffffff;${font}font-size:16px;font-weight:bold;text-decoration:none;padding:14px 28px;border-radius:6px;">Join the WhatsApp Channel</a>
</td></tr>
<tr><td style="padding:0 32px 8px 32px;${font}font-size:16px;line-height:24px;color:#111827;">
<ol style="margin:0 0 16px 20px;padding:0;">
<li style="margin-bottom:8px;">Tap the button above. It opens in WhatsApp.</li>
<li style="margin-bottom:8px;">Tap <strong>Follow</strong>.</li>
<li style="margin-bottom:8px;">Tap the <strong>bell icon</strong> to turn on notifications, so new posts reach you.</li>
</ol>
<p style="${p}font-size:14px;color:#4b5563;">Button not working? Copy this link: <a href="${link}" style="color:#2563eb;word-break:break-all;">${link}</a></p>
<p style="${p}">See how we operate: <a href="${RECEIPTS_URL}" style="color:#2563eb;">The Receipts</a> and <a href="${FAQ_URL}" style="color:#2563eb;">FAQ</a>.</p>
<p style="${p}">No payment or obligation to upgrade.</p>
<p style="margin:0 0 32px 0;">— Gloria, ${SITE_NAME}</p>
</td></tr>
<tr><td style="padding:16px 32px 32px 32px;border-top:1px solid #e5e7eb;${font}font-size:12px;line-height:18px;color:#6b7280;">
You're getting this one-time email because you signed up at mythvsmarket.com.<br>
Questions? Reply to this email or write to <a href="mailto:${SUPPORT_EMAIL}" style="color:#6b7280;">${SUPPORT_EMAIL}</a>.<br>
<a href="${UNSUB_URL}" style="color:#6b7280;">Email preferences and removing your details</a><br>
Trading involves substantial risk of loss. ${SITE_NAME} is educational content, not financial advice.
</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;
}
