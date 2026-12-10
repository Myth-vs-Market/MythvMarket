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
- **Landing sections:** `components/blocks.tsx`. Yellow "Placeholder" boxes mark content that's still to come.
- **Policy pages:** `app/privacy`, `app/terms`. Both show a "Draft wording" notice until they're approved.

## Tracking

Vercel Web Analytics counts visits without cookies. Custom events:
- `signup`
- `whatsapp_click`: a click only, not a confirmed follow.

Unique signups and their sources come from Airtable.

## Local

```
npm ci
npm test
npm run build
```

`scripts/mock-apis.mjs` is a local stand-in for Airtable and Resend. Point `AIRTABLE_API_URL` and `RESEND_API_URL` at it to test the whole flow without real keys.

## Limits to watch (free plans)

- **Airtable:** 1,000 API calls per month. A new signup uses about 3 calls, so that's roughly 300 signups a month.
- **Resend:** 3,000 emails per month, 100 per day.
