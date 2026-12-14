# URL inventory 2026-12-14 (COMDIGIT-44, 44.2)

Read-only. Method: direct fetch with a Python stdlib script (no /seo slash skill used in this subagent).
Note: some /seo, /impeccable, /unslop slash skills may not run inside the sonnet auditor subagent; when they don't, the main session runs them and saves output to a file.

## Sources
- /sitemap.xml 301s to /wp-sitemap.xml (WordPress core sitemap). /sitemap_index.xml is 404.
- Child sitemaps: posts-post (3), posts-page (24), posts-work (1), taxonomies category (3), industry (1), service (1) = 33 unique URLs.
- robots.txt: Disallow /wp-admin/ (Allow admin-ajax.php), /get-a-quote/, /thank-you/, /?s=, /search/. Sitemap: /wp-sitemap.xml.
- Crawl from homepage over internal <a href>, rel=alternate and shortlink. Probed /feed/ and /comments/feed/ (both 200 RSS).

## Result
53 unique URLs: 33 sitemap + /thank-you/, /search/, /feed/, /comments/feed/ + 16 query-string variants (/work/?service=, /work/?industry=, /get-a-quote/?service=|industry=).
No author, tag, attachment, ?p= or date archive URLs were linked. No redirects among the pages (all 200 on first hit).
Flags: /get-a-quote/ is in the sitemap and indexable but disallowed in robots.txt. /search/ is 404 with noindex. 16 query variants canonicalise to the base URL (non-indexable).
Google/paid APIs: none used. Not covered: Search Console indexed-URL list (needs Google access), so old indexed URLs absent from the site cannot be seen here.
