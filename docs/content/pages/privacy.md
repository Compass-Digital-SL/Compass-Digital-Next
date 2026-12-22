# Privacy Policy — content brief (Harsha to write)

> **Why this file is a brief, not finished copy.** The 158.3 step asked Claude to
> draft the privacy text, but the project rule in `.claude/rules/content.md` says
> **"Claude must not write legal text (privacy, terms) — that copy comes from
> me."** The rule wins, so this file gives you everything factual you need to
> write the policy, with the wording left to you (and, ideally, a lawyer). Task
> 154.4 builds the `/privacy/` page from this file, so please fill in the copy
> before 154.4's privacy run.

Write the policy in plain, short sentences for non-technical business owners. It
should cover the sections below. The **facts** under each heading are confirmed
and safe to use; the **[decision]** notes need your call.

## Sections the page must cover

### 1. What we collect from the contact / quote form
Facts (from the 158.1 form): name, business name, phone or WhatsApp number, email
(optional), service of interest, the message, the page the enquiry came from, and
basic timing used only to block spam. A consent checkbox is required. We don't ask
for sensitive or payment information.

### 2. Why we collect it and where enquiries go
Fact (from `docs/admin/DECISIONS.md`): enquiries are sent to the team by **email**
and recorded in a private **Google Sheet**, both team-only. We don't sell data or
share it for others' marketing.

### 3. Analytics
Fact: we use **Vercel Web Analytics** and **Vercel Speed Insights**, which are
**cookieless** and don't identify individuals or track across sites. No Google
Analytics, no ad trackers. (This is why the site needs no cookie banner — see
`docs/security.md`.)

### 4. How long we keep enquiry data
**[decision]** Choose a retention period and wording (e.g. "we delete enquiry
records within N months of our last contact unless you become a client").

### 5. How to see, correct or delete your data
Facts (contact, from `docs/content/facts.md`): **info@compassdigital.space** and
**+94 76 365 1998** (phone / WhatsApp). Describe how someone asks and roughly how
soon you respond.

### 6. Sri Lanka PDPA note
Mention Sri Lanka's Personal Data Protection Act as something you've checked /
will check with a lawyer. **Do not claim full compliance.** A lawyer should
confirm whether a named "data controller" contact and a formal rights process
must be stated.

### 7. Changes + contact
A line that the policy may change (with the date at the top), and the contact
details again.

## Still outstanding
- **[decision]** Retention period (section 4).
- **Registered legal name / company number** — still missing in
  `docs/content/facts.md`; add it if the lawyer says the policy needs it.
- Legal review of the final wording before launch (159.x).
