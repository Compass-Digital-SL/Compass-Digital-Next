# SEO plan (agency) - raw output

Run: `/seo plan agency https://compassdigital.space` via the claude-seo:seo-plan skill, 2026-12-14.
Inputs: agency.md template, live homepage fetch, docs/seo/url-map.csv (existing 53-URL inventory).

## Data limits (read first)
- No DataForSEO / keyword-volume / GSC / backlink source was available. NO search volumes, difficulty or traffic numbers are given. Every keyword below is a hypothesis to validate with GSC + Google Keyword Planner + a SERP check before it drives a page.
- No competitor domains were measured. The competitor step below is a plan, not findings.
- Facts not in docs/content/facts.md must not be invented (no address is listed on the live site; no reviews yet).

## 1. Discovery (from the live site)
- Services: website design and development, SEO, POS systems, mobile apps, ecommerce websites, custom software.
- Industries: retail shops, restaurants and cafes, travel and tourism, ecommerce brands, corporates and SMEs.
- Proof: one case study (CeylonPrive Travels). Reviews are a placeholder.
- Contact: WhatsApp, phone, info@ email; no physical address listed. Site says it serves clients remotely worldwide (North America, UK/EU, Middle East, Asia, AU/NZ). Target market decision is still pending with the owner (NOW.md), so Sri Lanka-first vs global is open.
- Existing content: 3 insights posts (website cost in Sri Lanka, get found on Google in Sri Lanka, choosing a POS for a Sri Lankan shop).
- Template fit: agency.md (service pages, industry pages, case studies, team, insights) matches the current structure well.

## 2. Competitive analysis (plan, not done)
Pick 5 competitors by checking the SERP for each priority query below, in three groups: Sri Lankan web/SEO agencies, Sri Lankan POS vendors, and Sri Lankan app/software houses. For each, record: service pages count, industry pages, case studies with metrics, schema, review profiles (Google, Clutch), and backlinks. Needs a SERP tool or manual checks; not run here.

## 3. Keyword themes (hypotheses, no volumes)
Language: English first; consider Sinhala/Tamil only after validating demand.
1. Websites: web design Sri Lanka; website development company Colombo; website cost/price Sri Lanka; small business website Sri Lanka.
2. SEO: SEO services Sri Lanka; SEO company Colombo; get found on Google Sri Lanka; Google Business Profile Sri Lanka.
3. POS: POS system Sri Lanka; POS software for retail shop; restaurant POS Sri Lanka; billing and stock software; cloud POS vs offline POS.
4. Ecommerce: ecommerce website Sri Lanka; online store Sri Lanka; sell online Sri Lanka; payment gateway integration Sri Lanka (check which gateways are accurate before naming any).
5. Mobile apps: mobile app development Sri Lanka; Android/iOS app for business.
6. Custom software: custom software development Sri Lanka; business management software; inventory/ERP for SMEs.
7. Tourism: website for travel agency / tour operator Sri Lanka; booking website for tours; hotel/villa website.
8. Brand: Compass Digital, Compass Digital Sri Lanka.
Intent split: service pages target "hire" intent (commercial); insights target "how much / how to / which" intent (informational, feeds quote requests).

## 4. Content clusters (hub-and-spoke)
- Hub /services/website-design-and-development/ -> spokes: website cost (exists), how long a website takes, domain and hosting explained, website vs Facebook page, redesign checklist, mobile-friendly checks.
- Hub /services/seo/ -> spokes: get found on Google (exists), Google Business Profile setup, local SEO for Colombo shops, what SEO costs and how long it takes, SEO myths for small business.
- Hub /services/pos-systems/ -> spokes: choosing a POS (exists), POS for restaurants, retail stock control basics, offline mode and power cuts, receipt/printer/barcode hardware guide, moving from paper billing.
- Hub /services/ecommerce-websites/ -> spokes: start an online store, payments and delivery setup, product photos/SEO, ecommerce vs marketplace.
- Hub /services/mobile-app-development/ and /custom-software/ -> spokes: do you need an app or a website, app cost and timeline, when spreadsheets stop working.
- Industry hubs (5 existing) double as local-vertical landing pages; each links to its service spokes and to relevant case studies.
- Trust layer: more case studies (only real, with permission and real metrics), FAQ page, process page, reviews once real.

