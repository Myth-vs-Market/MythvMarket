import type { Metadata } from "next";
import Link from "next/link";
import SignupForm from "@/components/SignupForm.tsx";
import { ENGINE_NAME } from "@/lib/config.ts";

export const metadata: Metadata = {
  title: "Join Free | Myth vs Market",
  description: "Join our free WhatsApp channel. About one selective four-hour forex or gold trade idea per week when available.",
};

// /join is the link for TikTok and Instagram bios. The form reads the UTM tags from this URL.
export default function Join() {
  return (
    <section className="section join">
      <div className="wrap join-grid">
        <div>
          <p className="eyebrow">Join Free</p>
          <h1>Join our free WhatsApp channel</h1>
          <p className="lead">
            Receive approximately one selective four-hour trade idea per week when available, plus relevant updates —
            powered by our proprietary {ENGINE_NAME}.
          </p>
          <p>No payment required; no obligation to upgrade.</p>
          <p className="fine">
            Want to know more first? See <Link href="/our-edge">Our Edge</Link>, <Link href="/receipts">The Receipts</Link>{" "}
            and the <Link href="/faq">FAQ</Link>.
          </p>
        </div>
        <div id="signup">
          <SignupForm />
        </div>
      </div>
    </section>
  );
}
