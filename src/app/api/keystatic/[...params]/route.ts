import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "../../../../../keystatic.config";

/**
 * Keystatic API route. In GitHub mode (production) this handles only the OAuth
 * handshake with the GitHub App — login, callback and install redirects — using
 * the server-side secrets below. Content reads/writes go straight from the
 * editor's browser to the GitHub API with the signed-in user's token, so a
 * visitor without a GitHub session (and repo access) can do nothing here.
 *
 * Required env vars in production (set in Vercel, never committed):
 *   KEYSTATIC_GITHUB_CLIENT_ID, KEYSTATIC_GITHUB_CLIENT_SECRET, KEYSTATIC_SECRET,
 *   NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG.
 * In local mode (development) no secrets are needed.
 *
 * GitHub mode's handler needs those secrets at module load, so when they are
 * absent in a production build (e.g. CI, or a deploy before the env is set) we
 * return 503 instead of crashing the whole build. The editor is simply
 * unavailable until the secrets are provided.
 */
const isLocalMode = process.env.NODE_ENV !== "production";
const hasGithubSecrets =
  !!process.env.KEYSTATIC_GITHUB_CLIENT_ID &&
  !!process.env.KEYSTATIC_GITHUB_CLIENT_SECRET &&
  !!process.env.KEYSTATIC_SECRET;

const notConfigured = () =>
  new Response("Content editor is not configured.", { status: 503 });

const handlers =
  isLocalMode || hasGithubSecrets
    ? makeRouteHandler({ config })
    : { GET: notConfigured, POST: notConfigured };

export const { GET, POST } = handlers;
