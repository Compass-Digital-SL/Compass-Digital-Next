# Plan changes — read before starting any step

Decisions that change the Jira build plan (COMDIGIT-119). Jira was updated to match on 2026-12-15. If Jira and this file ever disagree, ask the owner.

---

## 2026-12-15 — Defer Vercel hosting (153.4) and continuous deployment (153.5)

> **Superseded (2026-12-26).** Vercel is now connected: **153.4 is done** (merged — see below), and **153.5 (continuous deployment) is in progress** on branch `chore/cd`. The "Deferred" statuses in this section are kept for history only. Current state is in `docs/deploy.md` and `docs/NOW.md`.
>
> - **153.4 done:** project `compass-digital-next` exists on the `infocompassdigital-1623` Vercel team, linked to the GitHub repo. Every PR gets a preview deploy; pushes to `main` deploy to production. Node 22, framework Next.js. Deployment protection (SSO) is on. Documented in `docs/deploy.md`.
> - **153.5 in progress:** smoke tests on every preview/production deploy, release tagging, and rollback docs added; needs the owner to add the `VERCEL_AUTOMATION_BYPASS_SECRET` GitHub Actions secret (steps in `docs/deploy.md`).

**Decision (owner):** Keep building the site **locally** for now and connect Vercel **later, closer to launch**. Deployment was skipped at the point it came up in the order (right after 153.3).

**Why:** The Next.js app already runs locally (scaffolded in 153.1), so every page, style, test and most form logic can be built without a live deploy. The only manual blocker was authorising the Vercel GitHub app on the `Compass-Digital-SL` org; the owner chose to postpone that rather than pause local momentum.

**What this changes:**

| Step | Status |
|------|--------|
| **153.4** Connect Vercel (preview deploys) | **Deferred.** Not done. Vercel account `infocompassdigital-1623` (`info.compassdigital@gmail.com`, Hobby plan) exists and the Vercel MCP is connected, but no project was created and GitHub is **not** yet linked to Vercel. |
| **153.5** Continuous deployment (needs 153.4) | **Deferred** with it. |

**Order change:** after **153.3**, the next step is **152.6** (skip 153.4 and 153.5 for now). Resume 153.4 → 153.5 before the steps that truly need a live deploy — **157.3** (old-URL redirects), **158.x** (forms/WhatsApp/analytics), **161.4** (publish flow, depends on 153.4) and **159** (launch QA).

**What's lost while deferred:** no live PR preview URLs for phone-based review during page building (review locally / from screenshots instead).

**To resume:** owner authorises the Vercel GitHub app on `Compass-Digital-SL` (grant access to `Compass-Digital-Next`), then run 153.4. Nothing from local work needs to change.

---

## 2026-12-15 — No CRM build; add a content admin dashboard instead

**Decision (owner):**
1. **We will not build the CRM.** The website only needs to be *ready* to connect a CRM later.
2. **We need an admin dashboard** where the team can manage website content (blog/insights, our work, testimonials, etc.) without a developer.

**Size of change: large.** One whole epic is removed, a new one is added, and several steps change what they read, write or depend on.

### Removed

| Step | Was | Now |
|------|-----|-----|
| 160.1 | Decide CRM scope & stack | Dropped |
| 160.2 | CRM database schema | Dropped |
| 160.3 | CRM login, roles, lock-down | Dropped (admin login moves to 161.3) |
| 160.4 (+ 160.4a/b/c split) | CRM screens + dashboard | Dropped |
| 160.5 | Lead intake API | Replaced by the reworked 158.1 (below) |
| 160.6 | Import existing leads | Dropped |
| 160.7 (suggested in gap review) | CRM database backups | Dropped |

### Changed

| Step | Change |
|------|--------|
| **158.1** Contact form → CRM API | Becomes **Contact form → lead hand-off**. The form posts to one server action that validates (zod), runs spam checks, then passes the lead to a single "lead destination" module (e.g. `src/lib/leads/`). Today that module sends to the destination chosen in 161.1; a CRM later is a new adapter + env var, with no change to forms or pages. Drop `docs/crm/API.md` and `docs/crm/DECISIONS.md` from its Read-only list; spam rules come from `docs/admin/DECISIONS.md`. |
| **158.4** End-to-end enquiry test | Depends on 158.1 + 161.1 instead of 160.4/160.5. Asserts the lead reaches the (mocked) destination. |
| **158.5** (suggested) Email deliverability | More important if email is the interim lead destination. |
| **154.2 / 154.4** Copy deck + page builds | Insights articles, case studies and testimonials are **content entries** in the admin's content store, not hard-coded pages. Fixed pages (home, services, industries, about) stay as code. |
| **154.6** Work showcase | Reads case studies from the content store. |
| **157.1 / 157.2** Metadata, OG images, sitemap, JSON-LD | Must read the content store so a newly published post gets its sitemap entry, OG image and Article schema automatically. |
| **153.3** Security headers / CSP | Admin route: login required, `noindex`, CSP allowances for the editor. |
| **155.3 / 159.1** Copy truth, launch QA | Also cover the admin: publish, edit, unpublish, image upload, and that no sample content ships. |
| **CLAUDE.md** project line | Updated: enquiries go through one hand-off point; no CRM built. |

### Added — new ticket COMDIGIT-161 "Content admin dashboard" (steps 161.1–161.5)

| Step | Title | Branch | Writes | Depends on |
|------|-------|--------|--------|------------|
| 161.1 | Decide admin approach, content types, editors, and interim lead destination | `docs/admin-decisions` | `docs/admin/DECISIONS.md` | S.1 |
| 161.2 | Content model + migrate existing content (3 insights, CeylonPrivé case study) | `feat/content-model` | content schemas, content files, loaders, tests | 161.1, 153.1 |
| 161.3 | Admin login + editor at `/admin` (noindex, locked down) | `feat/content-admin` | admin route/config, tests | 161.2, 153.3 |
| 161.4 | Publish flow: drafts/preview, rebuild on publish, image rules that keep the speed budget | `feat/content-publish` | publish config, image limits, tests | 161.3, 153.4 |
| 161.5 | Plain-language editor guide for the team | `docs/admin-guide` | `docs/admin/guide.md` | 161.4 |

**Order:** 161.2 must land **before** the page builds for Insights (154.4) and Work (154.6), so those pages are built on the content store from the start.

### Open questions for the owner (161.1)

1. **Which content types** go in the admin? Confirmed: blog/insights, our work, testimonials. Also FAQs? Team members? Industry pages?
2. **Who edits**, and how do they log in? (Number of people; whether they're comfortable with a GitHub account.)
3. **Admin approach.** Recommended: a Git-based editor (e.g. Keystatic or Decap). Content is saved as files in the repo, pages stay static and fast, and there's no database. Alternatives: a self-built admin with a database, or a hosted CMS (third-party service, may cost money). Any choice adds a dependency → needs approval.
4. **Where do enquiries go until a CRM exists?** (e.g. email notification, a spreadsheet, a webhook.) Third-party services need approval.
5. **Testimonials rule:** only real, permitted quotes (CLAUDE.md hard rule). Should the admin require a "permission confirmed" tick before a testimonial can be published?

### Still to do

- [x] Jira updated 2026-12-15: COMDIGIT-160 marked [DROPPED] and its 9 step comments marked (removed); COMDIGIT-161 created with steps 161.1–161.5; rewrote 158.1, 158.3, 158.4, 158.5, 158.7, 154.2, 154.4, 154.6, 157.1, 157.2; notes added on 153, 155, 159 and 119. COMDIGIT-160 status was left unchanged.
- [ ] Owner answers the 161.1 questions.
