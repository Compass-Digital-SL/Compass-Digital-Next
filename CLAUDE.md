# Compass Digital — new website

**Project.** Compass Digital's new site (compassdigital.space): very fast, premium, plain-language, keeps search rankings, sends every enquiry through one hand-off point so a CRM can be connected later (no CRM is built), and has an admin dashboard for content (blog, work, testimonials). **Plan changes since the Jira plan are in `docs/PLAN-CHANGES.md`; read it before starting any step.** Audience: Sri Lankan business owners, many not technical — plain labels, at most 6 top-level menu items, one clear "talk to us" action per page.

**Stack.** Next.js App Router, TypeScript strict, pnpm, Tailwind v4 with tokens in `src/styles/tokens.css`, Vitest, Playwright + axe, Lighthouse CI, Node 22. Server Components and static rendering by default. No new runtime dependency without asking me.

**Hard rules.** Never invent facts, clients, numbers, reviews, prices or contact details (only `docs/content/facts.md`; ask me). `DESIGN.md` decides every visual value once it exists. Budgets: Lighthouse 95+ mobile, LCP < 2.5 s, CLS < 0.1, INP < 200 ms, ~150 KB first-load JS per route. WCAG 2.2 AA.

**Git (my rule).** Branch per feature or fix (`feat/`, `fix/`, `chore/`, `docs/`, `design/`), never commit to main, PR to main, tests written and run, CI green before a PR is ready, never merge unless I say, ask me before deleting a branch.

**Ask me before.** Installing anything, adding a third-party service or script, changing Vercel, DNS or domains, writing to a production database, deleting anything outside the task, anything that costs money.

**Reading rules (save tokens).** Read only the files and sections the task prompt names, plus `docs/NOW.md`. Read `DESIGN.md` and other long docs by section (`grep -n '^## '` then read that range). Find code with `graphify query "<question>"` once 153.1 has built the map (grep otherwise), never by reading folders or whole files to explore. Don't re-read a file already read this session. Run lint, tests and builds quietly and show only failures or the last 30 lines. Send long audits to the auditor subagent and read only its summary. Never read `docs/log.md` or `docs/reports/` unless a summary points to a line there.

**Start of a task.** `git checkout main && git pull`, then `graphify update .` if `graphify-out/` exists, then create the task's branch.

**Finish.** Use the finish skill.

Detailed rules load by themselves from `.claude/rules/` when you touch matching files.
