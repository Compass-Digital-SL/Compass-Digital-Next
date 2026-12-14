Last finished step: 44.2
Next step: 44.3
Status: done
PR: https://github.com/Compass-Digital-SL/Compass-Digital-Next/pull/3
What changed: URL inventory & redirect map — docs/seo/raw-urls.csv (53 URLs), url-map.csv, redirects.json (9×301, no chains, trailingSlash:true), README "URL decisions".
Open questions: URL-map decisions resolved with best-practice defaults (Harsha deferred) — keep all existing slugs (no trims), thin archives 301 to closest page, /feed/ 301 to /insights/, /comments/feed/ + /search/ = 410, /get-a-quote/ made indexable (remove robots Disallow, task 157). Only remaining: no GSC access — pull indexed-pages list before launch and add any missing old URLs.
Waiting on Harsha for: URL-map decisions above; real photos/content and facts; phone/address/email to show; confirm sameAs profiles; target market decision; sample sites for showcase; Vercel account (153.4); CRM choices (160.x).
