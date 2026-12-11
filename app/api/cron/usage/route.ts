// Weekly limits check. Vercel runs this on the schedule in vercel.json (production only)
// and sends "Authorization: Bearer <CRON_SECRET>". It emails a summary to ALERT_TO
// (default support@mythvsmarket.com, which forwards to the Gmail inbox).
//
// On preview deployments (already behind Vercel login) it can be opened by hand:
//   /api/cron/usage          → shows the report, sends nothing
//   /api/cron/usage?send=1   → also sends the email
import { NextResponse } from "next/server";
import { listAll } from "@/lib/airtable.ts";
import { sendInternal } from "@/lib/resend.ts";
import { buildReport, reportSubject, reportText, type UsageRow } from "@/lib/usage.ts";
import { SUPPORT_EMAIL, isProductionDeploy } from "@/lib/config.ts";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const FIELDS = ["created_at", "welcome_sent_at", "welcome_status", "email_status", "is_test"];

export async function GET(req: Request) {
  const prod = isProductionDeploy();
  if (prod) {
    const secret = process.env.CRON_SECRET;
    if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) {
      return NextResponse.json({ ok: false }, { status: 401 });
    }
  }
  const send = prod || new URL(req.url).searchParams.get("send") === "1";

  try {
    const { rows, calls } = await listAll(FIELDS);
    const report = buildReport(rows as UsageRow[], new Date(), calls);
    let emailId: string | null = null;
    if (send) {
      emailId = await sendInternal({
        to: process.env.ALERT_TO || SUPPORT_EMAIL,
        subject: reportSubject(report),
        text: reportText(report),
      });
    }
    return NextResponse.json({ ok: true, sent: Boolean(emailId), report });
  } catch (err) {
    console.error("usage check failed:", (err as Error).message);
    return NextResponse.json({ ok: false, error: (err as Error).message }, { status: 500 });
  }
}
