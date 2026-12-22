# Security

How this site is kept safe. Set up in COMDIGIT-153.3; every new form or API
route must follow the checklist at the bottom.

## HTTP security headers

All headers are set in `next.config.ts` (`headers()`), so they apply to every
response — pages, API routes and 404s alike. An e2e test
(`e2e/security-headers.spec.ts`) asserts they are present on `/`, on a 404 and
on `/admin`.

| Header | Value | Why |
|--------|-------|-----|
| `Content-Security-Policy` | see below | Limits where scripts, styles, images, connections etc. may come from; the main defence against XSS and data exfiltration. |
| `Strict-Transport-Security` | `max-age=63072000; includeSubDomains; preload` | Forces HTTPS for two years, including subdomains; eligible for the browser preload list. |
| `X-Content-Type-Options` | `nosniff` | Stops the browser guessing (and mis-running) a response's type. |
| `X-Frame-Options` | `DENY` | No framing (clickjacking). Backs up `frame-ancestors 'none'` for old browsers. |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Sends only the origin to other sites, nothing cross-origin over HTTP. |
| `Permissions-Policy` | camera, microphone, geolocation and other unused features all `()` | Switches off browser features the site does not use. |
| `X-DNS-Prefetch-Control` | `off` | No implicit DNS prefetch to third parties. |

`X-Powered-By` is disabled (`poweredByHeader: false`) so we don't advertise the
framework version.

## Content-Security-Policy, and why it is static (no nonce)

```
default-src 'self'; base-uri 'self';
script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline';
img-src 'self' data: blob:; font-src 'self'; connect-src 'self';
manifest-src 'self'; media-src 'self'; worker-src 'self' blob:;
object-src 'none'; frame-src 'none'; frame-ancestors 'none';
form-action 'self'; upgrade-insecure-requests
```

**We deliberately do not use a per-request nonce.** A nonce changes on every
request, which forces Next.js to render every page dynamically. That would break
our static-by-default rendering and the speed budgets in
`docs/perf/README.md` (Lighthouse 95+, LCP < 2.5 s). Instead we ship one strict
policy that is byte-for-byte identical on every response, so pages stay
statically cacheable.

The one concession is `'unsafe-inline'` on `script-src` and `style-src`. The
Next.js App Router emits small inline bootstrap/RSC-payload `<script>` tags whose
contents differ per page, so without a nonce they can only be allowed by
`'unsafe-inline'` (a fixed hash cannot match changing content). Everything else
is pinned to `'self'`, and `object-src`/`frame-src`/`frame-ancestors` are fully
locked down, so the realistic XSS surface stays small.

**How to tighten later, if we accept dynamic rendering on some routes:** move to
a nonce-based `script-src 'self' 'nonce-…' 'strict-dynamic'` via middleware for
those routes only, keeping static routes on this policy. Revisit when analytics
(an optional later task) or the content editor land.

### How to add an allowed origin

Only add an origin when the site genuinely loads from it (a font host, an
analytics endpoint, an embedded media player). Edit the single
`contentSecurityPolicy` array in `next.config.ts`:

- script from `https://example.com` → add it to `script-src`
- image/CDN → `img-src`
- XHR/fetch/WebSocket target → `connect-src`
- iframe you embed → `frame-src` (and remove `frame-src 'none'`)

Add the **exact** origin, never a wildcard. Re-run `pnpm test:e2e` so the header
test still passes, and note the reason here. Get owner approval before adding any
third-party script, pixel or widget (CLAUDE.md hard rule).

### The content editor (`/keystatic`)