## 5. Navigation and page structure
- Keep the top level at or under 6 (project rule). Current: Services, Industries, Work, About, Insights + Get a quote button = fits. Contact lives under About/footer; keep a visible WhatsApp/phone action on every page.
- Keep existing slugs (matches url-map decisions; avoids redirect loss). Folder pattern: /services/<x>/, /industries/<x>/, /work/<x>/, /insights/<x>/.
- Each service page: plain-language promise, who it is for, what you get, price approach (only facts from facts.md), 1 case study, FAQ block, one CTA to /get-a-quote/?service=.
- Add an Insights index grouped by the 3 existing categories; avoid thin tag/author archives (already 301/410 handled in the redirect map).
- Possible new pages (validate demand first): a Colombo/Sri Lanka location landing page only if a real address or service-area claim is confirmed; /services/seo/ local-SEO sub-page; /about/team/ with real bios.
- Internal links: every insight links up to its hub; every hub links to spokes; industry pages link to services and to the matching case study.

## 6. Local-SEO angles (Sri Lanka / Colombo)
- Google Business Profile: only possible as a service-area business if a real, verifiable business location exists; no address is currently public. Decide with the owner; do not publish an invented address.
- NAP consistency: use one name, phone and email across site, GBP, Facebook, LinkedIn, directories. Use ProfessionalService schema with areaServed set to Sri Lanka (and others only if the target-market decision says so); sameAs only for confirmed profiles.
- Language and cues: Sri Lankan English, LKR where prices are stated (only real prices), local examples (power cuts, local payment methods, shops, tour operators) in insights.
- Citations/reviews: Sri Lankan directories, Clutch/GoodFirms-type agency listings, Google reviews from real clients; ask CeylonPrive for a permitted testimonial.
- International visitors: the site claims overseas clients; if global is a real goal, keep one site with clear areaServed and avoid thin per-country pages.
- Mobile-first and fast pages matter (Lighthouse budgets already set in project rules).

## 7. Technical foundation
- Static Next.js rendering, canonical + sitemap, trailing slash on, 301 map from docs/seo/redirects.json.
- Schema: Organization/ProfessionalService (home), Service (service pages), Article (insights), FAQPage content kept visible, BreadcrumbList, CaseStudy as Article, Person for team when real.
- /get-a-quote/ made indexable per prior decision; parameter variants (?service=, ?industry=) canonicalised to the clean URL.
- Analytics and Search Console set up before launch; pull GSC indexed-pages list to add any missing old URLs (open item in NOW.md).
- GEO: quotable plain answers at the top of sections, consistent entity data, original numbers only when real, allow reputable AI crawlers per owner policy.

## 8. Roadmap (4 phases)
- Phase 1 weeks 1-4: launch core pages with redirects, titles/meta from url-map, schema, GSC/analytics, sitemap, WhatsApp/quote CTAs.
- Phase 2 weeks 5-12: strengthen 6 service pages and 5 industry pages (800+ words each, real content only), publish 1-2 insights per fortnight from the cluster list, set up GBP if a location is confirmed, start directory citations.
- Phase 3 weeks 13-24: 2-3 more case studies, reviews, link outreach (local business sites, tourism and retail associations, guest posts), GEO checks of AI answers for the key queries.
- Phase 4 months 7-12: original local content (e.g. a real survey of Sri Lankan SME website use), PR, refresh top posts, expand to Sinhala only if data supports it.

## 9. KPIs (targets must be set from GSC baseline; none invented)
| Metric | Baseline | 3 mo | 6 mo | 12 mo |
|---|---|---|---|---|
| Organic clicks/impressions | from GSC | set after baseline | set | set |
| Quote requests from organic | from CRM | set | set | set |
| Indexed pages | GSC | all intended pages | + insights | + insights |
| Ranking for priority terms | measure | track | track | track |
| Core Web Vitals | Lighthouse 95+ mobile, LCP<2.5s, CLS<0.1, INP<200ms | meet | meet | meet |

## 10. Risks
- Thin or invented proof hurts trust (E-E-A-T): only real clients, numbers and reviews.
- Unclear target market (Sri Lanka vs global) dilutes pages: decide first.
- No volume data: validate keywords before building pages.
- Plain-language rule: keep titles and labels non-technical for business owners.
