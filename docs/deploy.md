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
