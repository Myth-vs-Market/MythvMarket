import type { Metadata } from "next";
import DraftNotice from "@/components/DraftNotice.tsx";
import Placeholder from "@/components/Placeholder.tsx";
import { SUPPORT_EMAIL } from "@/lib/config.ts";

export const metadata: Metadata = { title: "Privacy Policy | Myth vs Market" };

export default function Privacy() {
  return (
    <section className="section">
      <div className="wrap narrow prose">
        <DraftNotice />
        <h1>Privacy Policy</h1>
        <p>Last updated: December 2026</p>
        <Placeholder label="legal entity">Name of the business operating Myth vs Market (to confirm with Gloria).</Placeholder>

        <h2>What we collect</h2>
        <ul>
          <li>Your first name and email address.</li>
          <li>Whether you chose to receive marketing emails, and when.</li>
          <li>That you agreed to the Terms and Risk Disclosure, when, and which version.</li>
          <li>How you found us: the link tags (such as utm_source), the page you landed on and the referring site.</li>
          <li>Basic delivery information about the emails we send you (for example, whether one bounced).</li>
        </ul>

        <h2>Why we collect it</h2>
        <ul>
          <li>To send you the welcome email with the WhatsApp Channel link.</li>
          <li>To keep a record of your choices, and respect them.</li>
          <li>To see which channels bring people in, counted in total, not to profile you.</li>
          <li>If you opted in, to send marketing emails later. You can unsubscribe from any of them.</li>
        </ul>

        <h2>Who processes it for us</h2>
        <ul>
          <li><strong>Vercel</strong> hosts the site and counts page visits and button clicks without cookies.</li>
          <li><strong>Airtable</strong> stores the subscriber list.</li>
          <li><strong>Resend</strong> sends our emails.</li>
        </ul>
        <p>
          The WhatsApp Channel is run on WhatsApp, which Meta operates under its own privacy policy. We don&apos;t sell or
          rent your details to anyone.
        </p>

        <h2>How long we keep it</h2>
        <p>
          We keep your details while you&apos;re subscribed. If you ask us to remove them, we delete them, except a minimal
          record that you asked not to be emailed, so we don&apos;t contact you by mistake.
        </p>

        <h2>Your choices and rights</h2>
        <p>
          You can ask to see, correct, export or delete your details by emailing{" "}
          <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> from the address you signed up with. We reply within 30
          days.
        </p>

        <h2>Age</h2>
        <p>Myth vs Market is for adults. Don&apos;t sign up if you are under 18.</p>

        <h2>Contact</h2>
        <p>
          <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
        </p>
      </div>
    </section>
  );
}
