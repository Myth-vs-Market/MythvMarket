import type { Metadata } from "next";
import TrackedLink from "@/components/TrackedLink.tsx";
import { SUPPORT_EMAIL, WHATSAPP_CHANNEL_URL } from "@/lib/config.ts";

export const metadata: Metadata = { title: "You're registered | Myth vs Market", robots: { index: false } };

export default function Welcome() {
  return (
    <section className="section">
      <div className="wrap narrow center">
        <h1>You&apos;re registered. Tap below to join WhatsApp.</h1>
        <p className="lead" style={{ margin: "0 auto 28px" }}>
          Check your inbox for our welcome email with this link. You don&apos;t need to wait for it.
        </p>
        <TrackedLink href={WHATSAPP_CHANNEL_URL} event="whatsapp_click" className="btn big">
          Join WhatsApp
        </TrackedLink>
        <ol className="steps" style={{ textAlign: "left", display: "inline-block", marginTop: 32 }}>
          <li>Tap the button above. It opens in WhatsApp.</li>
          <li>
            Tap <strong>Follow</strong>.
          </li>
          <li>
            Tap the <strong>bell icon</strong> to turn on notifications, so new posts reach you.
          </li>
        </ol>
        <p className="fine">
          Button not working? Copy this link: <br />
          <a href={WHATSAPP_CHANNEL_URL} style={{ wordBreak: "break-all" }}>{WHATSAPP_CHANNEL_URL}</a>
        </p>
        <p className="fine">
          No email after a few minutes? Check spam or promotions, or write to{" "}
          <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
        </p>
      </div>
    </section>
  );
}
