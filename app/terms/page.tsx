import type { Metadata } from "next";
import DraftNotice from "@/components/DraftNotice.tsx";
import Placeholder from "@/components/Placeholder.tsx";
import { SUPPORT_EMAIL } from "@/lib/config.ts";

export const metadata: Metadata = { title: "Terms and Risk Disclosure | Myth vs Market" };

export default function Terms() {
  return (
    <section className="section">
      <div className="wrap narrow prose">
        <DraftNotice />
        <h1>Terms and Risk Disclosure</h1>
        <p>Last updated: December 2026</p>
        <Placeholder label="legal entity and governing law">
          Business name and which jurisdiction&apos;s law applies (to confirm with Gloria).
        </Placeholder>

        <h2 id="risk">Risk disclosure</h2>
        <ul>
          <li>
            Trading forex, gold, futures and other leveraged products carries a high level of risk. You can lose some or
            all of the money you put in, and with leverage, more.
          </li>
          <li>Past results, paper or live, don&apos;t guarantee future results.</li>
          <li>
            <strong>Paper</strong> results are simulated and don&apos;t include real-world costs such as slippage, spreads,
            fees or the effect of emotion. <strong>Live</strong> results are from real accounts. We label which is which.
          </li>
          <li>Only trade with money you can afford to lose.</li>
        </ul>

        <h2>Not financial advice</h2>
        <p>
          Everything shared by Myth vs Market, including on the WhatsApp Channel, is general educational content. It
          isn&apos;t personal financial, investment or tax advice, and it doesn&apos;t take your situation into account. Any
          decision to trade is yours, and so is the responsibility for it. If you need advice, speak to a licensed
          professional.
        </p>

        <h2>The free service</h2>
        <p>
          The free WhatsApp Channel is provided as is. We may change, pause or end it, or change what it posts, at any
          time. WhatsApp&apos;s own terms apply to your use of WhatsApp.
        </p>

        <h2>Your part</h2>
        <ul>
          <li>You must be 18 or older.</li>
          <li>Give a real first name and an email address you own.</li>
          <li>Don&apos;t copy or resell our content as your own.</li>
        </ul>

        <h2>Limits on our liability</h2>
        <p>
          To the extent the law allows, Myth vs Market isn&apos;t liable for any trading losses or other losses that come
          from using our content.
        </p>

        <h2>Changes</h2>
        <p>
          If we change these terms, we&apos;ll update the date above. New signups agree to the version shown when they sign
          up.
        </p>

        <h2>Contact</h2>
        <p>
          <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
        </p>
      </div>
    </section>
  );
}
