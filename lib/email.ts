// The welcome email. Edit the wording here; it applies to signups after the next deploy.
import { SITE_NAME, WHATSAPP_CHANNEL_URL } from "./config.ts";

export const WELCOME_SUBJECT = "You're in: your Myth vs Market WhatsApp link";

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

export function welcomeText(firstName: string): string {
  return `Hi ${greetingName(firstName)},

You're in. Thanks for joining ${SITE_NAME}.

The free feed lives on our WhatsApp Channel. Here's how to get set up:

1. Open this link (it opens in WhatsApp):
   ${WHATSAPP_CHANNEL_URL}
2. Tap Follow.
3. Tap the bell icon to turn on notifications, so new posts reach you.

Need help? Just reply to this email.

Gloria
${SITE_NAME}

--
You're getting this one-time email because you signed up at mythvsmarket.com.
${SITE_NAME} is educational content, not financial advice.
`;
}

export function welcomeHtml(firstName: string): string {
  const name = escapeHtml(greetingName(firstName));
  const link = WHATSAPP_CHANNEL_URL;
  const font = "font-family:Arial,Helvetica,sans-serif;";
  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${escapeHtml(WELCOME_SUBJECT)}</title></head>
<body style="margin:0;padding:0;background:#f4f4f5;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">Tap the link, hit Follow, and turn on notifications so you don't miss a post.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f4f4f5;">
<tr><td align="center" style="padding:32px 16px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;background:#ffffff;border-radius:8px;">
<tr><td style="padding:32px 32px 8px 32px;${font}font-size:20px;font-weight:bold;color:#111827;">${SITE_NAME}</td></tr>
<tr><td style="padding:8px 32px 0 32px;${font}font-size:16px;line-height:24px;color:#111827;">
<p style="margin:0 0 16px 0;">Hi ${name},</p>
<p style="margin:0 0 16px 0;">You're in. Thanks for joining ${SITE_NAME}.</p>
<p style="margin:0 0 16px 0;">The free feed lives on our WhatsApp Channel. Here's how to get set up:</p>
</td></tr>
<tr><td align="center" style="padding:8px 32px 24px 32px;">
<a href="${link}" style="display:inline-block;background:#16a34a;color:#ffffff;${font}font-size:16px;font-weight:bold;text-decoration:none;padding:14px 28px;border-radius:6px;">Open the WhatsApp Channel</a>
</td></tr>
<tr><td style="padding:0 32px 8px 32px;${font}font-size:16px;line-height:24px;color:#111827;">
<ol style="margin:0 0 16px 20px;padding:0;">
<li style="margin-bottom:8px;">Tap the button above. It opens in WhatsApp.</li>
<li style="margin-bottom:8px;">Tap <strong>Follow</strong>.</li>
<li style="margin-bottom:8px;">Tap the <strong>bell icon</strong> to turn on notifications, so new posts reach you.</li>
</ol>
<p style="margin:0 0 16px 0;">If the button doesn't work, copy this link into your browser:<br><a href="${link}" style="color:#2563eb;word-break:break-all;">${link}</a></p>
<p style="margin:0 0 24px 0;">Need help? Just reply to this email.</p>
<p style="margin:0 0 32px 0;">Gloria<br>${SITE_NAME}</p>
</td></tr>
<tr><td style="padding:16px 32px 32px 32px;border-top:1px solid #e5e7eb;${font}font-size:12px;line-height:18px;color:#6b7280;">
You're getting this one-time email because you signed up at mythvsmarket.com.<br>${SITE_NAME} is educational content, not financial advice.
</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;
}
