import type { Metadata } from "next";
import CtaLink from "@/components/CtaLink.tsx";
import RiskNote from "@/components/RiskNote.tsx";
import { ENGINE_NAME } from "@/lib/config.ts";

export const metadata: Metadata = {
  title: "Our Edge | Myth vs Market",
  description: "We start with market behavior, not market mythology. How our research and proprietary Market Behavior Engine work.",
};

// Copy approved by Gloria (Addendum, December 2026). Don't add internal tool names,
// thresholds or research figures here until they are verified and approved.
export default function OurEdge() {
  return (
    <>
      <section className="hero">
        <div className="wrap narrow-hero">
          <p className="eyebrow">Our Edge</p>
          <h1>We start with market behavior, not market mythology.</h1>
          <p className="lead">
            Trading is full of named patterns and technical concepts. But recognizing a pattern on a chart is not the
            same as demonstrating that it has an independent predictive advantage. That is the question behind Myth vs
            Market.
          </p>
        </div>
      </section>

      <section className="section alt">
        <div className="wrap narrow">
          <h2>Our research philosophy</h2>
          <p>
            Our working thesis is that directional context and displacement — meaningful, forceful price movement —
            provide a useful starting point for understanding market behavior. Instead of treating a moving average, fair
            value gap, order block or Fibonacci level as a standalone confirmation, we examine how it relates to the price
            movement that produced it.
          </p>
          <p>
            These concepts can be useful ways of describing price. We want to know which observations actually add
            information, under what conditions, and where they do not. We test the ideas rather than assume the labels
            are the explanation.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap narrow">
          <h2>From research to proprietary technology</h2>
          <p>
            We have studied historical price data across multiple markets and years. That research informed the
            development of our proprietary {ENGINE_NAME}, a private monitoring system designed to identify interesting
            directional and displacement activity on the four-hour timeframe.
          </p>
          <p>
            Rather than requiring us to scan every chart manually, the engine surfaces conditions for review. It is not a
            price-prediction machine, an automated trading bot or a guarantee that a setup will succeed.
          </p>
        </div>
      </section>

      <section className="section alt">
        <div className="wrap narrow">
          <h2>Technology monitors. Human judgment evaluates.</h2>
          <p>
            We review what the engine identifies in its wider market context. Not every observation becomes a trade
            idea. When we select one for publication, we share the entry conditions, stop loss, target and relevant
            context. You decide whether it fits your circumstances.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap narrow">
          <h2>Why this matters for real life</h2>
          <p>
            Our technology helps us focus attention on interesting market activity rather than watching charts all day.
            That is what makes our selective approach possible. Some weeks produce ideas; others do not. We do not
            manufacture trades to meet a publishing quota.
          </p>
          <p>
            See the dated examples in The Receipts, including losses and early closures. Then experience the approach
            for yourself through our free WhatsApp channel.
          </p>
          <div className="cta-row">
            <CtaLink href="/receipts" cta="receipts" where="our_edge" variant="secondary">
              See the Receipts
            </CtaLink>
            <CtaLink href="/join" cta="join" where="our_edge">
              Join the Free WhatsApp Channel
            </CtaLink>
          </div>
          <RiskNote>
            Historical observations and proprietary monitoring do not guarantee future trade outcomes. Trading involves
            substantial risk of loss; you remain responsible for your decisions and risk management.
          </RiskNote>
        </div>
      </section>
    </>
  );
}
