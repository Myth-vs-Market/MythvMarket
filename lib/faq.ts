// FAQ copy approved by Gloria (Handoff sections 03–04 + Addendum, December 2026).
// Two wording fixes vs. the source: "signals" → "trade ideas" in two questions.

export type Faq = { q: string; a: string };
export type FaqGroup = { title: string; items: Faq[] };

export const FAQ_GROUPS: FaqGroup[] = [
  {
    title: "Philosophy and service",
    items: [
      {
        q: "Why do you treat trading as a side hustle?",
        a: "We believe trading should complement your life rather than consume it. You don’t need to quit your job or catch every market move. Grab a piece of the market and go live your life.",
      },
      {
        q: "Why four-hour swing trading?",
        a: "The four-hour timeframe fits our preferred pace. It lets us evaluate broader price movements without reacting to every minute-by-minute fluctuation. It does not eliminate the need to monitor risk or positions.",
      },
      {
        q: "Why don’t you trade every day?",
        a: "We wait for price action worth evaluating. Some weeks have several suitable opportunities and others have none. We don’t create trades to fill a quota.",
      },
      {
        q: "What makes Myth vs Market different?",
        a: "We developed a proprietary Market Behavior Engine informed by historical research. Our approach emphasizes market direction, displacement and subsequent price behavior rather than relying on familiar chart patterns alone. The engine surfaces conditions for human review; we select the ideas we share.",
      },
      {
        q: "What do you actually send?",
        a: "Selected four-hour forex and gold ideas, with written entry conditions, stop loss, target and context. Charts can help illustrate an idea, but the key information is in writing.",
      },
      {
        q: "How often will I receive trade ideas?",
        a: "The free channel aims to share about one idea per week when suitable opportunities exist. There is no guaranteed number. The planned paid service will include the complete selection of published trade ideas under the same rules.",
      },
      {
        q: "What happens if there are no trades that week?",
        a: "We will post a brief note explaining that there were no suitable opportunities to share. A quiet week is a normal part of selective trading.",
      },
      {
        q: "Will I need to watch charts or WhatsApp all day?",
        a: "We aim to reduce the time you spend searching for ideas. There is no live room or requirement to participate in a chat. You still need to check an idea’s current validity, monitor positions and manage risk.",
      },
      {
        q: "What if I see an alert late?",
        a: "You can skip it. Check the current status and entry conditions before acting; ideas can expire or become invalid. There is no need to chase a missed opportunity.",
      },
      {
        q: "Do I have to take every idea?",
        a: "No. You decide whether an idea fits your circumstances, existing exposure and risk tolerance. We do not manage your account or execute trades for you.",
      },
    ],
  },
  {
    title: "Our research and technology",
    items: [
      {
        q: "What do you mean by displacement?",
        a: "Displacement describes a meaningful, forceful movement in price. We study that movement in its directional context and observe what happens afterward. Displacement alone does not guarantee continuation or a successful trade.",
      },
      {
        q: "Are you saying indicators and chart patterns do not work?",
        a: "No. They can help describe or contextualize price behavior. We test whether they add useful information rather than assume a familiar pattern is an independent trading edge.",
      },
      {
        q: "Is this a trading bot or software subscription?",
        a: "No. Our proprietary monitoring technology is used privately by our team. We share selected four-hour trade ideas, not access to the software. It does not execute trades in your account.",
      },
      {
        q: "Does the research prove that the trade ideas will be profitable?",
        a: "No. Historical market behavior and live monitoring are different from verified trading performance. We report the actual outcomes of our published ideas in The Receipts; past results do not guarantee future performance.",
      },
    ],
  },
  {
    title: "Results and membership",
    items: [
      {
        q: "Why might you close a personal trade early?",
        a: "We are not trying to extract every possible pip. Market conditions, exposure or practical commitments may lead us to close a personal trade early. We report that separately from the later outcome of the original idea.",
      },
      {
        q: "How can I see real examples?",
        a: "Visit The Receipts. We show dated examples of originally recorded ideas and what happened afterward, with paper/live labels where applicable. A historical example is not an active signal.",
      },
      {
        q: "Do you show losses?",
        a: "Yes. We include losses, wins, early closures, untriggered or expired ideas, and unresolved ideas when applicable. We do not present selected winners as the complete record.",
      },
      {
        q: "Do you guarantee a win rate, profits or income?",
        a: "No. Trading involves substantial risk of loss. Historical results do not guarantee future performance, and individual results depend on execution, costs, account size, risk and the opportunities taken.",
      },
      {
        q: "Is the free channel really free?",
        a: "Yes. You can remain in the free WhatsApp channel without paying. There is no obligation to upgrade.",
      },
      {
        q: "What is the difference between free and paid?",
        a: "The free channel offers about one idea per week when available. When the paid membership launches, it will provide the full selection of published ideas using the same selective approach. Neither guarantees a trade count. Paid membership is not available at this launch.",
      },
      {
        q: "Is this a course, mentorship or a live trading room?",
        a: "No. We publish research-based content, but our service focuses on identifying and sharing selective trade ideas, not teaching a course, running live sessions or managing accounts.",
      },
      {
        q: "Is this suitable for beginners?",
        a: "It is primarily intended for people who understand basic trading, order execution, position sizing and risk management. It is not a substitute for learning those skills.",
      },
      {
        q: "Who is this not for?",
        a: "People expecting daily alerts, guaranteed returns, quick income to cover living expenses, a live room or someone to manage their account. We aim to serve people who want to remain involved without making trading their entire life.",
      },
      {
        q: "How do I leave or ask a question?",
        a: "You can leave the free WhatsApp channel at any time and unsubscribe from marketing emails. Contact support@mythvsmarket.com with questions. Paid terms and cancellation instructions will be made available before paid enrollment opens.",
      },
    ],
  },
];
