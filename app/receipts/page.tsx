import type { Metadata } from "next";
import CtaLink from "@/components/CtaLink.tsx";
import RiskNote from "@/components/RiskNote.tsx";
import ReceiptCard from "@/components/ReceiptCard.tsx";
import { COVERAGE, RECEIPTS } from "@/lib/receipts.ts";

export const metadata: Metadata = {
  title: "The Receipts | Myth vs Market",
  description: "Dated examples of our trade ideas and what happened afterward, including losses and early closures.",
};

export default function Receipts() {
  return (
    <>
      <section className="hero compact">
        <div className="wrap narrow">
          
          <h1>The Receipts</h1>
          <p className="lead">
            See what our trade ideas look like in the real world. These dated examples show the original idea and what
            happened afterward, including losses and early closures. We identify paper and live trades and distinguish a
            published idea from an actual personal trade. Past results do not guarantee future performance.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          {COVERAGE && (
            <div className="coverage card">
              <p>
                <strong>Period:</strong> {COVERAGE.period}.{" "}
                {COVERAGE.complete
                  ? "This is the full tracked record for the period."
                  : "These are selected examples, not the complete record."}
              </p>
              {COVERAGE.complete && COVERAGE.countsByStatus && (
                <p className="counts">
                  {Object.entries(COVERAGE.countsByStatus).map(([k, v]) => (
                    <span key={k} className="tag">
                      {k}: {v}
                    </span>
                  ))}
                </p>
              )}
            </div>
          )}

          {RECEIPTS.length === 0 ? (
            <div className="empty card">
              <p>Dated examples are being prepared and will be published here soon.</p>
            </div>
          ) : (
            <div className="receipts">
              {RECEIPTS.map((r) => (
                <ReceiptCard key={r.id} r={r} />
              ))}
            </div>
          )}

          <p className="fine center">A historical example is not an active trade idea.</p>
          <div className="cta-row center-row">
            <CtaLink href="/faq" cta="faq" where="receipts" variant="secondary">
              Read the FAQ
            </CtaLink>
            <CtaLink href="/join" cta="join" where="receipts">
              Join the Free WhatsApp Channel
            </CtaLink>
          </div>
          <RiskNote />
        </div>
      </section>
    </>
  );
}
