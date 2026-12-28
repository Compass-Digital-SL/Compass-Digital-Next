# Deploy & publish

How a content change gets from the editor to the live site, how long it takes,
and what to do when a publish fails. (COMDIGIT-161.4. The editor itself is
COMDIGIT-161.3; content model, COMDIGIT-161.2.)

## Where the site is hosted (COMDIGIT-153.4)

- **Vercel account / team:** _infocompassdigital-1623's projects_ (Hobby plan).
- **Project:** `compass-digital-next`, linked to the GitHub repo
  `Compass-Digital-SL/Compass-Digital-Next`.
- **Framework:** Next.js. **Node:** 22. **Production branch:** `main`.
- No `vercel.json` is used — `next.config` already covers headers and redirects,
  so none is needed. Old-URL redirects come later in COMDIGIT-157.3.

### How deployments work

- Every push to a branch, and every pull request, gets its own **preview
  deployment**. Its URL shows up on the PR as a Vercel check — open it to see
  that exact change running before it reaches `main`.
- A push or merge to **`main`** triggers a **production** deployment. Until DNS
  moves in COMDIGIT-159, production serves on the Vercel URL
  (`compass-digital-next-infocompassdigital-1623.vercel.app`).

### Preview deployments are protected — how to share one

Deployment protection (**Vercel Authentication / SSO**) is **on** for this
project. A preview URL therefore opens only for someone **logged in to Vercel
with at least Viewer access on the team** — a raw link will not open for an
outsider. To let a partner see a preview:

1. **Invite them to the Vercel team** as a Viewer (simplest for ongoing
   review), **or**
2. On the deployment's page in Vercel, use **Share** to create a temporary
   **shareable link** that bypasses protection for that one deployment, **or**
3. Later, automation gets a **protection-bypass** token (set up in
   COMDIGIT-153.5) so CI can smoke-test previews.

Do **not** turn protection off globally to share a link.

### Where environment variables live

All secrets and config live in **Vercel → Project Settings → Environment
Variables**, split across **Preview** and **Production** — **never** in the
repo. `.env.example` lists the variable **names only** (no values). This is
where the lead-destination, email and Keystatic secrets go at launch.

## Continuous deployment: gate, smoke tests, rollback (COMDIGIT-153.5)

### What gates production

Production only ever builds from `main`, so the real gate is **what is allowed
to reach `main`**:

- **Branch protection on `main` (COMDIGIT-153.2a)** requires the CI checks (lint
  / typecheck / unit, Playwright e2e, content-editor e2e, Lighthouse CI,
  dependency audit) to pass on a PR before it can merge. Nothing merges red, so
  nothing broken is deployed to production. This is the primary gate — keep it
  on.
- If a push to `main` ever fails to **build** on Vercel, the production site does
  **not** change: Vercel keeps serving the last good deployment. So a bad build
  is safe; it just means the change is not live until fixed.
- _Optional belt-and-braces:_ Vercel can also be told to hold a production
  deployment until external checks pass. This is an owner-only Vercel setting and
  is **not** required given branch protection; turn it on only if you want it.
  The repo's agent must **ask before** changing any Vercel setting.

We did **not** move production deploys into GitHub Actions (deploying with the
Vercel CLI), because Vercel's own Git integration already deploys `main` and
doing both would double-deploy and need a `VERCEL_TOKEN` in CI. The Git
integration plus branch protection is simpler and safer.

### Smoke tests on every deployment

`.github/workflows/smoke.yml` runs a short Playwright suite (`e2e-smoke/`,
`pnpm test:e2e:smoke`) against each deployment **after Vercel reports it ready**
— both preview (on a PR) and production (on push to `main`). It checks the home
page loads with no console errors, the primary nav and "Talk to us" action are
present, the enquiry page loads, and the key security headers are set. A failure
shows up as a failed check on the PR (preview) or on the commit (production).

Because deployment protection (SSO) is on, the smoke job needs a
**protection-bypass secret** to reach protected urls. **Owner, one-time:**

1. Vercel → Project `compass-digital-next` → **Settings → Deployment Protection
   → Protection Bypass for Automation** → generate a secret.
2. GitHub → repo **Settings → Secrets and variables → Actions → New repository
   secret**: name `VERCEL_AUTOMATION_BYPASS_SECRET`, value from step 1.

Until that secret exists the smoke job fails on protected urls (by design) — it
is telling you it could not get in. The suite also runs locally against a build:
`pnpm build && pnpm start`, then `SMOKE_BASE_URL=http://localhost:3000 pnpm test:e2e:smoke`.

### Releases

`.github/workflows/release.yml` tags every push to `main` as
`v<YYYY.MM.DD>-<n>` and publishes a GitHub release whose notes are generated from
the merged PR titles since the previous tag. `CHANGELOG.md` points at the
Releases page, which is the full history.

### How to roll back

If a production release is bad:

1. **Fastest — Vercel instant rollback.** Vercel → Project → **Deployments** →
   find the previous good production deployment → **⋯ → Promote to Production**
   (a.k.a. Instant Rollback). Production serves the old build again in seconds;
   no rebuild. The previous deployment is marked a rollback candidate in Vercel.
2. **Then fix the code** so `main` is healthy again: open a PR that reverts the
   bad change (`git revert <merge-commit>`), let CI pass, and merge. The next
   production build from `main` is then the corrected one.
3. **Confirm it worked:** the production smoke check on the new deployment should
   be green, and the site should show the expected content.

