// Weekly limits check: pure calculations (no network), so they can be tested.
//
// Free-plan limits as of December 2026. Update these if a plan changes.
export const LIMITS = {
  airtableRecords: 1000, // records per base (Airtable Free)
  airtableApiCallsPerMonth: 1000, // API calls per month (Airtable Free)
  resendEmailsPerMonth: 3000, // Resend Free
  resendEmailsPerDay: 100, // Resend Free
};
export const WARN_AT = 0.7; // warn at 70% of any limit

// Rough Airtable API calls per activity, from how the site works:
// a new signup = lookup + create + welcome status update; a repeat signup = lookup.
export const CALLS_PER_SIGNUP = 3;

export type UsageRow = {
  created_at?: string;
  welcome_sent_at?: string;
  welcome_status?: string;
  email_status?: string;
  is_test?: boolean;
};

export type UsageReport = {
  generatedAt: string;
  month: string; // "2026-12"
  totalRecords: number;
  testRecords: number;
  signupsThisMonth: number; // real (non-test) signups
  signupsLast7Days: number;
  welcomesThisMonth: number; // all welcome emails sent this month, incl. tests
  busiestDayLast7: { day: string; emails: number } | null;
  estApiCallsThisMonth: number;
  needsReview: number; // FAILED or REVIEW
  stuckPending: number; // PENDING for over an hour
  suppressed: number; // BOUNCED or COMPLAINT
  warnings: string[];
};

const pct = (n: number, of: number) => `${Math.round((n / of) * 100)}%`;

export function buildReport(rows: UsageRow[], now: Date, jobCallsThisRun: number): UsageReport {
  const month = now.toISOString().slice(0, 7);
  const weekAgo = now.getTime() - 7 * 24 * 3600 * 1000;
  const hourAgo = now.getTime() - 3600 * 1000;

  let testRecords = 0, signupsThisMonth = 0, signupsLast7Days = 0, welcomesThisMonth = 0;
  let needsReview = 0, stuckPending = 0, suppressed = 0, monthActivity = 0;
  const perDay: Record<string, number> = {};

  for (const r of rows) {
    if (r.is_test) testRecords++;
    const created = r.created_at ? Date.parse(r.created_at) : NaN;
    if (r.created_at?.startsWith(month)) {
      monthActivity++;
      if (!r.is_test) signupsThisMonth++;
    }
    if (!r.is_test && created >= weekAgo) signupsLast7Days++;
    if (r.welcome_sent_at) {
      if (r.welcome_sent_at.startsWith(month)) welcomesThisMonth++;
      if (Date.parse(r.welcome_sent_at) >= weekAgo) {
        const d = r.welcome_sent_at.slice(0, 10);
        perDay[d] = (perDay[d] ?? 0) + 1;
      }
    }
    if (r.welcome_status === "FAILED" || r.welcome_status === "REVIEW") needsReview++;
    if (r.welcome_status === "PENDING" && created < hourAgo) stuckPending++;
    if (r.email_status === "BOUNCED" || r.email_status === "COMPLAINT") suppressed++;
  }

  const busiest = Object.entries(perDay).sort((a, b) => b[1] - a[1])[0];
  // Signups this month (incl. tests) × calls each, plus this check (it runs weekly, so ~4–5×).
  const estApiCallsThisMonth = monthActivity * CALLS_PER_SIGNUP + jobCallsThisRun * 5;

  const warnings: string[] = [];
  const check = (label: string, n: number, of: number) => {
    if (n >= of * WARN_AT) warnings.push(`${label}: ${n} of ${of} (${pct(n, of)}).`);
  };
  check("Airtable records (all, incl. tests)", rows.length, LIMITS.airtableRecords);
  check("Airtable API calls this month (estimate)", estApiCallsThisMonth, LIMITS.airtableApiCallsPerMonth);
  check("Welcome emails this month", welcomesThisMonth, LIMITS.resendEmailsPerMonth);
  if (busiest) check(`Emails on busiest day (${busiest[0]})`, busiest[1], LIMITS.resendEmailsPerDay);
  if (needsReview) warnings.push(`${needsReview} welcome email(s) FAILED or need REVIEW: check the "Welcome Needs Review" view.`);
  if (stuckPending) warnings.push(`${stuckPending} welcome email(s) stuck in PENDING for over an hour.`);

  return {
    generatedAt: now.toISOString(),
    month,
    totalRecords: rows.length,
    testRecords,
    signupsThisMonth,
    signupsLast7Days,
    welcomesThisMonth,
    busiestDayLast7: busiest ? { day: busiest[0], emails: busiest[1] } : null,
    estApiCallsThisMonth,
    needsReview,
    stuckPending,
    suppressed,
    warnings,
  };
}

export function reportSubject(r: UsageReport): string {
  return r.warnings.length
    ? `[Myth vs Market] Weekly check: ACTION NEEDED (${r.warnings.length})`
    : "[Myth vs Market] Weekly check: all OK";
}

export function reportText(r: UsageReport): string {
  const L = LIMITS;
  const lines = [
    r.warnings.length ? "ACTION NEEDED" : "All OK. Nothing is near a limit.",
    ...r.warnings.map((w) => `- ${w}`),
    "",
    `Signups (real, not tests): ${r.signupsLast7Days} in the last 7 days, ${r.signupsThisMonth} this month (${r.month}).`,
    "",
    "Free-plan usage:",
    `- Airtable records: ${r.totalRecords} of ${L.airtableRecords} (${pct(r.totalRecords, L.airtableRecords)}), incl. ${r.testRecords} test records`,
    `- Airtable API calls this month (estimate): ${r.estApiCallsThisMonth} of ${L.airtableApiCallsPerMonth} (${pct(r.estApiCallsThisMonth, L.airtableApiCallsPerMonth)})`,
    `- Welcome emails this month: ${r.welcomesThisMonth} of ${L.resendEmailsPerMonth} (${pct(r.welcomesThisMonth, L.resendEmailsPerMonth)})`,
    `- Busiest day in the last 7 days: ${r.busiestDayLast7 ? `${r.busiestDayLast7.emails} emails on ${r.busiestDayLast7.day}` : "no emails"} (limit ${L.resendEmailsPerDay}/day)`,
    "",
    "Email health:",
    `- Welcome emails FAILED or needing REVIEW: ${r.needsReview}`,
    `- Stuck in PENDING over an hour: ${r.stuckPending}`,
    `- Bounced or complained (suppressed): ${r.suppressed}`,
    "",
    "WhatsApp channel joins aren't counted here. Check the follower count in WhatsApp.",
    `Generated ${r.generatedAt}.`,
  ];
  return lines.join("\n");
}
