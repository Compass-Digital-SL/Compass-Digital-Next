# Content admin — decisions (COMDIGIT-161.1)

How the content admin dashboard is shaped. Every later admin step (161.2–161.5) reads this file so it stays standalone. Owner answers recorded with dates as they come in.

Constraints that bound every option below: public site stays static and fast (Lighthouse 95+ mobile, ~150 KB first-load JS/route), WCAG 2.2 AA, no new dependency or third-party service without the owner's OK, never invent facts/clients/reviews (CLAUDE.md).

Status: **decided 2026-12-18** (all five answered — see Summary).

---

## Q1 — What goes in the admin?

Confirmed (in scope): **blog/insights**, **our work** (sample sites + case studies), **testimonials**.

Candidates to add: FAQs, team members, industry pages, anything else.

| Option | For | Against |
|--------|-----|---------|
| **A. Just the 3 confirmed types (recommended)** | Smallest, fastest to ship; the 3 types change often and genuinely need non-dev editing | FAQs/team/industry edits still need a dev until a later pass |
| B. + FAQs | FAQs do change | More schemas, screens, tests now |
| C. + team members | Team page churns as staff change | Needs photos + bios workflow; low volume |
| D. + industry pages | — | These are SEO landing pages with fixed structure; safer as code |

**Recommendation: A.** Keep v1 tight: insights, work, testimonials only. Fixed/low-churn pages (home, services, industries, about, FAQs, team) stay in code; promote any of them into the admin in a later step if real editing demand appears.

**Owner answer (2026-12-18):** **A — just the 3 confirmed types** (insights, our work, testimonials). FAQs, team and industry pages stay in code for v1.

---

## Q2 — Who edits, and how do they log in?

Possible editors (confirm): **Harsha** (admin), **Anjula**, **Themiya**.

Login methods: email magic link · Google sign-in · GitHub account · passkeys.

**Does each Q3 approach need a GitHub account?**
- Git-based / Keystatic **GitHub mode**: **yes** — every editor needs a GitHub account with write access to the repo.
- Git-based / **Keystatic Cloud** or Decap + external identity: **no** — editors sign in with email/Google; the service commits to the repo on their behalf (adds a hosted dependency → needs OK).
- Self-built admin (Q3b) or hosted CMS (Q3c): **no** — email/Google/passkey as configured.

| Option | For | Against |
|--------|-----|---------|
| **A. GitHub login, 3 invited users, roles admin+editor (recommended if Q3=a)** | No extra service; access controlled by repo collaborators; free | Non-technical editors must create/manage a GitHub account |
| B. Email magic link | Simplest for non-technical users | Needs a hosted auth/identity service (dependency + maybe cost) |
| C. Google sign-in | Familiar; team likely has Google already | Needs OAuth setup + an auth layer/service |

**Recommendation: A** (pairs with the recommended Git-based approach). If a GitHub account is a real barrier for Anjula/Themiya, fall back to **Keystatic Cloud** (email/Google, no GitHub) — small hosted dependency, free tier, decided in Q3.

**Owner answer (2026-12-18):** **A — 3 users, GitHub login.** Roles: **Anjula = admin**; **Harsha** and **Themiya** = editors. Each editor needs a GitHub account with repo access; no public sign-up.

---

## Q3 — How is the admin built?

| Option | Speed / security | Cost | Login | Drafts/preview | If the service disappears |
|--------|------------------|------|-------|----------------|---------------------------|
| **(a) Git-based editor — Keystatic (recommended)** | Best: content is files in the repo, public pages stay fully static, **no admin JS on public routes**, no database to secure | Free, open source | GitHub (or Keystatic Cloud for email/Google) | Draft flag in content; preview via a draft/preview build | **Content stays** — it's just MDX/JSON files in our repo; only the editor UI is affected |
| (b) Self-built admin + database | We control everything | Dev time; a DB to host, secure, back up | Any we build | We build it | Content lives in our DB — our responsibility to run and back up |
| (c) Hosted CMS — Sanity | Good; content via API/CDN | Free tier, then paid as usage grows | Their accounts | Built-in | Content is on their service — needs export; migration risk |

