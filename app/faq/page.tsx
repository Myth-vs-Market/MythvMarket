import type { Metadata } from "next";
import CtaLink from "@/components/CtaLink.tsx";
import RiskNote from "@/components/RiskNote.tsx";
import { FAQ_GROUPS } from "@/lib/faq.ts";

export const metadata: Metadata = {
  title: "FAQ | Myth vs Market",
  description: "How often we share ideas, what we send, risks, results and membership.",
};

export default function FaqPage() {
  return (
    <>
      <section className="hero compact">
        <div className="wrap narrow">
          <p className="eyebrow">FAQ</p>
          <h1>Frequently asked questions</h1>
        </div>
      </section>
      <section className="section">
        <div className="wrap narrow">
          {FAQ_GROUPS.map((g) => (
            <div key={g.title} className="faq-group">
              <h2>{g.title}</h2>
              {g.items.map((f) => (
                <details className="faq" key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          ))}
          <div className="cta-row">
            <CtaLink href="/receipts" cta="receipts" where="faq" variant="secondary">
              See the Receipts
            </CtaLink>
            <CtaLink href="/join" cta="join" where="faq">
              Join the Free WhatsApp Channel
            </CtaLink>
          </div>
          <RiskNote />
        </div>
      </section>
    </>
  );
}
