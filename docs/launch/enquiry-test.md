# Manual enquiry test on the Vercel preview (COMDIGIT-158.4)

The e2e suite proves the enquiry journey against a **mocked** destination (it
never sends to a real inbox or sheet). This is the one real-world check to do
by hand on a Vercel **preview** deployment, once the lead destinations are
connected, so you see an actual lead land where the team will read it.

Do this before launch (159.x), after the Resend and Google Sheet env vars are
set on the preview environment (see `docs/leads/HANDOFF.md`). Until those are
set, the form still works but the lead only goes to the server log, so there is
nothing to find in an inbox or sheet yet.

## Before you start

- A Vercel **preview** URL for this branch (not production).
- On that preview's environment, the lead env vars from `docs/leads/HANDOFF.md`:
  - Email: `RESEND_API_KEY`, `LEAD_EMAIL_FROM`, `LEAD_EMAIL_TO`.
  - Google Sheet: `SHEETS_WEBHOOK_URL` (and `SHEETS_WEBHOOK_SECRET` if used).
- Access to the team inbox (`LEAD_EMAIL_TO`) and the Google Sheet.

## The journey to walk through

1. Open the preview and go to a **service page**, e.g. `/services/seo/`.
2. Click the free-call button (on the SEO page it reads **"Ask for a free SEO
   review"**). You should land on **`/get-a-quote/`**.
3. Fill the form with test details you will recognise:
   - Name: `TEST — <today's date>`
   - Business: `Preview Test`
   - Phone / WhatsApp: your own number
   - What do you need?: **SEO**
   - Message: `Preview enquiry test — please ignore.`
   - Tick the consent box.
4. Wait a few seconds (a submit faster than ~2.5s is treated as a bot), then
   press **Get my free quote**.
5. You should see the success message: *"Thank you. Your message is on its
   way … within one working day."*

## Where to look for the test lead

- **Email:** an enquiry email arrives in the team inbox (`LEAD_EMAIL_TO`).
  Check it is **in the inbox, not spam** — if it is in spam, that is what
  COMDIGIT-158.5 (SPF/DKIM/DMARC) fixes. The email should show the name,
  business, phone, service (**SEO**) and the source page (**/get-a-quote/**).
- **Google Sheet:** a new row appears with the same fields (submitted time,
  name, business, phone, email, service, message, page URL).

If a lead reaches **either** place, nothing was lost. If **neither** arrives,
the form will have shown the visitor the WhatsApp / phone fallback instead of
the success message — check the env vars are set on this preview and that the
Resend domain / Apps Script web app are live.

## Failure path (optional, good to see once)

To confirm the safety net, you can temporarily remove the lead env vars on the
preview and submit again: instead of success you should see *"something went
wrong sending your message"* with a **WhatsApp** link and the phone number, so
a visitor always has a way to reach us. Put the env vars back afterwards.

## Clean up

Delete the test email and the test row from the Sheet so they are not counted
as real enquiries.
