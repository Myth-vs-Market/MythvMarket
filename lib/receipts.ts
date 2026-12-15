// The Receipts: from Gloria's "Mythvmarket Receipts Register" (tracked list, 9 Nov – 2 Dec 2026)
// and the #trade-signal-ideas Slack channel. Images: before/after charts from the Slack posts.
//
// Labels (decided by Darryl, Dec 15): a taken trade is Live unless the post says "paper" (Gloria)
// or "test trade" (Danzel), which are shown as Paper. Per the register: TI-04 follows Gloria's
// later correction (entry never reached); TI-01 and TI-05 are counted as taken wins.
//
// Publishing rules (from the handoff):
// - Times are the original post or chart time in US Central time, not fill times.
// - Include losing as well as winning ideas, and ideas that were never taken.
// - Don't alter chart timestamps or present a later chart as the original alert.
// - Remove balances, account IDs and personal details from every image.
// - Images go in /public/receipts/ (e.g. /receipts/TI-02-before.png).

export type Evidence = "Paper" | "Live" | "Idea only";
export type Status =
  | "Win"
  | "Win – early close"
  | "Loss"
  | "Loss – early close"
  | "Open"
  | "Not triggered"
  | "Not taken"
  | "Still waiting";

export type Receipt = {
  id: string; // as in Gloria's register
  pair: string;
  direction: "Long" | "Short";
  timeframe: string; // "H4", "D1", or "Not stated"
  publishedAt: string; // original post/chart time, with timezone
  takenAt?: string; // when the entry was reported, if later than the idea
  status: Status;
  entry: string;
  stop: string;
  target: string;
  context?: string;
  levelsNote?: string; // where the levels come from, when not the first post
  beforeImage?: string; // original screenshot posted with the idea or entry
  beforeCaption?: string;
  outcomeAt?: string;
  ideaResult: string;
  personalExit?: string;
  afterImage?: string; // original screenshot posted with the close report
  afterCaption?: string;
  revealVideo?: string; // short reveal of the original close chart (MP4)
  revealPoster?: string; // final frame of that reveal (the full chart)
  evidence: Evidence;
  reconstructed?: boolean;
};

// Ideas that were watched or planned but never taken. Shown as a simple list.
export type UntakenIdea = {
  id: string;
  pair: string;
  direction: "Long" | "Short";
  timeframe: string;
  firstSeen: string; // date, US Central
  levels?: string; // entry / stop / target at the last recorded plan
  status: Status;
  note: string;
};

export type Coverage = {
  period: string;
  complete: boolean; // true = this is the full tracked list for the period
  taken: { live: number; paper: number };
  results: { wins: number; losses: number; open: number };
  notTaken: number;
};

const CT = "CT"; // US Central time