**Who can roll back:** anyone with at least Member access on the Vercel team.
Never roll back by editing files on the server or by changing Vercel settings to
work around a bad build.

### Environments and their variables

Vercel has three environments; variable **names** live in `.env.example` (never
values), and the same names must appear there and in Vercel:

- **Development** (local `pnpm dev`): Keystatic runs in local mode and needs no
  secrets. The draft-preview and lead-destination vars are optional.
- **Preview** (PR deployments) and **Production**: set in Vercel → Project
  Settings → Environment Variables, scoped per environment. The names in use:
  `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`,
  `KEYSTATIC_SECRET`, `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`,
  `KEYSTATIC_PREVIEW_SECRET`, `RESEND_API_KEY`, `LEAD_EMAIL_FROM`,
  `LEAD_EMAIL_TO`, `SHEETS_WEBHOOK_URL`, `SHEETS_WEBHOOK_SECRET`. The CI-only
  automation secret `VERCEL_AUTOMATION_BYPASS_SECRET` lives in **GitHub Actions
  secrets**, not in Vercel.

## How publishing works

The content admin is **Keystatic in GitHub mode** (docs/admin/DECISIONS.md).
There is no database. Content lives as files in this repo under `src/content/`:

- insights — `src/content/insights/*.mdoc`
- work (case studies / sample sites) — `src/content/work/*.mdoc`
- testimonials — `src/content/testimonials/*.yaml`

When an editor saves in the editor at `/keystatic`, Keystatic makes a **commit**
to the repository. A commit to `main` triggers a **Vercel production build**,
which regenerates the static pages and deploys them. So: *save → commit →
rebuild → live.*

### Drafts never go live

Every entry has a **Draft** tick. While it is on, the entry is not on the live
site, not in any listing and (once COMDIGIT-157 adds them) not in the sitemap or
feeds. The loaders in `src/lib/content/` drop drafts in the production build.
Clearing the Draft tick and saving is what *publishes* an entry; ticking it
again and saving *unpublishes* it (the page then returns 404 on the live site).

### Previewing a draft before publishing

An editor can see a draft at its real URL without publishing it, using **Next.js
Draft Mode** via the preview route:

```
/api/preview?secret=<KEYSTATIC_PREVIEW_SECRET>&path=/insights/<slug>
```

This sets a signed cookie and shows drafts **only in that browser** — every
other visitor and every search crawler still gets the published-only pages. A
red "Preview mode" banner appears while it is on; **Exit preview** (or
`/api/preview?disable=1`) turns it off. The secret is `KEYSTATIC_PREVIEW_SECRET`
(see `.env.example`); if it is not set in the environment, the preview route is
disabled and returns 404.

## How long a change takes to go live

A change is live once Vercel finishes the production build it triggers —
typically **a few minutes** from saving. The exact time is the project's build
time on Vercel; confirm the real figure from the first production deploys and
update this line. There is no extra caching step to wait for: the new build
replaces the old one atomically when it finishes.

### Why a full rebuild (and not partial revalidation)

Public pages are **statically generated** (the performance budget depends on
it). Next.js only re-renders the pages whose data changed, but on Vercel a push
to `main` rebuilds and redeploys the project as a unit — there is no separate
"revalidate just this page" step to run. On-demand revalidation (ISR) was **not**
added: it would make pages dynamic and is unnecessary while builds are quick. If
build time ever becomes a problem as content grows, revisit ISR or Vercel's
incremental builds then — do not add it pre-emptively.

## If a publish fails

1. **Check the Vercel deployment.** Open the project's Deployments tab. A red
   (failed) build means the change did **not** go live; the previous version is
   still serving. Open the build log to see why.
2. **Common cause — invalid content.** The build re-validates every entry and
   fails loudly rather than shipping something broken. Typical messages:
   - *"hero images must be at most 500 KB"* or *"must be JPG, PNG or WebP"* —
     the image breaks the limits (COMDIGIT-161.4). Compress/convert it and
     re-upload in the editor.
   - *"a published entry must have a hero image with alt text"* — a published
     entry is missing its image or alt text. Add them, or set it back to Draft.
   - *"a testimonial cannot be published until permission is confirmed"* — tick
     **Permission confirmed** (only with the client's agreement) or keep it a
     draft.
   Fix the entry in the editor and save again; that is a new commit and a new
   build.
3. **Commit didn't appear.** If saving in `/keystatic` produced no commit on
   `main`, the editor's GitHub sign-in or the GitHub App may not be authorised
   (see the Keystatic env vars in docs/admin/DECISIONS.md / the PR for 161.3).
4. **Still stuck.** Ask whoever set up Vercel/GitHub (Anjula). Do not change
   Vercel settings to work around a failed build.

## Owner setup (do not let the agent change these)

Production publishing is fully live only once these one-time, owner-only steps
are done (steps are in the 161.3 PR / docs/admin/DECISIONS.md):

- The Keystatic **GitHub App** is created and its four env vars are set in
  Vercel (`KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`,
  `KEYSTATIC_SECRET`, `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`).
- `KEYSTATIC_PREVIEW_SECRET` is set in Vercel (any long random value;
  `openssl rand -hex 32`) so editors can preview drafts.
- Vercel is connected to the GitHub repo with production deploys on push to
  `main` (COMDIGIT-153.4). This repo's agent must **ask before** changing any
  Vercel, DNS or domain setting.
