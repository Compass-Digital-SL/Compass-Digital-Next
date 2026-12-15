Last finished step: 152.6
Next step: 152.7
Status: done
PR: (opening — branch feat/design-tokens)
What changed: DESIGN.md → src/styles/tokens.css (all tokens, mapped into Tailwind v4 @theme, defaults disabled, OS dark theme). General Sans 400/500 self-hosted via next/font/local (size-adjusted fallback, no layout shift). New /styleguide route (noindex, out of sitemap) showing every token + type style. Unit test asserts tokens.css covers every DESIGN.md token; e2e axe/console + screenshot tests pass; Impeccable audit 15/20, P1 (red spacing bars) fixed. next-generated AGENTS.md gitignored.
Open questions: 153.4/153.5 still DEFERRED (resume before 157.3, 158.x, 161.4, 159). DESIGN.md ## Open unresolved: sound default, sample-site list, real client quotes, LKR prices, About/FAQ/team/address, docs/content/facts.md not created yet. Some /seo, /impeccable, /unslop slash skills may not run inside the sonnet auditor subagent; then the main session runs them and saves output to docs/reports/.
Waiting on Harsha for: Vercel GitHub-app authorisation (to resume 153.4); require-CI-checks branch protection on main (quality, e2e, lighthouse, security; leave report-only "design" unselected until 155.2); sample-site list; real client quotes; About story, team names/roles/photos, office address; FAQ answers; real photos; real LKR prices; sameAs profiles; content-admin choices (161.1).
