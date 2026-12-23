# Google Search Console — domain verification (for launch, task 159.3)

Search Console lets us see how the site performs in Google Search (queries,
clicks, indexing problems) and submit the sitemap. It has **no code changes** and
**does not affect site speed** — verification is a one-time DNS record.

**Who does this:** Harsha, at launch (159.3). Claude does not touch DNS.

## Recommended: domain-property verification (DNS TXT)

A *domain* property covers every subdomain and both `http`/`https`, so it is the
most complete option and is the one to use.

1. Sign in to <https://search.google.com/search-console> with the Google account
   that should own the property (use the business Google account, e.g. the one
   tied to `info.compassdigital@gmail.com`, so access isn't lost later).
2. Click **Add property** → choose the **Domain** type → enter
   `compassdigital.space` (no `https://`, no `www`).
3. Google shows a **TXT record** to add, in the form:
   - **Type:** `TXT`
   - **Name / Host:** `@` (the root of `compassdigital.space`)
   - **Value:** `google-site-verification=XXXXXXXXXXXXXXXXXXXXXXXX` (Google
     generates this string — copy the exact one it shows you)
4. Add that TXT record at the DNS provider for `compassdigital.space` (wherever
   the domain's nameservers point — today the cPanel/registrar DNS; if the domain
   moves to Vercel DNS at launch, add it there instead). Leave any existing TXT
   records in place — add this one alongside them.
5. Wait for DNS to propagate (minutes to a few hours), then click **Verify** in
   Search Console.

Keep the TXT record in place permanently — removing it un-verifies the property.

## After verification (still 159.3)

- In Search Console → **Sitemaps**, submit `https://compassdigital.space/sitemap.xml`
  (built in 157.1/157.2).
- Check **Pages** (indexing) and **Settings → Users and permissions** to add any
  teammate who needs access.
- If old WordPress URLs change, watch **Pages** for 404s after the redirects
  (157.3) go live.

## Notes

- Alternative verification methods exist (HTML file upload, HTML meta tag, Google
  Analytics / Tag Manager). We **do not** use the meta-tag or GA methods, to keep
  the pages clean and because we run Vercel Analytics, not GA. DNS TXT is
  preferred and is what this doc covers.
- Bing Webmaster Tools can be set up the same way later if wanted; not required
  for launch.
