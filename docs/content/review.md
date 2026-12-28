# Copy sign-off sheet (155.3)

For **Anjula** and **Themiya** to review the new site's copy before launch. Open
each page on the **latest Vercel preview deployment** (the "Visit Preview" link on
the current pull request, or the Vercel dashboard) — the production domain
`compassdigital.space` still serves the old WordPress site until launch.

Tick a page once its copy is read and approved. Where "Open copy questions" lists
item numbers, those are decisions for **Harsha** in
`docs/design/unslop/copy-questions.md` (section "155.3 — claim-truth decisions");
a page isn't fully signed off until those are resolved.

Every claim on the site was checked against `docs/content/facts.md`. No copy was
changed in this step — only checked and logged.

_Prepared 2026-12-28 (155.3). Legend: ✅ clean · ⚠️ has open copy questions._

## Main pages

| Page | Path | Copy | Open copy questions | Anjula | Themiya |
|------|------|------|---------------------|:------:|:-------:|
| Home | `/` | ⚠️ | 41, 46–48 (local-knowledge / results phrasing); clarify tidy-ups | ☐ | ☐ |
| Services (index) | `/services` | ⚠️ | 52 (POS integration); "six" vs "6" | ☐ | ☐ |
| Website design & development | `/services/website-design-and-development` | ⚠️ | 43, 48; H1 length | ☐ | ☐ |
| SEO | `/services/seo` | ⚠️ | 44, 47, 51 ("free SEO review") | ☐ | ☐ |
| POS systems | `/services/pos-systems` | ⚠️ | 49 (power cut), 51 (demo/demo quote), 56 (LKR examples) | ☐ | ☐ |
| Mobile app development | `/services/mobile-app-development` | ⚠️ | 54 ("tested properly"); button-vs-body CTA | ☐ | ☐ |
| E-commerce websites | `/services/ecommerce-websites` | ⚠️ | 45, 52, 53, 59 (invented fraction) | ☐ | ☐ |
| Custom software | `/services/custom-software` | ⚠️ | 54; button-vs-body CTA | ☐ | ☐ |
| Industries (index) | `/industries` | ⚠️ | 41, 46, 48 | ☐ | ☐ |
| Retail shops | `/industries/retail-shops` | ⚠️ | 49 (power cut) | ☐ | ☐ |
| Restaurants & cafés | `/industries/restaurants-and-cafes` | ⚠️ | 49, 50 (kitchen tickets) | ☐ | ☐ |
| Travel & tourism | `/industries/travel-and-tourism` | ⚠️ | 42, 46, 53 | ☐ | ☐ |
| E-commerce brands | `/industries/ecommerce-brands` | ⚠️ | 48 | ☐ | ☐ |
| Corporates & SMEs | `/industries/corporates-and-smes` | ✅ | button-vs-body CTA (nit) | ☐ | ☐ |
| About | `/about` | ⚠️ | 57 ("Meet the team" — no team section) | ☐ | ☐ |
| Contact | `/contact` | ✅ | comma-splice nit; "working day" wording | ☐ | ☐ |
| Get a quote | `/get-a-quote` | ⚠️ | 58 (privacy line in form); repetition | ☐ | ☐ |
| FAQ | `/faq` | ⚠️ | 49, 55 (hosting/email/domains); drop "actually" | ☐ | ☐ |
| Our process | `/process` | ✅ | — | ☐ | ☐ |
| Our work | `/work` | ⚠️ | **38 (H1 "real results"), 39 (CeylonPrivé link)** — highest priority | ☐ | ☐ |
| Insights (hub) | `/insights` | ✅ | — (articles themselves are draft, see below) | ☐ | ☐ |

## Published content entries

| Entry | Status | Note | Anjula | Themiya |
|-------|--------|------|:------:|:-------:|
| 58 demo-site work entries + acyncravers (product) | ✅ | All correctly labelled "Demo site" / "Our product"; none implied as a real client. | ☐ | ☐ |
| CeylonPrivé Travels (real client) | ⚠️ draft | `draft: true`, `TODO (owner)` placeholder, placeholder date; body claims exceed facts.md (item 40). Needs opening copy + hero before publishing. | ☐ | ☐ |
| Insight: choosing-a-pos-system-sri-lanka | ⚠️ draft | `draft: true`, `TODO (owner)`, empty headings — needs real copy (item 60). | ☐ | ☐ |
| Insight: get-found-on-google-sri-lanka | ⚠️ draft | same — item 60. | ☐ | ☐ |
| Insight: website-cost-sri-lanka | ⚠️ draft | same — item 60. | ☐ | ☐ |
| Testimonial: buddhima-pallawala | ⚠️ draft | `draft: true`, `permissionConfirmed: false`. facts.md: no testimonials confirmed. Do NOT publish without confirmed content **and** permission (item 61). | ☐ | ☐ |

## Blocks launch (not copy sign-off, but must be resolved)

- **Legal pages** `/privacy`, `/terms`, `/cookie-policy` still **404**. Harsha
  supplies the legal text (Claude must not write it); the pages aren't built yet.
- Items **38–40** (work page / CeylonPrivé) are the strongest truthfulness risks —
  resolve before launch.

## How this maps to decisions

- Claim-by-claim decisions: `docs/design/unslop/copy-questions.md` → "155.3 —
  claim-truth decisions" (items 38–61) and "155.3 — clarify suggestions".
- Source of truth for every fact: `docs/content/facts.md`.