export const RECEIPTS: Receipt[] = [
  {
    id: "TI-01",
    pair: "EURUSD",
    direction: "Short",
    timeframe: "H4",
    publishedAt: `9 Nov 2026, 04:35 ${CT}`,
    status: "Win",
    entry: "1.12191 (0.618 Fibonacci level)",
    stop: "1.12728",
    target: "1.11317",
    context: "Planned entry at the 0.618 retracement on the 4-hour chart.",
    outcomeAt: `11 Nov 2026, 04:05 ${CT} (close report)`,
    ideaResult: "Win, reported 11 Nov",
    beforeImage: "/receipts/TI-01-before.webp",
    beforeCaption: "Chart posted with the idea, 9 Nov",
    afterImage: "/receipts/TI-01-after.webp",
    revealVideo: "/receipts/TI-01-reveal.mp4",
    revealPoster: "/receipts/TI-01-reveal.webp",
    afterCaption: "Chart posted with the close report, 11 Nov",
    evidence: "Live",
  },
  {
    id: "TI-02",
    pair: "NZDUSD",
    direction: "Short",
    timeframe: "H4",
    publishedAt: `9 Nov 2026, 04:41 ${CT}`,
    status: "Win",
    entry: "0.56083",
    stop: "0.56581",
    target: "0.55269",
    context: "Falling EMAs; price reached a fair value gap at the 0.61 Fibonacci level.",
    outcomeAt: `13 Nov 2026, 04:18 ${CT} (close report)`,
    ideaResult: "Win",
    beforeImage: "/receipts/TI-02-before.webp",
    beforeCaption: "Chart posted with the entry, 9 Nov",
    afterImage: "/receipts/TI-02-after.webp",
    revealVideo: "/receipts/TI-02-reveal.mp4",
    revealPoster: "/receipts/TI-02-reveal.webp",
    afterCaption: "Chart posted with the close report, 13 Nov",
    evidence: "Live",
  },
  {
    id: "TI-03",
    pair: "GBPJPY",
    direction: "Long",
    timeframe: "H4",
    publishedAt: `9 Nov 2026, 04:57 ${CT}`,
    status: "Loss",
    entry: "211.969",
    stop: "211.074",
    target: "213.769",
    context: "Small test trade, testing a late entry after the main move had played out.",
    outcomeAt: `13 Nov 2026, 04:06 ${CT} (close report)`,
    ideaResult: "Loss",
    beforeImage: "/receipts/TI-03-before.webp",
    beforeCaption: "Chart posted with the entry, 9 Nov",
    afterImage: "/receipts/TI-03-after.webp",
    revealVideo: "/receipts/TI-03-reveal.mp4",
    revealPoster: "/receipts/TI-03-reveal.webp",
    afterCaption: "Chart posted with the close report, 13 Nov",
    evidence: "Paper",
  },
  {
    id: "TI-05",
    pair: "EURUSD",
    direction: "Short",
    timeframe: "H4",
    publishedAt: `9 Nov 2026, 05:03 ${CT} (watch note)`,
    status: "Win",
    entry: "1.11955",
    stop: "1.12738",
    target: "1.11321",
    context: "Watching the 4-hour bounce near 1.1196 for a lower high.",
    levelsNote: "Levels from the later entry chart; the exact entry time wasn't recorded.",
    outcomeAt: "Closed by 11 Nov 2026 (exact time not recorded)",
    ideaResult: "Win",
    evidence: "Live",
  },
  {
    id: "TI-08",
    pair: "GBPUSD",
    direction: "Short",
    timeframe: "D1",
    publishedAt: `10 Nov 2026, 04:02 ${CT}`,
    status: "Win",
    entry: "1.34248",
    stop: "1.35114",
    target: "1.33394",
    outcomeAt: `10 Nov 2026, 12:53 ${CT} (close report)`,
    ideaResult: "Paper win (exit price not recorded)",
    beforeImage: "/receipts/TI-08-before.webp",
    beforeCaption: "Daily chart posted with the paper entry, 10 Nov",
    afterImage: "/receipts/TI-08-after.webp",
    afterCaption: "4-hour chart posted with the paper win, 10 Nov",
    evidence: "Paper",
  },
  {
    id: "TI-11",
    pair: "GBPJPY",
    direction: "Short",
    timeframe: "H4",
    publishedAt: `10 Nov 2026, 04:03 ${CT}`,
    status: "Win – early close",
    entry: "212.058",
    stop: "214.204",
    target: "209.142",
    levelsNote: "Levels from the 11 Nov chart.",
    outcomeAt: "Closed by 16 Nov 2026 (exact time not recorded)",
    ideaResult: "Paper win, closed early",
    evidence: "Paper",
  },
  {
    id: "TI-10",
    pair: "EURJPY",
    direction: "Short",
    timeframe: "H4",
    publishedAt: `10 Nov 2026, 05:58 ${CT}`,
    status: "Win – early close",
    entry: "177.451",
    stop: "178.472",
    target: "176.139",
    outcomeAt: `16 Nov 2026, 04:32 ${CT} (close report)`,
    ideaResult: "Closed early in profit",
    beforeImage: "/receipts/TI-10-before.webp",
    beforeCaption: "Chart posted with the entry, 10 Nov",
    afterImage: "/receipts/TI-10-after.webp",
    revealVideo: "/receipts/TI-10-reveal.mp4",
    revealPoster: "/receipts/TI-10-reveal.webp",
    afterCaption: "Chart posted with the close report, 16 Nov",
    evidence: "Live",
  },
  {
    id: "TI-15",
    pair: "USDJPY",
    direction: "Long",
    timeframe: "H4",
    publishedAt: `12 Nov 2026, 04:41 ${CT} (idea)`,
    takenAt: `18 Nov 2026, 04:07 ${CT} (entry reported)`,
    status: "Win – early close",
    entry: "159.292",
    stop: "157.633",
    target: "161.140",
    context: "First posted as a pipeline idea on 12 Nov; entered on 17 Nov.",
    levelsNote: "Levels from the entry chart (the 12 Nov plan was 158.231 / 155.968 / 160.493).",
    outcomeAt: `1 Dec 2026, 13:02 ${CT} (close report)`,
    ideaResult: "Target was reached later, on 2 Dec",
    personalExit: "Closed manually in profit on 1 Dec, before the target",
    beforeImage: "/receipts/TI-15-before.webp",
    beforeCaption: "Daily chart posted with the entry report, 18 Nov",
    afterImage: "/receipts/TI-15-after.webp",
    revealVideo: "/receipts/TI-15-reveal.mp4",
    revealPoster: "/receipts/TI-15-reveal.webp",
    afterCaption: "4-hour chart posted with the close report, 1 Dec. It shows two positions on this idea.",
    evidence: "Live",
  },
  {
    id: "TI-19",
    pair: "EURJPY",
    direction: "Short",
    timeframe: "H4",
    publishedAt: `18 Nov 2026, 04:18 ${CT} (idea chart)`,
    takenAt: `19 Nov 2026, 06:23 ${CT} (entry reported)`,
    status: "Win – early close",
    entry: "176.064",
    stop: "177.225",
    target: "174.288",
    levelsNote: "Levels from the 19 Nov entry chart (the 18 Nov plan was 176.291 / 177.345 / 174.515).",
    outcomeAt: `20 Nov 2026, 03:53 ${CT} (close report)`,
    ideaResult: "Closed early in profit",
    beforeImage: "/receipts/TI-19-before.webp",
    beforeCaption: "Chart posted with the entry, 19 Nov",
    afterImage: "/receipts/TI-19-after.webp",
    revealVideo: "/receipts/TI-19-reveal.mp4",
    revealPoster: "/receipts/TI-19-reveal.webp",
    afterCaption: "Chart posted with the close report, 20 Nov",
    evidence: "Live",
  },
  {
    id: "EX-20261124-EU",
    pair: "EURUSD",
    direction: "Short",
    timeframe: "H4",
    publishedAt: `24 Nov 2026, 09:03 ${CT}`,
    status: "Win",
    entry: "1.09864",
    stop: "1.10367",
    target: "1.08853",
    outcomeAt: `30 Nov 2026, 09:18 ${CT} (close report)`,
    ideaResult: "Target hit",
    beforeImage: "/receipts/EX-20261124-EU-before.webp",
    beforeCaption: "Chart posted with the entry, 24 Nov",
    evidence: "Live",
  },
  {
    id: "EX-20261124-GJ",
    pair: "GBPJPY",
    direction: "Short",
    timeframe: "H4",
    publishedAt: `24 Nov 2026, 09:12 ${CT}`,
    status: "Loss – early close",
    entry: "208.905",
    stop: "210.681",
    target: "206.825",
    outcomeAt: `1 Dec 2026, 12:58 ${CT} (close report)`,
    ideaResult: "Closed manually at a small loss after the trend appeared to change",
    beforeImage: "/receipts/EX-20261124-GJ-before.webp",
    beforeCaption: "Chart posted with the entry, 24 Nov",
    afterImage: "/receipts/EX-20261124-GJ-after.webp",
    revealVideo: "/receipts/EX-20261124-GJ-reveal.mp4",
    revealPoster: "/receipts/EX-20261124-GJ-reveal.webp",
    afterCaption: "Chart posted with the close report, 1 Dec",
    evidence: "Live",
  },
  {
    id: "TI-23",
    pair: "EURGBP",
    direction: "Long",
    timeframe: "Not stated",
    publishedAt: `30 Nov 2026, 04:19 ${CT}`,
    status: "Open",
    entry: "0.83442",
    stop: "0.83196",
    target: "0.83850",
    context: "Fibonacci level + support + fair value gap. Posted with a warning that the reversal might be early.",
    ideaResult: "Open at the last report; no close posted yet",
    beforeImage: "/receipts/TI-23-before.webp",
    beforeCaption: "Chart posted with the entry, 30 Nov",
    evidence: "Live",
  },
];

