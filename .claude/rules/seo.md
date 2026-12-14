---
paths:
  - docs/seo/**
  - src/app/sitemap.ts
  - src/app/robots.ts
  - src/lib/seo/**
  - src/app/**/page.tsx
---

Every page has a title, description, canonical and exactly one H1. URLs come from `docs/seo/url-map.csv` (grep the row you need). Never drop an old URL without a 301 redirect.
