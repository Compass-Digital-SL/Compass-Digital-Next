# Build log

- 2026-12-14 — S.1a tools installed (Impeccable, unslop, web-design-guidelines, playwright-cli, graphify; taste-skill removed for security). G.1 gap review applied to Jira (S.1 split into S.1a/S.1b; new steps 158.5, 158.7, 160.7; 160.4 split a/b/c). S.1b wrote the token-lean project setup on chore/project-setup.
- 2026-12-14 — 44.1 baseline SEO audit of live compassdigital.space; 5 reports + drift baseline in docs/seo/baseline/, SUMMARY.md + docs/seo/README.md on docs/seo-baseline.
- 2026-12-14 44.2 URL inventory & redirect map (53 URLs, 9 redirects) on docs/seo-url-map.
- 2026-12-14 44.2 URL-map decisions resolved (keep slugs, 6 redirects, 2x410, get-a-quote indexable).

- 2026-12-14 44.3: Target keywords & page plan (keywords.md, plan-raw.md); nav/footer; English-only; Sri Lanka-first (market decision still open).

- 2026-12-14 152.1 Brand idea: True north chosen; brand-story.md + logos in public/brand/.

- 2026-12-14 152.2 Font shortlist: 9 candidates licence-checked + self-hosted woff2, design-preview/fonts.html specimen, docs/design/fonts.md (recommend Onest). Awaiting Harsha font choice.
- 2026-12-14 152.3 Clickable design preview: PRODUCT.md (impeccable init), surface brief, docs/design/references.md (Apple/Vercel/Notion structure only), 5 static screens in design-preview/ (home, website-design service, our work, free first call, contact), CSS needle-settle moment (JS spring, reduced-motion safe), photo-list.md. Picker kept below hero, main action "Talk to us", contacts confirmed by Harsha.

2026-12-15 152.4 Review round 2: quieter cursor-following compass sunk into the hero strip, curved carousels with labelled sample quotes (auto-turn, pause/play ring), breadcrumbs, compass sounds with toggle, bigger header/logo, hover touches, laptop lids and paged public test sites on Our work, new Services/Industries/About/Insights/FAQ pages, picker rework, no fake buttons; audits (degraded) and 40 screenshots in docs/design/review-round-2.md; footer tap targets, chip hover jump and services heading order fixed. Plan change (CRM dropped, COMDIGIT-161) committed with it.

- 2026-12-15 152.5: DESIGN.md written from approved preview; PRODUCT.md updated for CRM-dropped plan change. PR #9.

- 2026-12-15 — 153.1 Scaffolded the Next.js 16 app (App Router, TS strict, Tailwind v4, Vitest, Playwright+axe, Prettier). PR #10.

- 2026-12-15 — 153.2: GitHub Actions CI (lint, typecheck, unit, e2e, Lighthouse budgets, prod audit, non-blocking Impeccable) + Dependabot + docs/perf/README.md. PR #11.

- 2026-12-15 153.3: security headers + static CSP in next.config, server-only env validation (zod), /admin private (noindex/no-store), docs/security.md, header+env tests. PR #20, CI green.

