import type { Metadata } from "next";
import { SUPPORT_EMAIL } from "@/lib/config.ts";

export const metadata: Metadata = { title: "Unsubscribe | Myth vs Market" };

export default function Unsubscribe() {
  return (
    <section className="section">
      <div className="wrap narrow prose">
        <h1>Unsubscribe</h1>
        <p>
          Right now we send just one welcome email, and no marketing emails. If marketing emails start later, each one
          will have an unsubscribe link at the bottom, and that link is the fastest way to stop them.
        </p>
        <h2>Leave the WhatsApp Channel</h2>
        <p>Open the Channel in WhatsApp, tap its name, then tap <strong>Unfollow</strong>.</p>
        <h2>Remove your details</h2>
        <p>
          Email <a href={`mailto:${SUPPORT_EMAIL}?subject=Remove%20my%20details`}>{SUPPORT_EMAIL}</a> from the address
          you signed up with and ask us to remove or export your details. We reply within 30 days.
        </p>
      </div>
    </section>
  );
}
