# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js App Router, TypeScript strict, Tailwind v4 (tokens in `src/styles/tokens.css`), hosted on Vercel (see CLAUDE.md). The design preview in `design-preview/` is plain static HTML, CSS and a little JS, used only for approval before the build.

## Users

Business owners in Sri Lanka — shops, restaurants and cafes, travel and tourism, ecommerce brands, corporates and SMEs — many of them not technical. They feel lost online: no website, an old one that brings nothing, invisible on Google, or a shop running without a proper POS. They come to find out, in plain words, what they need and who can do it, then talk to someone. Sri Lanka first; open to clients abroad (one line says so). English only at launch.

## Product Purpose

compassdigital.space is Compass Digital's own website. It explains the six services in plain language, shows sample work, and turns a visit into a conversation ("Talk to us": contact form, WhatsApp, phone, email, free 30-minute first call). Every enquiry goes through one lead hand-off point so a CRM can be connected later — no CRM is built (plan change 2026-12-15; `docs/PLAN-CHANGES.md`). A content admin dashboard (COMDIGIT-161) manages blog/insights, our work and testimonials. Success: more real enquiries from business owners, while keeping the old site's search rankings.

## Positioning

Plain talk and one partner. We explain everything in plain language a shop owner understands, and we handle website, SEO, POS systems, mobile apps, ecommerce and custom software in one place, so owners don't juggle several vendors.

## Operating Context

Visitors mostly arrive from Google searches (often on a phone) or from a WhatsApp/word-of-mouth link. Many prefer WhatsApp or a phone call to a form. They compare a few agencies, look for proof that we're real and local, and want to know what happens on a first call before they commit.

## Capabilities and Constraints

- Services (six): Website design and development, SEO, POS systems, Mobile apps, Ecommerce websites, Custom software.
- Industries: Retail shops, Restaurants and cafes, Travel and tourism, Ecommerce brands, Corporates and SMEs.
- Top navigation: at most 6 items (Services, Industries, Our work, About, Insights) plus one main button.
- Main action on every page: **"Talk to us"** (Harsha, 2026-12-14), leading to contact options and the free 30-minute first call.
- Contact (confirmed by Harsha, 2026-12-14): phone and WhatsApp +94 76 365 1998; email info@compassdigital.space. Address: not confirmed.
- Sample landing pages are shown as screenshots, each labelled "Sample site". The list is not confirmed yet.
- Undecided: real prices, team names and bios, case-study facts, client testimonials, physical address.
- Budgets: Lighthouse 95+ mobile, LCP < 2.5 s, CLS < 0.1, INP < 200 ms, ~150 KB first-load JS per route.

## Brand Commitments

- Name and wordmark: "compass" bold + "digital" light, with a red needle. Logo files in `public/brand/` (wordmark and mark, black and white versions). Never redraw the logo.
- Brand idea: **True north** — the steady hand on the compass that points a lost business to one clear direction (`docs/design/brand-story.md`).
- Live-site line kept: "Find your way forward".
- Brand colours: black #000000, white #FFFFFF, red #FF0000 as a sparing accent. Mostly white pages; a dark theme should also exist.
- Font: General Sans, self-hosted (`docs/design/fonts.md`).
- Look (Harsha, 2026-12-15, 152.4 round 1): premium, "just like Apple", also likes OnePlus. Product-launch style pages: black stages and light tiles in turn, very large calm type, big photography. Apple and OnePlus product pages set the quality bar; our own colours, font and compass stay.
- Voice: plain, calm, confident; lead with the customer's problem. Words to avoid are listed in brand-story.md.

## Evidence on Hand

- Logos: `public/brand/*.svg`.
- Contact details above.
- Nothing else is confirmed: no testimonials, case-study numbers, client list, prices, team names or photos. `docs/content/facts.md` does not exist yet. Use clearly labelled placeholders; never invent these.

## Product Principles

1. Plain words first: if a shop owner wouldn't say it, rewrite it.
2. One clear next step per page: "Talk to us".
3. Proof must be real or visibly a placeholder.
4. Fast on a cheap phone over mobile data.
5. The compass idea is a quiet thread, never a theme park.

## Accessibility & Inclusion

WCAG 2.2 AA. Keyboard works everywhere with visible focus, tap targets 44 px or more, `prefers-reduced-motion` respected, no layout shift from motion.