- 2026-12-15 152.6: DESIGN.md tokens → src/styles/tokens.css + Tailwind @theme; General Sans self-hosted (next/font/local); /styleguide route (noindex); token-coverage unit test + e2e axe/console/screenshot; Impeccable 15/20, P1 fixed.
2026-12-15 — 152.7 base UI components (src/components/ui + barrel, /styleguide, tests). PR #23, CI green. Next: 154.1.
2026-12-16 — 154.2 copy deck: wrote docs/content/pages/*.md for all 21 fixed pages; Harsha reviewed; PR #25, CI green.
2026-12-16 — 154.3 site shell (header, nav, footer, 404, error) built on branch feat/site-shell; PR #26. Server Components except the mobile menu; all routes static; unit + e2e (axe/keyboard/404) green; web-design-guidelines audit applied.

- 2026-12-16 — 154.4 Home page `/` built (static, from approved copy); PR #27.
2026-12-17 — 154.4 Services overview page (/services/) built: static Server Component from services.md, six-service grid + CTAs. Auditor fixes (H1 width, card-title alignment), /services added to lighthouserc. PR #28 (stacked on #27), CI green after one shell-flake rerun.
2026-12-17 154.4 — Built /services/website-design-and-development/ (first service page). Static Server Component from approved copy; two-column benefit list + merged How-we-work/Who-it's-for section after auditor pass. 45 unit + 17 e2e + build + Lighthouse green. PR #29 (stacked on #28 → #27).
- 2026-12-17 — 154.4: built the SEO service page (/services/seo/) from approved copy; PR #30, CI green (Lighthouse + e2e + axe).
2026-12-17 — 154.4: built /services/pos-systems/ service page (static Server Component from approved copy), unit+e2e+build+Lighthouse green, auditor clean. PR #31.
2026-12-17 — 154.4: built /services/mobile-app-development/ service page (static Server Component from approved copy, mirrors POS/SEO pages). Auditor clean. PR #32, CI green (Lighthouse + e2e).
- 2026-12-17 154.4: Built /services/ecommerce-websites/ (fifth service page, static Server Component from approved copy; auditor + /impeccable polish/harden clean; unit+e2e+build pass). PR to main.
2026-12-17 — 154.4: built /services/custom-software/ (sixth service page) from approved copy; static RSC mirroring siblings; fixed leaked → arrow link; unit 65 + e2e 27 + build pass. PR to main.

- 2026-12-17 — 154.4: built /get-a-quote/ (free first call) page, UI-only form; PR #35, CI green.
2026-12-17 — 154.4 About page built (/about/): static Server Component from approved copy; hero, 4 beliefs, how-we-work, Let's-talk close. No team section yet. Audits clean. PR #36, all CI green incl. Lighthouse mobile budgets.
2026-12-17 — 154.4: built the remaining unblocked pages (Contact, Industries hub + 5 industry pages, FAQ, Process) on feat/page-industries-contact-faq-process; static Server Components, 30 unit + 18 e2e tests, auditor fixes applied.
2026-12-17 — 154.5 done: hero compass immersive moment built in the home hero (Client Component, damped-spring needle follows pointer, reduced-motion safe, CLS 0, /first-load 142 KB gz). PR #38. Next: 154.6 (Work showcase, needs 161.2).
2026-12-17 — 154.5 rework: hero compass re-architected to zero first-load JS (server-rendered SVG + static /hero-compass.js loaded on first interaction) after CI Lighthouse script budget failed on / (148.9 KB baseline, ~1 KB headroom). / back to baseline 152518 B, perf 1.0, CLS 0.

- 2026-12-18 — 161.1: recorded content-admin decisions in docs/admin/DECISIONS.md (Keystatic Git-based admin; insights/work/testimonials; GitHub login, Anjula admin; email+Sheet lead destination). PR #39.

- 2026-12-18 — 161.2: Content model (Keystatic + zod loaders in src/lib/content) and migrated the 3 insights + CeylonPrivé case study (slugs kept, bodies TODO, all draft). PR #40.
- 2026-12-18 — 161.3: Content editor at /keystatic (Keystatic GitHub mode in prod, local mode for dev/e2e). GitHub-collaborator login, no public sign-up; editor noindex + robots disallow + scoped CSP; public routes moved into a (site) group so no admin JS ships on public pages. Fixed migrated {% comment %} TODO blocks so entries open in the editor. Added signed-out protection e2e + editor create/edit e2e (new admin playwright config + CI job).
2026-12-18 — 161.5: editor guide (docs/admin/guide.md) for non-technical team members — sign in, add/edit/unpublish all 3 content types, images+alt, drafts/preview/go-live, rules box + troubleshooting, 6 real-editor screenshots. Branch docs/admin-guide. COMDIGIT-161 complete.
2026-12-18 — 154.4 Home: finished the audit/finishing pass on `/` (auditor screenshots 390/768/1024/1440 + unslop/web-design-guidelines/impeccable equivalents); applied sr-only service-link labels + 3-col "Why" grid; report at docs/reports/2026-12-18-154.4-home-audit.md. All checks green. PR feat/page-home → main.
2026-12-18 154.5: Rebuilt the home hero to DESIGN.md ## Motion — dark stage, compass top-two-thirds behind a hero-foot trio strip; stage-token compass, needle-snap + hint + mobile-legibility fixes. Branch feat/signature-moment.
2026-12-18 — 154.6: built the /work showcase (designed grid from the 161.2 content loaders; new WorkCard with Demo site / Client project labels + safe external links; CLS-safe next/image; unit + e2e tests; auditor pass applied). PR to main; CI pending.

- 2026-12-19 — COMDIGIT-154 (154.7 Part A): recorded 58 demo/product sites + CeylonPrivé in facts.md across 8 trade groups (labels: Demo site, acyncravers=Our product); corrected Ratna House URL, dropped the CD sample-index page; screenshot plan in assets.md. Docs-only; checks green. Branch docs/work-sites.
2026-12-19 154.7 Part B: 58 demo/product sites published on /work (grouped by trade group, jump list, featured-first, 'Our product' label); hero WebP <=80KB in public/images/work; .gitignore anchored to repo root; PR #49.
2026-12-19 — 158.1 Contact form + lead hand-off (COMDIGIT-158). PR #50 (feat/contact-form). Shared ContactForm on /contact/ + /get-a-quote/ → one server action (honeypot/time/rate-limit/dedupe + zod) → src/lib/leads LeadDestination (email via Resend + Google Sheet via Apps Script, both fetch, no new dep; log fallback). PE via useActionState. docs/leads/HANDOFF.md. Local checks all green; CI blocked by GitHub Actions billing (0-step failures), not code.
- 2026-12-21 — 158.2 WhatsApp, call and free-call buttons: ContactActions + shared contact links + tracking hooks; PR #51, CI green.
- 2026-12-23 — 158.3 Analytics, Search Console, privacy input: Vercel Web Analytics + Speed Insights (cookieless; no GA4/banner, 158.7 skipped), public pages only + Vercel-only gate (NEXT_PUBLIC_VERCEL_ENV), custom events via one [data-track] listener + contact_form_submit; no CSP change; docs/launch/search-console.md; docs/content/pages/privacy.md left as a brief (content.md forbids Claude legal copy). PR #59 (feat/analytics), stacks on #51.
2026-12-23 — Added Spotto (social-commerce demo, https://compass-social-commerce.vercel.app) as the 59th /work demo site under Shops & retail; new mdoc + 72 KB hero, facts.md row, count 58->59 in unit + e2e. PR #61.
2026-12-24 — 158.4 End-to-end enquiry test landed on main: e2e/enquiry-journey.spec.ts (service page -> free-call -> quote form -> submit, verified lead at mocked destination with right page+service; 390px mobile; failure-path fallback). Test-only capture destination + gated read-back route via the LEADS_E2E hook; per-test x-forwarded-for for rate-limit isolation. docs/launch/enquiry-test.md manual preview test. Originally PR #60 (merged only into feat/analytics, not main); re-landed on main via PR #62 (feat/enquiry-journey).
2026-12-24 — 158.5 Email deliverability for lead notifications. Added docs/launch/email-dns.md (SPF/DKIM/DMARC records, Resend domain-verification steps, Vercel-preview delivery-test checklist) for enquiry-notification emails via Resend. Docs only. Actions 1 (verify domain) + 3 (live test) stay with Harsha (need Resend account + Vercel deploy/153.4). PR #66.
- 2026-12-24 — 153.4: connected repo to Vercel (project compass-digital-next, team infocompassdigital-1623, Node 22, prod branch main); first prod build READY; PR #67; preview deploys confirmed on PRs. Done out of order to unblock 158.6.
- 2026-12-24 — 157.1 Metadata helper, OG image route (/og), favicons/app icons, article OG for content entries; twitter:image:alt fixed from /seo page audit; trailing-slash canonical issue flagged for 157.3. PR #68. (158.6 deferred to ~159.x.)
- 2026-12-25 — 157.2 Sitemap, robots.txt and JSON-LD; review fix: sitemap leaves out the 59 demo work entries that have no /work/<slug> page. PR #70.
- 2026-12-25 — 157.3 Redirects: one-hop 301s from old WordPress URLs, trailing-slash policy, 410 for dead WordPress URLs (login URLs: Harsha), real 404 for unknown content slugs. PR #71.
- 2026-12-26 — 157.3a Insights and Our work lists (and article/case-study text) in the static HTML without JavaScript; drafts still preview-only. PR #72.
- 2026-12-26 — 156.1: confirmed speed budget (as-is) and ran mobile Lighthouse on all 21 routes; docs/perf/budget.md + docs/perf/report.md (measurement only, no code changes). A11y/BP/SEO=1.00, CLS=0, LCP<=1.2s, script 156KB everywhere; Perf/TBT likely host-inflated. PR #74. 157.4 deferred (Vercel preview); continuing local work.
- 2026-12-27 — 157.4 Pre-launch SEO check on a local build: no new critical or high findings; 7 old pages still 404; Insights heading and 404 title fixed; launch-day drift snapshot saved. PR #75.
- 2026-12-28 — 156.2: investigated the biggest speed problems; closed as already-within-budget (no code change). Site already meets the budget; residual legacy/unused JS is Next's own polyfill chunk; modern browserslist tried and reverted (no effect). docs/perf/fixes.md + browserslist-check report. PR stacks on #74.
- 2026-12-28 — 156.3 Field speed monitoring: docs/perf/monitoring.md (Vercel Speed Insights already on from 158.3 + Search Console CWV; p75 thresholds; per-metric fixes; monthly re-check; how the Lighthouse CI gate blocks a budget-breaking PR and how to read its output). Docs only. PR docs/perf-monitoring.
- 2026-12-28 — 155.1 Unslop (remove the AI look): heavy-audit pass over every page of the site on one branch (polish/unslop, one commit per page). Visual/CSS/layout/type fixes only — invisible tile-surface cards, faux-bold 600 -> loaded 500, hairline list rules, readable prose measure, card hover/focus/reduced-motion, curly apostrophes, shared ContactForm/Checkbox a11y, formatted insight/work dates, Markdoc list markers + strong 500, styleguide <main> -> <div>. No approved copy changed, no facts invented. 37 copy/fact/image decisions collected in docs/design/unslop/copy-questions.md for Harsha. PR COMDIGIT-155.
- 2026-12-28 — 155.2 Design detector, critique and audit: cross-site pass (impeccable detect on source + running pages, impeccable critique/audit, web-design-guidelines on key pages + components) reconciled against DESIGN.md. Fixed doubled site chrome on notFound() inside (site) (chrome-free (site)/not-found.tsx) + 404 h1/lead overlap; a11y/mobile (scroll-padding-top, reduced-motion animation-delay, overscroll-behavior, themeColor, safe-area gutter); consistency (service-card height, contact head margin, red close-CTA dot sitewide, tabular-nums). Made the Impeccable design check in CI blocking and started tracking .impeccable/config.json. docs/design/audit.md + docs/design/155.2-design-audit.md. Local unit tests could not run (vitest workers failed to fork under heavy machine load from other dev servers); lint/typecheck/build green; CI is the gate. No copy changed, no facts invented. PR COMDIGIT-155 (polish/design-audit).
