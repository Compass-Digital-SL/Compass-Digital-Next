# /seo schema: local build, 2026-12-25

Method: claude-seo:seo-schema rules applied to the JSON-LD extracted from http://localhost:3000 (slash-less URLs). Not run against Google Rich Results Test or validator.schema.org (local build).

## Result: 0 errors, 0 warnings, 3 info

| Page | Types found | Parses | Status |
|---|---|---|---|
| / | Organization, WebSite | yes | pass |
| /services/seo | Organization, WebSite, BreadcrumbList, Service | yes | pass |
| /faq | Organization, WebSite, BreadcrumbList, FAQPage (10 questions) | yes | pass |
| /about | Organization, WebSite, BreadcrumbList | yes | pass |
| /work | Organization, WebSite, BreadcrumbList | yes | pass |

All expected types are present. `@context` and `@type` are present on every block. `publisher` and `provider` `@id` references resolve to `#organization` on the same page. URLs are absolute. Breadcrumb positions are sequential. The logo (/apple-icon.png) returns 200, 180x180 PNG (minimum is 112x112).

## Info (no fix required)

1. JSON-LD `url` / `item` values and canonicals use the trailing-slash form, which the site answers with a 308. Fix together with 157.3 and re-check after it (`src/lib/seo/jsonld.ts`, `src/lib/seo/breadcrumbs.ts`).
2. FAQPage no longer produces a Google rich result (retired May 2026, per the skill's reference). Keep it, no action.
3. Two FAQ answers use straight apostrophes in JSON-LD and curly ones on the page (`src/app/(site)/faq/page.tsx:62` and `:73`). The wording is identical. Optional: use U+2019 in the two `text` strings.
