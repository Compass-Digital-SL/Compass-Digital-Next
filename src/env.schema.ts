import { z } from "zod";

/**
 * Pure environment schema and parser — no `server-only` import, so it can be
 * unit tested directly. The server entry point is src/env.ts, which marks
 * itself server-only and exports the validated singleton `env`.
 *
 * There are no required secrets yet. The lead-destination and admin work
 * (COMDIGIT-158 / COMDIGIT-161) add their own keys here when they land. Every
 * new secret or config value gets a line here AND a name-only entry in
 * .env.example — see the checklist in docs/security.md.
 */
export const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),

  // Content editor — Keystatic GitHub mode (COMDIGIT-161.3). Optional here so
  // local dev, tests and CI builds (which run in local mode / without secrets)
  // still validate. In production ALL FOUR must be set in the Vercel project, or
  // the editor's GitHub sign-in cannot work. See docs/admin/DECISIONS.md.
  KEYSTATIC_GITHUB_CLIENT_ID: z.string().min(1).optional(),
  KEYSTATIC_GITHUB_CLIENT_SECRET: z.string().min(1).optional(),
  // Signs the editor's session cookie. Generate with `openssl rand -hex 32`.
  KEYSTATIC_SECRET: z.string().min(1).optional(),
  // Public: the GitHub App's slug, used to build the install/sign-in URL.
  NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG: z.string().min(1).optional(),

  // Draft preview (COMDIGIT-161.4). A shared secret that unlocks the preview
  // route (/api/preview), which turns on Next.js Draft Mode so an editor can
  // see an unpublished draft at its real URL before publishing. Optional: when
  // unset the preview route is disabled (returns 404) and only published
  // content is ever served. Generate with `openssl rand -hex 32`.
  KEYSTATIC_PREVIEW_SECRET: z.string().min(1).optional(),

  // Lead hand-off destinations (COMDIGIT-158.1). All optional so local dev, CI
  // and the pre-launch production build still validate; when a group is unset
  // that destination is simply skipped (with nothing configured the form falls
  // back to a log-only destination). See docs/leads/HANDOFF.md and
  // docs/admin/DECISIONS.md (Q4). Deliverability (SPF/DKIM/DMARC) is 158.5.
  //
  // Email (Resend): all three needed to enable the team-notification email.
  RESEND_API_KEY: z.string().min(1).optional(),
  LEAD_EMAIL_FROM: z.string().min(1).optional(), // verified sender address
  LEAD_EMAIL_TO: z.string().min(1).optional(), // team inbox
  // Google Sheet (Apps Script web app). URL enables it; secret is optional but
  // recommended so the Apps Script can reject anything that isn't from us.
  SHEETS_WEBHOOK_URL: z.string().url().optional(),
  SHEETS_WEBHOOK_SECRET: z.string().min(1).optional(),
});

export type Env = z.infer<typeof envSchema>;

/**
 * Parse and validate a raw environment record. Throws a readable error listing
 * every problem when validation fails.
 */
export function parseEnv(raw: NodeJS.ProcessEnv): Env {
  const result = envSchema.safeParse(raw);
  if (!result.success) {
    const details = result.error.issues
      .map((issue) => {
        const path = issue.path.join(".") || "(root)";
        return `  - ${path}: ${issue.message}`;
      })
      .join("\n");
    throw new Error(
      `Invalid environment variables:\n${details}\n` +
        "Set the missing values (see .env.example) and restart.",
    );
  }
  return result.data;
}
