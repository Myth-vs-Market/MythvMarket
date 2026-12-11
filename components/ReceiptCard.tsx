/* eslint-disable @next/next/no-img-element */
import type { Receipt } from "@/lib/receipts.ts";

export default function ReceiptCard({ r }: { r: Receipt }) {
  const tone = r.status === "Win" ? "win" : r.status === "Loss" ? "loss" : "neutral";
  return (
    <article className="receipt card" id={r.id}>
      <header className="receipt-head">
        <div>
          <p className="receipt-id">{r.id}</p>
          <h3>
            {r.pair} · {r.direction} · {r.timeframe}
          </h3>
          <p className="fine">Published {r.publishedAt}</p>
        </div>
        <div className="receipt-tags">
          <span className={`tag ${r.evidence === "Live" ? "live" : r.evidence === "Paper" ? "paper" : "idea"}`}>
            {r.evidence}
          </span>
          <span className={`tag status ${tone}`}>{r.status}</span>
        </div>
      </header>

      <div className="receipt-grid">
        <div>
          <h4>Original idea</h4>
          <dl>
            <dt>Entry</dt>
            <dd>{r.entry}</dd>
            <dt>Stop / invalidation</dt>
            <dd>{r.stop}</dd>
            <dt>Target</dt>
            <dd>{r.target}</dd>
            {r.context && (
              <>
                <dt>Context</dt>
                <dd>{r.context}</dd>
              </>
            )}
          </dl>
          <img src={r.beforeImage} alt={`${r.id} original chart`} loading="lazy" />
        </div>
        <div>
          <h4>What happened</h4>
          <dl>
            <dt>Published idea result</dt>
            <dd>{r.ideaResult}</dd>
            {r.outcomeAt && (
              <>
                <dt>Outcome time</dt>
                <dd>{r.outcomeAt}</dd>
              </>
            )}
            {r.personalExit && (
              <>
                <dt>Separate personal exit</dt>
                <dd>{r.personalExit}</dd>
              </>
            )}
          </dl>
          {r.afterImage && <img src={r.afterImage} alt={`${r.id} outcome chart`} loading="lazy" />}
        </div>
      </div>
      {r.reconstructed && <p className="fine">Note: this record was reconstructed after the fact.</p>}
    </article>
  );
}
