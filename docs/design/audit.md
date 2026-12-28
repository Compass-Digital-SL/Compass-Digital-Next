# Design audit — what's left (155.2)

Cross-site design audit run on branch `polish/design-audit`, 2026-12-28.
Tools: `impeccable detect` (source + running pages), impeccable critique/audit,
web-design-guidelines (home, a service page, contact, and `src/components/`).
Full run notes and screenshots: `docs/design/155.2-design-audit.md` and
`.impeccable/review/155.2/`.

DESIGN.md is the source of truth; where a tool disagreed with it, DESIGN.md won
(see "Deliberate / won't-fix" below).

## Fixed in this pass (branch polish/design-audit)

- **Doubled site chrome on 404.** `notFound()` inside the `(site)` group rendered
  the header, footer and `<main>` twice (the group layout + the root
  `not-found.tsx` both drew chrome). Added a chrome-free
  `src/app/(site)/not-found.tsx`; the root 404 keeps its own chrome for globally
  unmatched URLs.
- **404 heading/lead overlap.** Both 404s now wrap the eyebrow/h1/lead/button in a
  flex column with a token gap, so the hero h1 no longer collides with the lead.
- **Uneven first service card** (home) — `.grid .onTileCard { height: 100% }` so
  every card in a row matches height.
- **No scroll offset for the sticky header** — `scroll-padding-top: var(--nav-h)`
  on `html`, so an in-page anchor target isn't hidden behind the 68px header
  (WCAG 2.4.11).
- **Reduced-motion still staggered** the mobile menu links — the global
  reduced-motion reset zeroed duration but not `animation-delay`; added
  `animation-delay: 0ms !important` so staggered reveals snap in.
- **Mobile menu scroll chaining** — `overscroll-behavior: contain` on the panel.
- **No `themeColor`** — added a black viewport `themeColor` matching the always-black
  sticky header.
- **Gutter ignored safe-area insets** (DESIGN.md ## Spacing) — Container padding now
  `max(var(--gutter), env(safe-area-inset-*))` (a no-op until a page opts into
  `viewport-fit=cover`).
- **Consistency:** contact section-head bottom margin `--s6` → `--s7` (every other
  page uses `--s7`); the red close-CTA dot now appears on every close CTA (home,
  services index and all six service pages were missing it — heroes correctly
  never carry it); get-a-quote step numerals now use `tabular-nums` like the
  process page.

## Deliberate / won't-fix (DESIGN.md wins)

- **Large inner-page h1** (`oversized-h1`, URL scans only). DESIGN.md ## Typography
  specifies the hero/`--fs-hero` scale for inner-page h1s, as in the approved
  preview. Not in the CI `detect src/` scan. To suppress it if URL scans are ever
  added to CI: `npx impeccable ignores add-rule oversized-h1 --reason "DESIGN.md
  type scale"` (the `--reason` flag on `add-rule` is unverified).
- **Overshoot easing** (`bounce-easing`, advisory). DESIGN.md ## Motion specifies a
  deliberate overshoot; recorded in `.impeccable/config.json` ignoreValues.
- **Sentence case & first-person "we"** — web-design-guidelines suggested Title Case
  and avoiding first person; DESIGN.md ## Voice and the approved copy use sentence
  case and "we".
- **Plain `<img>` in `WorkCard`** — a documented first-load-JS budget deviation; kept.

## Deferred — needs Harsha / out of this pass's scope

- **Legal pages 404.** The footer and the contact form link to `/privacy/`,
  `/terms/`, `/cookie-policy/` — all 404. Copy comes from Harsha (content rule);
  tracked in NOW.md and `docs/design/unslop/copy-questions.md`. Blocks launch.
- **Breadcrumbs & service local-nav.** DESIGN.md ## Components / ## Navigation
  describe breadcrumbs on inner pages and a slim service local-nav; neither is
  built. Scope decision for Harsha (DESIGN.md ## Open item 3 touches the service
  nav).
- **Whole-card-clickable tiles.** Industry tiles use underlined titles; home card
  grids use a separate chevron link. Unifying them (a stretched link) also removes
  a duplicated visible label — a copy change deferred in
  `docs/design/unslop/copy-questions.md` pending one OK.
- **Insights list has no close CTA** (copy-questions item 34).

## Not run / degraded

- impeccable **critique** ran degraded in a single delegated context: inline review
  from screenshots, no heuristic scores or overlay. Audit score below is judgement.
- Screenshots used installed Chrome (the bundled Playwright headless shell wasn't
  installed; nothing was installed per the no-new-dependency rule), so lazy images
  are blank in full-page shots. Dark theme and Lighthouse were not run here
  (Lighthouse runs in CI and in 156.x).
- Two draft pages (`/insights/website-cost-sri-lanka`, `/work/ceylonprive-travels`)
  are 404 and weren't scanned — they're `draft:true`.

## Audit score (judgement, not heuristic)

a11y 3 · performance 4 · theming 4 · responsive 3 · integrity 3 = **17/20**.
