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
