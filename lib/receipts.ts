// The Receipts: dated examples from Gloria's November 2026 tracked list.
// Source of truth: Gloria's list. Images: prepared by Danzel, approved by Gloria.
//
// Publishing rules (from the handoff):
// - Match Gloria's tracked list exactly (ID, pair, direction, date/time with timezone, status).
// - Include losing as well as winning ideas. Never crop away losses.
// - Don't alter chart timestamps or present a later chart as the original alert.
// - Paper or Live only when execution is documented; otherwise "Idea only". Hold unverified ones.
// - Label later reconstructions with `reconstructed: true`.
// - Remove balances, account IDs and personal details from every image.
// - Images go in /public/receipts/ (e.g. /receipts/MVM-001-before.png).

export type Evidence = "Paper" | "Live" | "Idea only";
export type Status = "Win" | "Loss" | "Early close" | "Not triggered" | "Expired" | "Pending" | "Unresolved";

export type Receipt = {
  id: string; // as in Gloria's list, e.g. "MVM-001"
  pair: string; // e.g. "XAUUSD"
  direction: "Long" | "Short";
  timeframe: "H4";
  publishedAt: string; // original date and time WITH timezone, e.g. "2026-11-03 14:00 UTC"
  status: Status;
  entry: string; // entry condition as originally written
  stop: string; // stop / invalidation
  target: string;
  context?: string;
  beforeImage: string; // original chart or contemporaneous record
  outcomeAt?: string; // outcome date and time with timezone
  ideaResult: string; // result of the published idea, e.g. "Target hit (+2.1R)" or "Stopped out (−1R)"
  personalExit?: string; // separate personal exit, if any, e.g. "Closed early at +0.8R"
  afterImage?: string;
  evidence: Evidence;
  reconstructed?: boolean; // true if the record was rebuilt later, not captured at the time
};

export type Coverage = {
  period: string; // e.g. "1–30 November 2026"
  // true only if the list below is the COMPLETE tracked record for the period and counts are verified.
  complete: boolean;
  countsByStatus?: Partial<Record<Status, number>>;
};

export const COVERAGE: Coverage | null = null;

export const RECEIPTS: Receipt[] = [];
