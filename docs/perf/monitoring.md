# Watching real-user speed after launch (156.3)

The speed budget is set and enforced in the lab (Lighthouse CI on every pull
request). This doc is about the **field** side: the speed real visitors actually
get once the site is live, and what to do when it slips.

The budget itself lives in [`docs/perf/budget.md`](./budget.md). This doc does
not restate the numbers; it says where to read them against real traffic.

## What is already on

- **Vercel Speed Insights** is installed (`@vercel/speed-insights`) and rendered
  site-wide from `src/components/analytics/VercelScripts.tsx` (added in 158.3).
  It collects real-user Core Web Vitals (LCP, CLS, INP, and more) from visitors'
  browsers. No extra setup is needed; data appears once the production
  deployment has live traffic.

## Where to see real-user speed

1. **Vercel dashboard → the `compass-digital-next` project → Speed Insights.**
   This is the main view. It shows field LCP, CLS and INP for the production
   site, broken down by page (route), by device (mobile vs desktop) and over
   time. Switch the device filter to **mobile** — that is the budget we hold to.
   Vercel scores each metric against Google's own thresholds and shows the
   "Real Experience Score".

2. **Google Search Console → Experience → Core Web Vitals.**
   This is Google's own field data (from the Chrome User Experience Report,
   CrUX). It is what actually feeds search ranking, so it is the source of truth
   for "is Google happy". It groups URLs into *Good / Needs improvement / Poor*
   for mobile and desktop. It lags a few weeks behind (28-day rolling window) and
   only reports pages with enough traffic, so Vercel Speed Insights is the
   faster, more granular early-warning signal and Search Console is the
   authoritative confirmation.

## What "good" means in the field

Field metrics are reported at the **75th percentile** (p75): the experience of
the slowest 25% of visits. A page is within budget when its p75 is:

| Metric | Good (p75) | Matches budget |
| --- | --- | --- |
| Largest Contentful Paint (LCP) | < 2.5 s | yes (`budget.md`) |
| Cumulative Layout Shift (CLS) | < 0.1 | yes |
| Interaction to Next Paint (INP) | < 200 ms | yes |

These are the same thresholds as the lab budget, but measured on real devices
and networks instead of Lighthouse's simulated mobile. Field numbers are
usually a little worse than the lab because real phones and connections vary, so
treat a comfortable lab pass as the target, not the finish line.

## What to do if a page drops below budget

1. **Confirm it is real.** Check the page in **Vercel Speed Insights** (mobile,
   p75) over the last 7–28 days. A single bad day or a tiny sample is noise;
   look for a sustained trend across enough visits.
2. **Find which metric and which page.** Speed Insights attributes the problem
   per route and per metric. Note whether it is LCP, CLS or INP — the fix
   differs:
   - **LCP too high** → the main image or hero is loading slowly. Check it uses
     `next/image` with `priority` only on the LCP image, correct `sizes`, and a
     modern format. See the rules in `.claude/rules/perf.md` and the patterns in
     `docs/perf/report.md`.
   - **CLS too high** → something is shifting as the page loads. Usually an image
     or embed without reserved space, or a late-loading font. Give media explicit
     width/height; keep `font-display: swap`/`optional`.
   - **INP too high** → a slow response to taps/clicks, almost always heavy
     JavaScript. Keep pages as Server Components; move heavy client code (e.g.
     GSAP) behind a dynamic import in the one component that needs it.
3. **Reproduce in the lab.** Run the Lighthouse CI budget locally so you can
   iterate fast (see below). Fix on a branch, open a PR, and let CI prove the
   budget is green again before merging.
4. **Watch it recover in the field.** After the fix ships, field data takes a
   few days (Vercel) to a few weeks (Search Console's 28-day window) to catch
   up. Don't expect the dashboards to flip the moment the deploy is live.

## Re-check monthly

Real-user speed is not "set and forget". New content, new images, a new embed or
a dependency bump can quietly push a page over budget without the lab test ever
seeing it (the lab only tests the routes listed in `lighthouserc.json`). **Once a
month**, open Vercel Speed Insights (mobile, p75) and Search Console Core Web
Vitals and confirm every page group is still *Good*. Treat any page that slips to
*Needs improvement* or *Poor* as a bug to fix on a branch.

## How the lab gate blocks a bad PR

The field tools above catch regressions *after* launch. The Lighthouse CI job
catches most of them *before* they merge.

- **Where it runs:** `.github/workflows/ci.yml`, job **"Lighthouse CI (mobile
  budgets)"**. It runs on every `pull_request` (and on pushes to `main`).
- **What it does:** builds the site (`pnpm build`), starts it (`pnpm start`), and
  runs `pnpm exec lhci autorun`, which loads every route listed in
  `lighthouserc.json`, 3 runs each, emulating a mobile device.
- **How it blocks:** every assertion in `lighthouserc.json` is set to
  `"error"`. If any route misses performance/accessibility/best-practices/SEO
  ≥ 0.95, or LCP > 2.5 s, or CLS > 0.1, or TBT > 200 ms, or the first-load script
  size exceeds the gate (157 KB / 160768 bytes — see the `_note` in
  `lighthouserc.json` for why it is 157 and not 150), the `lhci` command exits
  non-zero, the job fails, and the PR's checks are red. With branch protection
  requiring CI on `main` (step 153.2a), a red check stops the merge.

### Reading the Lighthouse CI output

When the job fails, open the **"Run Lighthouse CI"** step log in the failed
GitHub Actions run. `lhci` prints an assertion table per URL, for example:

```
✘  resource-summary:script:size failure for http://localhost:3000/
      expected: <=160768
      found:    171234
```

Read it as: **which audit** failed (`resource-summary:script:size`), **which
page** (`/`), the **limit** (`expected`) and the **actual** value (`found`). That
tells you the metric and the route to fix. `lhci` also uploads the full HTML
reports to temporary public storage and prints a link per run; open that for the
LCP element, the largest scripts and the specific opportunities on that page.

Note: TBT (Total Blocking Time) is the lab's stand-in for field INP — a page that
blocks the main thread in the lab will usually feel slow to tap in the field, so
keeping TBT green is how the PR gate protects INP.
