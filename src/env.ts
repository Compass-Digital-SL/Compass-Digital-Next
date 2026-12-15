import "server-only";
import { parseEnv, type Env } from "./env.schema";

export { envSchema, parseEnv, type Env } from "./env.schema";

/**
 * The validated server environment. Import this (never `process.env`) from
 * server code. `import "server-only"` guarantees this module — and any secret
 * read through it — can never be bundled into client-side code.
 *
 * Validation runs once, when this module is first imported, so a misconfigured
 * deployment fails fast at startup instead of at the first request.
 */
export const env: Env = parseEnv(process.env);