**Keystatic specifics (the recommended pick):** Next.js App Router native, admin mounts at `/keystatic` (we gate + `noindex` it in 161.3); content as MDX (body) + JSON (fields) in the repo; publishing a change = a commit = a Vercel rebuild. Compared with Decap: Keystatic is actively maintained and App-Router-first; Decap leans on Netlify Identity/Git Gateway which we'd rather not add.

**Image limits (recommendation):** max **500 KB** per image; formats **jpg/png/webp**; **alt text required** on every image (schema-enforced); served via `next/image` with fixed dimensions (no CLS).

**Recommendation: (a) Keystatic**, GitHub mode, images as above.

**Owner answer (2026-12-18):** **(a) Keystatic, GitHub mode.** Install Keystatic (owner OK to be confirmed when 161.2/161.3 install it). Image limits set to the recommended defaults: **max 500 KB**, formats **jpg/png/webp**, **alt text required**, served via `next/image` with fixed dimensions — adjust in the summary if needed.

---

## Q4 — Where do enquiries go until a CRM is connected?

The contact form (reworked 158.1) posts to one server action → validate (zod) → spam checks → a single lead-destination module. Destinations:

| Option | Cost | Privacy | Owner must set up |
|--------|------|---------|-------------------|
| **A. Email to the team (recommended)** | Free–low (needs a transactional email sender, e.g. Resend free tier) | Lead data only in the team inbox | A sending account + an API key in env |
| B. Google Sheet | Free | Lead data in Google Sheets | A sheet + service credentials |
| C. Webhook | Free–depends | Goes wherever the webhook points | The receiving endpoint |
| D. Several (e.g. email + sheet) | As above | Copies in more places | Both of the above |

**Spam protection:**
- **A. Honeypot + time check + rate limit (recommended):** no third party, no privacy cost, invisible to users.
- B. CAPTCHA service: stronger against bots but adds a third-party script (speed + privacy cost, needs OK).

**Recommendation: Q4 = A** (email to the team) with **honeypot + time check + rate limit**. Easiest to run, no third-party data store, and swapping in a CRM later is just a new adapter + env var. (158.5 covers email deliverability.)

**Owner answer (2026-12-18):** **D — Email to the team AND a Google Sheet** (both, via the lead-destination module as two adapters). **Spam: honeypot + time check + rate limit** (no third party). Owner to set up: a transactional email sender + API key, and a Google Sheet + service credentials (env vars, names only in `.env.example`). 158.5 covers email deliverability.

---

## Q5 — Must a testimonial have "permission confirmed" before publishing?

**Recommendation: Yes.** A testimonial cannot be published unless a **permission-confirmed** flag is ticked, and **client name** + **business** are required fields (CLAUDE.md: never invent reviews). Enforced in the schema (161.2) and the editor (161.3).

**Owner answer (2026-12-18):** **Yes** — permission-confirmed tick required before publish; **client name** and **business** are required fields. Enforced in schema (161.2) + editor (161.3).

---

## Summary (decided 2026-12-18)

- **Q1 content types:** insights, our work, testimonials only. Fixed/low-churn pages stay in code.
- **Q2 editors + login:** 3 users via GitHub login — **Anjula = admin**, **Harsha** + **Themiya** = editors. GitHub account with repo access required; no public sign-up.
- **Q3 approach:** Keystatic (Git-based, GitHub mode). Images: max 500 KB; jpg/png/webp; alt text required; `next/image` fixed dimensions.
- **Q4 lead destination:** email to the team **and** a Google Sheet (two adapters). Spam: honeypot + time check + rate limit (no third party).
- **Q5 testimonial permission:** permission-confirmed tick required before publish; name + business required.

Carried defaults the owner may still adjust: image limits (Q3) and the honeypot/rate-limit spam approach (Q4) were taken as recommended rather than separately chosen.
