import type { Metadata } from "next";
import CtaLink from "@/components/CtaLink.tsx";
import RiskNote from "@/components/RiskNote.tsx";
import ReceiptCard, { statusTone } from "@/components/ReceiptCard.tsx";
import { COVERAGE, RECEIPTS, UNTAKEN } from "@/lib/receipts.ts";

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
                  ? "This is our full tracked list for the period, including losses and ideas we didn't take."
                  : "These are selected examples, not the complete record."}
              </p>
              <p className="counts">
                <span className="tag live">Live: {COVERAGE.taken.live}</span>
                <span className="tag paper">Paper: {COVERAGE.taken.paper}</span>
                <span className="tag status win">Wins: {COVERAGE.results.wins}</span>
                <span className="tag status loss">Losses: {COVERAGE.results.losses}</span>
                <span className="tag status neutral">Open: {COVERAGE.results.open}</span>
                <span className="tag idea">Ideas not taken: {COVERAGE.notTaken}</span>
              </p>
              <p className="fine">
                Charts are the original screenshots posted at the time, cropped only to remove account details. Times are
                when the idea or report was posted (US Central time), not exact fill times. Exit prices
                weren&apos;t recorded, so results are shown as win, loss or early close rather than pips.
              </p>
            </div>
          )}

          {RECEIPTS.length === 0 ? (
            <div className="empty card">
              <p>Dated examples are being prepared and will be published here soon.</p>
            </div>
          ) : (
            <>
              <h2>Trades taken</h2>
              <div className="receipts">
                {RECEIPTS.map((r) => (
                  <ReceiptCard key={r.id} r={r} />
                ))}
              </div>
            </>
          )}

          {UNTAKEN.length > 0 && (
            <div className="untaken">
              <h2>Ideas we didn&apos;t take</h2>
              <p className="fine">
                Ideas we watched or planned that never became trades. Levels are entry / stop / target at the last
                recorded plan.
              </p>
              <div className="table-scroll">
                <table className="untaken-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Idea</th>
                      <th>First posted</th>
                      <th>Levels</th>
                      <th>Status</th>
                      <th>Note</th>
                    </tr>
                  </thead>
                  <tbody>
                    {UNTAKEN.map((u) => (
                      <tr key={u.id}>
                        <td className="nowrap">{u.id}</td>
                        <td className="nowrap">
                          {u.pair} · {u.direction} · {u.timeframe}
                        </td>
                        <td className="nowrap">{u.firstSeen}</td>
                        <td className="nowrap">{u.levels ?? "Not stated"}</td>
                        <td>
                          <span className={`tag status ${statusTone(u.status)}`}>{u.status}</span>
                        </td>
                        <td>{u.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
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
