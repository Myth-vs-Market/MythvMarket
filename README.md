# Myth vs Market: signup site

The free signup site for mythvsmarket.com (Phase 1). Next.js on Vercel. Subscribers are stored in Airtable, and the one welcome email is sent through Resend.

## How a signup works

1. The form posts to `/api/signup`. The server checks every field. A hidden honeypot field and a minimum fill time catch bots, which get a normal reply and nothing is stored.
2. **The record is saved first.** If Airtable fails, the person sees "try again". They never get a false success.
3. **Repeat signups:** an email that is already on the list changes nothing. Consent, source and welcome status stay as they were, and no second welcome is sent.
4. **Two submits at once:** these merge into one record (an Airtable upsert on `normalized_email`). Only the submit that created the record sends the welcome.
5. **After replying:** the person goes to `/welcome`. The server then sends the welcome through Resend, using the idempotency key `welcome-<recordId>`, so a retry can never double-send. The result is written back to the record:
   - **SENT:** the email went out.
   - **FAILED:** Resend clearly refused it.
   - **REVIEW:** unclear, for example a timeout after 3 attempts.
6. **Test data:** any signup that isn't on the production deploy is saved with `is_test = true`.

## Bounces and complaints

`/api/webhooks/resend` checks the Svix signature and sets `email_status`:
- **BOUNCED:** a hard bounce. Temporary bounces are ignored.
- **COMPLAINT:** someone marked the email as spam.

Repeated or out-of-order events are safe, because the status only ever moves up: ACTIVE → UNSUBSCRIBED → BOUNCED → COMPLAINT.

## Environment variables

These are set in Vercel → Settings → Environment Variables. Never commit them. See `.env.example`.

| Name | What |
|---|---|
| `AIRTABLE_TOKEN` | Personal access token, scoped to the MvM base only. Scopes: `data.records:read`, `data.records:write` |
| `AIRTABLE_BASE_ID` | `apps65PxMn6Evsogi` |
| `AIRTABLE_TABLE_ID` | `tbl29tNFityxTcYjJ` |
| `RESEND_API_KEY` | Sending access, for the mythvsmarket.com domain only |
| `RESEND_WEBHOOK_SECRET` | From Resend → Webhooks (`whsec_…`) |
| `ALLOW_INDEXING` | Set to `true` in Production only, after launch approval |

## Deploys

- **Preview:** every push runs tests and deploys a protected preview. You need a Vercel login to see it. Workflow: `deploy-preview.yml`.
- **Production:** run it by hand from the Actions tab, on `main`, typing `LAUNCH`. Workflow: `deploy-production.yml`.
- **Repo secrets used by both:** `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`.

## Editing content

- **Welcome email:** `lib/email.ts`.
- **WhatsApp link and consent/terms wording:** `lib/config.ts`. Bump the version string whenever wording changes.
- **Pages:** Home (`components/blocks.tsx`), Our Edge (`app/our-edge`), FAQ (`lib/faq.ts`), The Receipts (`lib/receipts.ts`), Join (`app/join`). Copy is Gloria's approved wording; change it only with her OK.
- **Receipts:** add entries to `RECEIPTS` in `lib/receipts.ts` and images to `public/receipts/`. Follow the publishing rules at the top of that file. Set `COVERAGE.complete` only if the list is the full, verified record.
- **Engine name:** only ever "Market Behavior Engine" (`lib/config.ts`). No internal tool names, thresholds or unverified research figures on the site.
- **Policy pages:** `app/privacy`, `app/terms`. Both show a "Draft wording" notice until they're approved.

## Tracking

Vercel Web Analytics counts visits without cookies. Custom events:
- `signup`
- `cta_click` with `cta` (join, our_edge, receipts, faq) and `where` (the spot on the page)
- `whatsapp_click`: a click only, not a confirmed follow.

These only record once Vercel Web Analytics is switched on (needs Gloria's approval).

Unique signups and their sources come from Airtable.

## Local

```
npm ci
npm test
npm run build
```

`scripts/mock-apis.mjs` is a local stand-in for Airtable and Resend. Point `AIRTABLE_API_URL` and `RESEND_API_URL` at it to test the whole flow without real keys.

## Weekly limits check

`/api/cron/usage` runs every Monday 01:00 UTC (09:00 Manila) on production (schedule in `vercel.json`). It counts usage from Airtable, compares it with the free-plan limits in `lib/usage.ts`, and emails a summary to `ALERT_TO` (default support@mythvsmarket.com). The subject says "ACTION NEEDED" when anything is at 70% of a limit, a welcome email FAILED or needs REVIEW, or one is stuck in PENDING.

- Production needs `CRON_SECRET` (any long random string) in Vercel → Environment Variables → Production. Vercel sends it automatically; without it the route refuses to run.
- On a preview, open `/api/cron/usage` to see the report, or `/api/cron/usage?send=1` to also send the email.

## Limits to watch (free plans)

- **Airtable:** 1,000 API calls per month. A new signup uses about 3 calls, so that's roughly 300 signups a month.
- **Resend:** 3,000 emails per month, 100 per day.
