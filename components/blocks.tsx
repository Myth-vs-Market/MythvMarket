import Link from "next/link";
// Homepage sections. Copy approved by Gloria (Website & Infrastructure Handoff + Addendum,
// December 2026). Change wording only with her approval.
import CtaLink from "./CtaLink.tsx";
import RiskNote from "./RiskNote.tsx";
import RevealVideo from "./RevealVideo.tsx";
import { ENGINE_NAME } from "@/lib/config.ts";
import { COVERAGE } from "@/lib/receipts.ts";

// The hero shows one real receipt next to the full tally (losses included), so the
// proof on the homepage is never a cherry-picked win on its own.
function HeroReceipt() {
  const c = COVERAGE;
  return (
    <div className="hero-proof">
      <RevealVideo
        className="hero-chart"
        src="/receipts/TI-02-reveal.mp4"
        poster="/receipts/TI-02-reveal.webp"
        label="NZDUSD short, what happened after entry"
        caption={null}
      />
      {c && (
        <Link href="/receipts" className="tally">
          <span className="tally-title">Every trade we took, {c.period}</span>
          <span className="tally-row">
            <span>
              <b>{c.taken.live + c.taken.paper}</b> taken
            </span>
            <span>
              <b>{c.results.wins}</b> wins
            </span>
            <span>
              <b>{c.results.losses}</b> losses
            </span>
            <span>
              <b>{c.results.open}</b> open
            </span>
          </span>
          <span className="tally-link">See all the receipts</span>
        </Link>
      )}
      <p className="hero-proof-note">
        Chart: NZDUSD short (TI-02), the original chart from our 13 Nov close report, revealed from the entry. Not
        live price data.
      </p>
    </div>
  );
}

export function Hero() {
  return (
    <section className="hero hero-home">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1 className="tagline">
            <span>Market Behavior.</span> <span className="myth">Not Market Mythology.</span>
          </h1>
          <p className="lead">
            Research-informed four-hour forex and gold swing trading ideas, powered by our proprietary {ENGINE_NAME}.
          </p>
          <p>
            Our approach starts with market direction and displacement, not a checklist of familiar chart patterns. We
            developed our own technology to monitor the markets and surface price action worth reviewing.
          </p>
          <p className="motto">
            Our technology watches. We evaluate. You decide whether to participate.
            <br />
            <span>Grab a piece of the market and go live your life.</span>
          </p>
          <div className="cta-row">
            <CtaLink href="/join" cta="join" where="home_hero">
              Join the Free WhatsApp Channel
            </CtaLink>
            <CtaLink href="/our-edge" cta="our_edge" where="home_hero" variant="secondary">
              Explore Our Edge
            </CtaLink>
            <CtaLink href="/receipts" cta="receipts" where="home_hero" variant="link">
              See the Receipts
            </CtaLink>
          </div>
        </div>
        <HeroReceipt />
      </div>
    </section>
  );
}

// Problem and philosophy read as one argument: the problem as a statement, our answer beside it.
export function ProblemPhilosophy() {
  return (
    <section className="section">
      <div className="wrap statement">
        <div>
          <h2 className="statement-head">Trading shouldn&apos;t become another full-time job.</h2>
          <p className="statement-sub">
            Hours watching charts. Conflicting strategies. Constantly checking whether you have missed a move. If
            trading is supposed to fit around your life, why let it take over your day? We take a different approach.
          </p>
        </div>
        <div className="statement-answer">
          <h3>Our side-hustle philosophy</h3>
          <p>
            Trading can complement your career, business, family and other interests. You don&apos;t need to catch
            every market move or trade every day. Our philosophy is simple: grab a piece of the market and go live your
            life.
          </p>
          <p>
            We focus on selective four-hour opportunities. Some weeks offer interesting setups; others don&apos;t. We
            are comfortable with both.
          </p>
        </div>
      </div>
    </section>
  );
}

const STEPS: { name: string; text: string }[] = [
  { name: "Research", text: "We test popular trading concepts against historical price behavior." },
  {
    name: "Monitor",
    text: "Our proprietary engine evaluates market direction, displacement and subsequent price behavior.",
  },
  { name: "Evaluate", text: "We apply human judgment to the conditions it surfaces." },
  { name: "Share", text: "We publish selected ideas with clear written levels and context." },
  { name: "Report", text: "We document the outcomes, including losses, early closures and ideas that never triggered." },
];

// A real sequence, so it is drawn as one: numbered stops on a single line.
export function Process() {
  return (
    <section className="section alt">
      <div className="wrap">
        <h2>Research → Monitor → Evaluate → Share → Report</h2>
        <ol className="timeline">
          {STEPS.map((s, i) => (
            <li key={s.name}>
              <span className="stop" aria-hidden="true">
                {i + 1}
              </span>
              <h3>{s.name}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function FreeChannel() {
  return (
    <section className="section">
      <div className="wrap channel">
        <div>
          <h2>What the free channel includes</h2>
          <ul className="ticks">
            <li>Approximately one four-hour trade idea per week when a suitable opportunity exists.</li>
            <li>Written entry conditions, stop loss and target information.</li>
            <li>Supporting charts when useful.</li>
            <li>Updates when an idea materially changes.</li>
            <li>Outcome reporting, and a brief note when no suitable idea is available.</li>
          </ul>
        </div>
        <p className="channel-not">
          No live trading room. No constant chat to monitor. No manufactured daily signals. The free channel remains
          free, with no obligation to upgrade.
        </p>
      </div>
    </section>
  );
}

// Closing band: the last decision on the page, so it gets the strongest contrast.
export function Fit() {
  return (
    <section className="closing">
      <div className="wrap closing-grid">
        <div>
          <h2>Is it for you?</h2>
          <p>
            If you know the basics of trading, prefer selective swing ideas and want help finding opportunities without
            giving up control, this may be a good fit. If you expect daily signals, guaranteed returns or account
            management, we are not the service for you.
          </p>
        </div>
        <div>
          <p className="see-how">See how we operate:</p>
          <div className="cta-row">
            <CtaLink href="/join" cta="join" where="home_fit">
              Join Free
            </CtaLink>
            <CtaLink href="/receipts" cta="receipts" where="home_fit" variant="secondary">
              The Receipts
            </CtaLink>
            <CtaLink href="/faq" cta="faq" where="home_fit" variant="secondary">
              Read the FAQ
            </CtaLink>
          </div>
        </div>
        <RiskNote />
      </div>
    </section>
  );
}
