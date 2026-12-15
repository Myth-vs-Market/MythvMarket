/* eslint-disable @next/next/no-img-element */
import type { Receipt } from "@/lib/receipts.ts";
import LevelGraphic from "./LevelGraphic.tsx";
import RevealVideo from "./RevealVideo.tsx";

export function statusTone(status: string): "win" | "loss" | "neutral" {
  if (status.startsWith("Win")) return "win";
  if (status.startsWith("Loss")) return "loss";
  return "neutral";
}

export default function ReceiptCard({ r }: { r: Receipt }) {
  return (
    <article className="receipt card" id={r.id}>
      <header className="receipt-head">
        <div>
          <p className="receipt-id">{r.id}</p>
          <h3>
            {r.pair} · {r.direction} · {r.timeframe}
          </h3>
          <p className="fine">
            Posted {r.publishedAt}
            {r.takenAt && (
              <>
                <br />
                Taken {r.takenAt}
              </>
            )}
          </p>
        </div>
        <div className="receipt-tags">
          <span className={`tag ${r.evidence === "Live" ? "live" : r.evidence === "Paper" ? "paper" : "idea"}`}>
            {r.evidence}
          </span>
          <span className={`tag status ${statusTone(r.status)}`}>{r.status}</span>
        </div>
      </header>

      <div className="receipt-grid">
        <div>
          <h4>Original idea</h4>
          <dl>
            <dt>Entry</dt>
            <dd>{r.entry}</dd>
            <dt>Stop</dt>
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
          {r.levelsNote && <p className="fine">{r.levelsNote}</p>}
          <LevelGraphic id={r.id} pair={r.pair} direction={r.direction} entry={r.entry} stop={r.stop} target={r.target} />
          {r.beforeImage && (
            <figure className="receipt-shot">
              <a href={r.beforeImage} target="_blank" rel="noopener">
                <img src={r.beforeImage} alt={`${r.id}: ${r.beforeCaption ?? "original chart"}`} loading="lazy" />
              </a>
              <figcaption>{r.beforeCaption ?? "Original chart"} (original screenshot; tap to enlarge)</figcaption>
            </figure>
          )}
        </div>
        <div>
          <h4>What happened</h4>
          <dl>
            <dt>Result</dt>
            <dd>{r.ideaResult}</dd>
            {r.personalExit && (
              <>
                <dt>Our exit</dt>
                <dd>{r.personalExit}</dd>
              </>
            )}
            {r.outcomeAt && (
              <>
                <dt>When</dt>
                <dd>{r.outcomeAt}</dd>
              </>
            )}
          </dl>
          {r.revealVideo && r.revealPoster && (
            <RevealVideo src={r.revealVideo} poster={r.revealPoster} label="What happened after entry" />
          )}
          {r.afterImage && (
            <figure className="receipt-shot">
              <a href={r.afterImage} target="_blank" rel="noopener">
                <img src={r.afterImage} alt={`${r.id}: ${r.afterCaption ?? "outcome chart"}`} loading="lazy" />
              </a>
              <figcaption>{r.afterCaption ?? "Outcome chart"} (original screenshot; tap to enlarge)</figcaption>
            </figure>
          )}
        </div>
      </div>
      {r.reconstructed && <p className="fine">Note: this record was reconstructed after the fact.</p>}
    </article>
  );
}