export const UNTAKEN: UntakenIdea[] = [
  { id: "TI-04", pair: "AUDUSD", direction: "Short", timeframe: "H4", firstSeen: "9 Nov", levels: "0.69721 / 0.70806 / 0.68518", status: "Not triggered", note: "Planned entry was never reached." },
  { id: "TI-06", pair: "EURUSD", direction: "Short", timeframe: "D1/H4", firstSeen: "9 Nov", status: "Not taken", note: "Watch: sweep above 1.128, then rejection. No levels set." },
  { id: "TI-07", pair: "GBPJPY", direction: "Short", timeframe: "D1/H4", firstSeen: "9 Nov", status: "Not taken", note: "Watch: lower high, then a break below 211.2. No levels set." },
  { id: "TI-09", pair: "AUDUSD", direction: "Short", timeframe: "H4", firstSeen: "10 Nov", levels: "0.69590 / 0.70243 / 0.68524", status: "Not taken", note: "Fair value gap + 0.618 retracement plan." },
  { id: "TI-12", pair: "EURUSD", direction: "Short", timeframe: "H4", firstSeen: "12 Nov", levels: "1.11744 / 1.12961 / 1.09705", status: "Still waiting", note: "Waiting for the pullback at the last report (23 Nov)." },
  { id: "TI-13", pair: "GBPUSD", direction: "Short", timeframe: "H4", firstSeen: "12 Nov", levels: "1.33106 / 1.34604 / 1.30855", status: "Not taken", note: "A smaller setup qualified on 30 Nov but was passed (exposure, holiday)." },
  { id: "TI-14", pair: "AUDJPY", direction: "Short", timeframe: "H4", firstSeen: "12 Nov", levels: "106.612 / 107.771 / 104.920", status: "Not taken", note: "Setup qualified on 30 Nov but was missed." },
  { id: "TI-16", pair: "AUDUSD", direction: "Short", timeframe: "H4", firstSeen: "12 Nov", levels: "0.68438 / 0.69614 / 0.66807", status: "Not taken", note: "A smaller variant qualified on 30 Nov but was missed." },
  { id: "TI-17", pair: "XAUUSD", direction: "Short", timeframe: "H4", firstSeen: "12 Nov", levels: "3755.004 / 3934.340 / 3514.633", status: "Still waiting", note: "Waiting for the pullback at the last report (23 Nov)." },
  { id: "TI-18", pair: "USDCAD", direction: "Long", timeframe: "H4", firstSeen: "12 Nov", levels: "1.41378 / 1.39016 / 1.43710", status: "Still waiting", note: "Waiting for clearer price action (30 Nov)." },
  { id: "TI-20", pair: "GBPJPY", direction: "Short", timeframe: "H4", firstSeen: "23 Nov", levels: "209.418 / 210.944 / 207.338", status: "Not taken", note: "Not entered at this plan." },
  { id: "TI-21", pair: "EURJPY", direction: "Short", timeframe: "H4", firstSeen: "23 Nov", levels: "175.213 / 176.255 / 173.739", status: "Still waiting", note: "Waiting at the last report." },
  { id: "TI-22", pair: "USDCHF", direction: "Long", timeframe: "H4", firstSeen: "23 Nov", levels: "0.82505 / 0.81195 / 0.84466", status: "Still waiting", note: "Longer-term idea, waiting at the last report." },
];

function countCoverage(): Coverage {
  const live = RECEIPTS.filter((r) => r.evidence === "Live").length;
  const paper = RECEIPTS.filter((r) => r.evidence === "Paper").length;
  const wins = RECEIPTS.filter((r) => r.status.startsWith("Win")).length;
  const losses = RECEIPTS.filter((r) => r.status.startsWith("Loss")).length;
  const open = RECEIPTS.filter((r) => r.status === "Open").length;
  return {
    period: "9 November – 2 December 2026",
    complete: true,
    taken: { live, paper },
    results: { wins, losses, open },
    notTaken: UNTAKEN.length,
  };
}

export const COVERAGE: Coverage | null = countCoverage();
