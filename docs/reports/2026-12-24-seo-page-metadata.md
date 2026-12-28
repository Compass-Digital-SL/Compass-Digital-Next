# /seo page metadata audit, COMDIGIT-157.1 (local production build)

Scope: title, meta description, canonical, Open Graph, Twitter, icons on /, /services/seo, /insights.
Method: claude-seo:seo-page skill. page_checks.py blocks localhost, so it was run with --file on saved HTML; heads read directly.

## Findings
1. High (/services/seo, /insights): `<link rel="canonical" href="https://compassdigital.space/services/seo/">` and `.../insights/`, with matching `og:url`,
   use a trailing slash, but the server answers the slash form with 308 to the slash-less URL. The canonical points at a redirect.
   Cause: next.config.ts has no `trailingSlash: true`; paths are passed with a slash (src/lib/seo/metadata.ts:46-47, :75, :95).
   The comment at "src/app/(site)/page.test.tsx:13-14" says this was to be settled in 157. Checked also on /faq (same 308).
   Fix options: set `trailingSlash: true` (if the old site's ranked URLs use slashes), or drop the slashes from metadata paths.
2. Low (all three): no `twitter:image:alt` tag (`og:image:alt` is present).

## Passing
- Titles 57 / 52 / 53 characters; descriptions 148 / 130 / 120 characters.
- All OG and Twitter card tags present; each /og image returns 200 image/png 1200x630.
- favicon.ico (32x32), icon.svg, apple-icon.png (180x180) linked and served 200.
- Home canonical and og:url are correct.

Out of scope, noted only: /sitemap.xml returned 404 locally.
