# Email deliverability for lead notifications (COMDIGIT-158.5)

New website enquiries are emailed to the team through **Resend** (the email
lead destination chosen in `docs/admin/DECISIONS.md` Q4; the code is
`src/lib/leads/destinations/email.ts`, which calls `https://api.resend.com`).
The sender is `LEAD_EMAIL_FROM`, e.g. **`Compass Digital <leads@compassdigital.space>`**.

For those emails to reach the inbox (and not spam, and not be rejected), the
sending domain **`compassdigital.space`** must be verified in Resend and its
**SPF, DKIM and DMARC** DNS records must exist. This file is the record of what
to add. **Harsha adds the DNS records himself at launch** (159.2 / 159.3) — the
build never changes DNS.

> **Why this matters:** without DKIM + SPF, mailbox providers (Gmail, Outlook)
> treat the mail as unauthenticated and are likely to junk or bounce it. Gmail
> and Yahoo now *require* SPF + DKIM + a DMARC record for bulk senders.

---

## Status

| # | Action | Owner | State |
|---|--------|-------|-------|
| 1 | Verify the sending domain in the Resend dashboard | Harsha | **Pending** — needs the Resend account (see "Waiting on Harsha", below) |
| 2 | Document the SPF / DKIM / DMARC records to add in DNS | Claude | **Done** — this file |
| 3 | Send a test notification on the Vercel preview and confirm delivery | Harsha + Claude | **Blocked** — needs the Resend key **and** a Vercel preview deploy (153.4 is deferred, see `docs/PLAN-CHANGES.md`) |

Secrets stay out of the repo: `RESEND_API_KEY`, `LEAD_EMAIL_FROM`, `LEAD_EMAIL_TO`
are set in the Vercel project only; their **names** are in `.env.example`.

---

## Step 1 — Verify the domain in Resend (Harsha)

1. Sign in to Resend → **Domains** → **Add Domain**.
2. Enter **`compassdigital.space`** (use the root so `leads@compassdigital.space`
   is a valid sender). Resend may suggest a sending subdomain such as
   `send.compassdigital.space`; the root is fine and matches `LEAD_EMAIL_FROM`.
   If you pick a subdomain instead, make `LEAD_EMAIL_FROM` use that subdomain.
3. Pick the region closest to visitors; it decides the SES host in the SPF/MX
   record below. Note which region you chose.
4. Resend shows the exact DNS records to add. **Copy the values from that screen**
   — the DKIM public key and the regional host are generated per-domain and are
   not in this file (we never invent DNS values). This file tells you the record
   **shape** and where each goes; the dashboard gives the real values.
5. Add the records in DNS (Step 2), then click **Verify** in Resend. Propagation
   is usually minutes but can take up to a few hours.

---

## Step 2 — The DNS records to add

Add these at whoever hosts DNS for `compassdigital.space`. Use the **exact
values Resend shows you**; the names/types below tell you what each one is.
Many DNS panels omit the domain suffix — if so, enter just the **host** part
(e.g. `resend._domainkey`, not the full name).

### DKIM — authenticates the message (required)

| Type | Name (host) | Value |
|------|-------------|-------|
| `TXT` | `resend._domainkey.compassdigital.space` | *(the `p=…` public key Resend shows — long string, paste exactly)* |

Resend may show the DKIM record as `CNAME` instead of `TXT` depending on setup —
add whichever type the dashboard specifies, with the value it gives.

### SPF — authorises Resend/SES to send for the domain (required)

Resend sends via Amazon SES, so SES must be authorised. Resend typically asks
for **both** an `MX` and a `TXT` (SPF) record on the sending domain/subdomain:

| Type | Name (host) | Value (from the dashboard) |
|------|-------------|----------------------------|
| `MX` | the sending domain Resend shows (e.g. `send.compassdigital.space` or the root) | `feedback-smtp.<region>.amazonses.com` with the priority Resend gives (usually `10`) |
| `TXT` | same name as the MX above | `v=spf1 include:amazonses.com ~all` |

**Do not create a second root-domain SPF record.** A domain may have only one
`v=spf1` TXT record. If `compassdigital.space` already has one (e.g. for other
mail), **merge** `include:amazonses.com` into the existing record rather than
adding a new one:

```
v=spf1 include:amazonses.com include:<existing> ~all
```

### DMARC — tells inboxes what to do and gives reports (strongly recommended)

Start in monitor mode (`p=none`) so nothing is blocked while we watch reports,
then tighten later. Add **one** record:

| Type | Name (host) | Value |
|------|-------------|-------|
| `TXT` | `_dmarc.compassdigital.space` | `v=DMARC1; p=none; rua=mailto:dmarc@compassdigital.space; fo=1` |

- Replace `dmarc@compassdigital.space` with a real inbox that will receive the
  aggregate reports (or drop `rua=…` if none is wanted).
- After a few weeks of clean reports, raise the policy to `p=quarantine` and
  later `p=reject` for stronger protection.

---

## Step 3 — Live test on the Vercel preview (do once Resend + Vercel are ready)

> Blocked until the Resend domain is verified (Step 1) **and** the site has a
> Vercel preview deploy (153.4). Record the result below when done.

1. In the Vercel project, set `RESEND_API_KEY`, `LEAD_EMAIL_FROM`
   (`Compass Digital <leads@compassdigital.space>`) and `LEAD_EMAIL_TO` (the team
   inbox) for **Preview** (and later Production).
2. Open the enquiry form on the preview URL and submit one clearly-marked test
   enquiry (see `docs/launch/enquiry-test.md` for the full manual journey).
3. Confirm the notification arrives in the team inbox **and lands in the inbox,
   not spam**. In Gmail, open the message → **Show original** and check
   **SPF: PASS**, **DKIM: PASS**, **DMARC: PASS**.
4. If it junks or fails any check, re-check the records in Step 2 (DKIM pasted
   exactly, only one SPF record, verification shows "Verified" in Resend).

### Test log

| Date | Env | SPF | DKIM | DMARC | Inbox or spam | By |
|------|-----|-----|------|-------|---------------|----|
| _pending_ | | | | | | |

---

## Waiting on Harsha

- **Resend account + verified domain + API key.** Create the Resend account,
  verify `compassdigital.space` (Step 1), add the DNS records (Step 2), create an
  API key, and set `RESEND_API_KEY`, `LEAD_EMAIL_FROM`, `LEAD_EMAIL_TO` in Vercel.
- **A Vercel preview deploy** (153.4, currently deferred) before the live test
  (Step 3) can run.

Until both are in place the form still works: with no email env set, the lead
hand-off skips email and falls back to the log/other destinations, so no enquiry
is lost (see `docs/leads/HANDOFF.md`).
