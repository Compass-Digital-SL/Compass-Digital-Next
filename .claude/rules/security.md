---
paths:
  - next.config.*
  - middleware.ts
  - src/env.ts
  - src/app/api/**
  - src/server/**
  - src/crm/**
  - "**/actions.ts"
  - .env.example
---

Security headers and a static CSP in `next.config`. Validate every input on the server with zod. Secrets only in environment variables; `.env.example` lists names only, never values. `pnpm audit` must have no high or critical issues. No third-party script, pixel or widget without my OK.
