# Lead hand-off (COMDIGIT-158.1)

How a website enquiry travels from the contact / free-call form to the team,
and exactly how to connect a CRM later. No CRM is built — the site is only
*ready* for one (COMDIGIT-160 was dropped; see `docs/PLAN-CHANGES.md`).

## The one path

```
ContactForm (client)                      src/components/ContactForm/
   │  <form action={submitContact}>        — works with JS on or off
   ▼
submitContact() server action             src/components/ContactForm/action.ts
   │  honeypot → time check → zod validate → rate limit → de-dupe
   ▼
dispatchLead(lead, destinations)           src/lib/leads/dispatch.ts
   │  fans out to every configured destination, in parallel
   ├─► email   (Resend HTTP API)           src/lib/leads/destinations/email.ts
   ├─► sheet   (Apps Script web app)       src/lib/leads/destinations/sheet.ts
   └─► log     (fallback when none set)    src/lib/leads/destinations/log.ts
```

The form and pages know nothing about where a lead goes. Everything funnels
through `dispatchLead` and the `LeadDestination` interface, so a new destination
(a CRM) is purely additive.

## The Lead object

`src/lib/leads/types.ts`. A validated enquiry, no secrets, no raw form data:

| Field         | Type     | Notes                                             |
|---------------|----------|---------------------------------------------------|
| `name`        | string   | required                                          |
| `business`    | string   | required                                          |
| `phone`       | string   | required — phone or WhatsApp (how we reply)       |
| `email`       | string?  | optional                                          |
| `service`     | string   | required — the human label (e.g. "SEO")           |
| `message`     | string   | required                                          |
| `pageUrl`     | string   | the page the enquiry came from, e.g. `/contact/`  |
| `submittedAt` | string   | ISO 8601, stamped when accepted                   |

### Field limits and validation (`src/lib/leads/schema.ts`, zod)

- Every field is validated **on the server** — the browser is never trusted.
- All text is trimmed; `<` and `>` are rejected (no HTML is stored or sent).
- Lengths: name ≤ 100, business ≤ 120, phone 5–40, email ≤ 160, message ≤ 2000.
- `service` must be one of `src/lib/leads/services.ts` (the six services + "Not
  sure yet"). A `?service=<slug>` link pre-selects it on the form.
- `consent` must be ticked. The checkbox posts `on`; anything else fails.
- An empty `email` is allowed and becomes `undefined`.

## Spam protection (no third party — `docs/admin/DECISIONS.md` Q4)

1. **Honeypot** — a hidden `company_website` field. If filled, the submit is a
   bot: it gets the same generic success message and nothing is sent.
2. **Time check** — a submit faster than 2.5s is treated as a bot (same generic
   success). Skipped when there is no start time (a no-JS submit), so real
   no-JS visitors are never penalised.
3. **Rate limit** — max 6 submits per IP per 10 minutes (`guards.ts`).
4. **De-dupe** — the same name + phone + message within 60s sends one lead.

Rate limit and de-dupe are in-memory and **best-effort**: on a serverless
platform each instance keeps its own counts and they reset on cold start. They
blunt rapid abuse; the honeypot and time check do most of the bot filtering.

## Destinations and error handling

A `LeadDestination` is `{ name, send(lead) → { ok } | { ok:false, error } }`.
Implementations **never throw** — they catch and return `{ ok:false, error }`,
and `error` carries **no personal data** (it is for logs).

`dispatchLead` sends to every configured destination in parallel. A lead counts
as **not lost** if *any* destination accepts it. If **all** fail, the action:

- logs the failure with no personal data (just the page and that it failed), and
- returns an error that shows the visitor a **WhatsApp / phone fallback** so the
  enquiry is never silently dropped.

Configured via env (all optional; a group unset is skipped; with none set the
`log` fallback keeps the form working in dev / CI / pre-launch):

| Destination | Env vars                                             |
|-------------|------------------------------------------------------|
| Email       | `RESEND_API_KEY`, `LEAD_EMAIL_FROM`, `LEAD_EMAIL_TO` |
| Google Sheet| `SHEETS_WEBHOOK_URL`, `SHEETS_WEBHOOK_SECRET` (opt.) |

Names only live in `.env.example`; values go in the Vercel project (never the
repo). Email deliverability (SPF/DKIM/DMARC) is **COMDIGIT-158.5**.

## What the owner must set up

**Email (Resend).** Create a Resend account, verify the sending domain
(`compassdigital.space`), create an API key. Set `RESEND_API_KEY`,
`LEAD_EMAIL_FROM` (e.g. `Compass Digital <leads@compassdigital.space>`) and
`LEAD_EMAIL_TO` (the team inbox) in Vercel. DNS records come in 158.5.

**Google Sheet (no service account needed).** In the team's Google Sheet, open
**Extensions → Apps Script**, paste a script like this, and **Deploy → New
deployment → Web app** (execute as *me*, access *Anyone*). Copy the `/exec` URL
into `SHEETS_WEBHOOK_URL`, and set the same `SHEETS_WEBHOOK_SECRET` here and in
the script.

```js
const SECRET = "set-this-and-match-SHEETS_WEBHOOK_SECRET";
function doPost(e) {
  const body = JSON.parse(e.postData.contents);
  if (SECRET && body.secret !== SECRET) {
    return ContentService.createTextOutput("forbidden");
  }
  const l = body.lead;
  SpreadsheetApp.getActiveSheet().appendRow([
    l.submittedAt, l.name, l.business, l.phone, l.email || "",
    l.service, l.message, l.pageUrl,
  ]);
  return ContentService.createTextOutput("ok");
}
```

## Adding a CRM later — new adapter + env var, no form changes

1. Write `src/lib/leads/destinations/<crm>.ts` exporting a factory that returns a
   `LeadDestination` (follow `email.ts` / `sheet.ts`: catch errors, return
   `{ ok:false, error }`, keep personal data out of `error`).
2. Add its env var names to `src/env.schema.ts` and `.env.example`.
3. In `leadConfigFromEnv()` (`src/components/ContactForm/action.ts`), add the
   config when its env is present; in `buildDestinations()`
   (`src/lib/leads/dispatch.ts`), push the new destination.
4. Add a unit test with a fake/mocked HTTP call.

The form, the pages, the validation and the visitor experience do not change.
To **replace** email/sheet with the CRM, just unset their env vars.

## Where the code lives

- `src/components/ContactForm/` — the form (client), server action, state.
- `src/lib/leads/` — schema, guards, dispatch, destinations, services, types.
- Tests: `src/lib/leads/*.test.ts` (schema, guards, dispatch, destinations);
  `e2e/contact.spec.ts` and `e2e/get-a-quote.spec.ts` (success, every validation
  error, honeypot, failed send, JS-disabled, service prefill).
