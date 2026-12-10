// Landing page sections as reusable blocks. Reorder or reuse them on other pages.
// Rules for real content: label paper vs live results, include losses,
// no made-up stats or testimonials.
import SignupForm from "./SignupForm.tsx";
import Placeholder from "./Placeholder.tsx";

export function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div>
          <p className="eyebrow">Free WhatsApp feed</p>
          <h1>Trading myths, tested against the market.</h1>
          <p className="lead">
            Research plus human judgment, shared free on WhatsApp. Every result is labeled paper or live, losses included.
          </p>
          <Placeholder label="hero headline and subhead">
            Gloria to supply the final headline and subhead. The text above is a working draft.
          </Placeholder>
        </div>
        <div id="signup">
          <SignupForm />
        </div>
      </div>
    </section>
  );
}

export function Problem() {
  return (
    <section className="section alt">
      <div className="wrap narrow">
        <p className="eyebrow">The problem</p>
        <h2>Most trading advice is a myth nobody checked.</h2>
        <Placeholder label="the problem">
          2–3 short paragraphs on the myths new traders run into. No claims we can&apos;t back up.
        </Placeholder>
      </div>
    </section>
  );
}

export function Philosophy() {
  return (
    <section className="section">
      <div className="wrap narrow">
        <p className="eyebrow">Side-hustle philosophy</p>
        <h2>Built for people with a day job.</h2>
        <Placeholder label="side-hustle philosophy">
          Gloria&apos;s view on trading as a side hustle: time commitment, risk, realistic expectations.
        </Placeholder>
      </div>
    </section>
  );
}

export function Method() {
  return (
    <section className="section alt">
      <div className="wrap">
        <p className="eyebrow">How it works</p>
        <h2>Research plus human judgment</h2>
        <div className="cards">
          <div className="card">
            <h3>1. Research</h3>
            <Placeholder label="research step" />
          </div>
          <div className="card">
            <h3>2. Human judgment</h3>
            <Placeholder label="judgment step" />
          </div>
          <div className="card">
            <h3>3. Honest results</h3>
            <p>
              Every result is labeled <span className="tag paper">Paper</span> or <span className="tag live">Live</span>,
              and losses are shown.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Receipts() {
  return (
    <section className="section">
      <div className="wrap">
        <p className="eyebrow">Receipts</p>
        <h2>Before and after</h2>
        <Placeholder label="before/after receipts">
          Real screenshots only. Each one labeled <span className="tag paper">Paper</span> or{" "}
          <span className="tag live">Live</span>, with dates. Include losing trades. No made-up numbers or testimonials.
        </Placeholder>
      </div>
    </section>
  );
}

export function FreeOffer() {
  return (
    <section className="section alt">
      <div className="wrap narrow center">
        <p className="eyebrow">The free offer</p>
        <h2>What you get, free</h2>
        <ul style={{ textAlign: "left", display: "inline-block" }}>
          <li>Access to the free Myth vs Market WhatsApp Channel</li>
          <li>One welcome email with your link and setup steps</li>
          <li>No card, no payment</li>
        </ul>
        <Placeholder label="offer details">What the free channel posts and how often.</Placeholder>
      </div>
    </section>
  );
}

export function FormBlock() {
  return (
    <section className="section">
      <div className="wrap" style={{ maxWidth: 520 }}>
        <SignupForm />
      </div>
    </section>
  );
}

const FAQS: { q: string; a: string }[] = [
  { q: "Is it really free?", a: "Yes. The WhatsApp Channel is free and there's no card or payment." },
  {
    q: "What happens after I sign up?",
    a: "You go straight to a page with the WhatsApp Channel link, and we send one welcome email with the same link and setup steps.",
  },
  {
    q: "Will you email me marketing?",
    a: "Only if you tick the optional box, and not yet: we're not sending marketing emails for now. Either way you get the one welcome email.",
  },
  { q: "Is this financial advice?", a: "No. Myth vs Market is educational content. Trading involves risk, including loss of money." },
  { q: "Do you sell my email?", a: "No. See the Privacy Policy for what we store and why." },
];

export function Faq() {
  return (
    <section className="section alt">
      <div className="wrap narrow">
        <p className="eyebrow">FAQ</p>
        <h2>Questions</h2>
        {FAQS.map((f) => (
          <details className="faq" key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