The content editor (COMDIGIT-161) is a private, logged-in area at `/keystatic`
(Keystatic's own route; its API is `/api/keystatic/*`). It is served with
`X-Robots-Tag: noindex, nofollow` and `Cache-Control: no-store` so it is never
indexed and signed-in pages are never cached, and it is also disallowed in
`app/robots.ts` and carries page-level `noindex` metadata.

**Access control:** Keystatic runs in GitHub mode in production. Editing happens
through GitHub's own API with the signed-in user's OAuth token, so only people
who are collaborators on the repo can sign in and change content — there is no
public sign-up, and a signed-out visitor sees only the sign-in screen. Roles
(Anjula = admin; Harsha, Themiya = editors) are repo collaborator access. Local
development uses Keystatic local mode (writes to the working tree, no sign-in);
it is never deployed.

**CSP:** the editor needs origins the public site does not, so it has its own
policy (`adminContentSecurityPolicy` in `next.config.ts`), scoped to
`/keystatic*` and `/api/keystatic/*` only — the public pages keep the strict
policy. What was added and why:

- `connect-src https://api.github.com https://github.com` — the editor reads and
  writes content directly against the GitHub API and runs the OAuth handshake.
- `img-src https://avatars.githubusercontent.com https://raw.githubusercontent.com`
  — GitHub user avatars and image previews from the repo.
- `style-src https://fonts.googleapis.com` and `font-src https://fonts.gstatic.com`
  — Keystatic's editor UI loads the Inter font from Google Fonts.
- `form-action https://github.com` — the GitHub sign-in redirect.

Everything else stays locked to `'self'`. No third-party scripts are added.

**Isolation cost (first-load JS).** Keeping the editor's chrome off the public
pages means the public site sits in a `(site)` route group with its own layout,
separate from the bare root layout that `/keystatic` renders under. That extra
layout boundary adds ~0.9 KB of Next runtime to every public page's shared JS.
Because of it, the Lighthouse `resource-summary:script:size` gate in
`lighthouserc.json` is 156 KB (159744 B) rather than 150 KB; the ~150 KB target
still applies to page code, and all other budgets (perf ≥ 0.95, LCP, CLS, TBT)
are unchanged.

**Secrets:** `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`,
`KEYSTATIC_SECRET` and `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG` (names in
`src/env.schema.ts` and `.env.example`). Required in production only; set them in
the Vercel project, never in the repo.

## Analytics, and why there is no cookie banner

The site uses **Vercel Web Analytics** (`@vercel/analytics`) and **Vercel Speed
Insights** (`@vercel/speed-insights`), mounted on the public pages only (see
`src/components/analytics/Analytics.tsx` and `src/lib/analytics/paths.ts`).
**No Google Analytics**, and no other third-party analytics, was added
(COMDIGIT-158.3 decision, 2026-12-22).

**No CSP change was needed.** Both tools are same-origin: Vercel serves their
scripts and receives their beacons under `/_vercel/*` on the site's own domain
(`/_vercel/insights/*`, `/_vercel/speed-insights/*`). So `script-src 'self'` and
`connect-src 'self'` already allow them, and no new origin is added to the public
Content-Security-Policy above.

**No cookie banner is required.** Vercel Web Analytics and Speed Insights are
**cookieless** — they set no cookies and do not use client-side identifiers that
persist across sessions, so under GDPR/ePrivacy-style rules they do not need
prior consent, and there is nothing for a banner to gate. A consent notice is
only needed if Google Analytics (or another cookie-setting tool) is added later;
that path, and the banner it would require, is COMDIGIT-158.7, which stays
**skipped** while the site runs Vercel Analytics only. If analytics ever changes,
revisit this section and 158.7.

**Scope.** Analytics never loads on `/keystatic` (the private content editor,
already outside the `(site)` layout), a future `/admin`, or `/styleguide`. It
also only runs on a real **Vercel** deployment: it is gated on
`NEXT_PUBLIC_VERCEL_ENV` (set by Vercel, unset locally and in CI), because the
`/_vercel/*` scripts exist only on Vercel. The logic lives in
`src/lib/analytics/paths.ts` (`shouldLoadAnalytics`, `analyticsEnabled`) and is
covered by unit and e2e tests. Data therefore starts flowing automatically once
the site is deployed (153.4); nothing needs to change in code at launch.

## Secrets and environment variables

- Secrets live **only** in environment variables (Vercel project settings for
  deploys, a local untracked `.env.local` for development). Never in the repo.
- `.env.example` lists variable **names only**, never values, and must stay in
  sync with the schema in `src/env.schema.ts`.
- Environment variables are validated once at startup with zod in `src/env.ts`
  (`import "server-only"` keeps that module, and any secret, out of client
  bundles). A misconfigured deployment fails fast with a readable error.
- Server-side code imports the validated `env` from `src/env.ts`, never
  `process.env` directly.
- Only `NEXT_PUBLIC_`-prefixed variables are ever exposed to the browser; never
  give a secret that prefix.

## Checklist for every new form or API route

1. **Validate on the server** with a zod schema. Never trust client input.
2. **Rate limit** anything that writes, sends mail or hits a third party.
3. **No secrets in client code** — read them through `src/env.ts` on the server;
   add the name to `src/env.schema.ts` and `.env.example`.
4. **No PII in logs** — don't log emails, phone numbers, messages or tokens.
5. **Mark server modules** with `import "server-only"` so they can't leak to the
   client.
6. **No new third-party script, pixel or widget** without owner approval, and
   add its origin to the CSP (above) when approved.
7. Run `pnpm test` and `pnpm test:e2e`; `pnpm audit --prod` must show no
   high/critical issues.
