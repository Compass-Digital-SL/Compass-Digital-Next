import "server-only";
import { timingSafeEqual } from "node:crypto";
import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { env } from "@/env";

/**
 * Draft-preview route (COMDIGIT-161.4).
 *
 * Turns Next.js Draft Mode on or off. Draft Mode sets a signed bypass cookie:
 * a request carrying it is rendered at request time with drafts included, while
 * every normal visitor (and every search crawler) keeps getting the static,
 * published-only pages. This is how an editor sees an unpublished draft at its
 * real URL before publishing, without ever exposing drafts on the live site.
 *
 * Gating: enabling preview requires the shared KEYSTATIC_PREVIEW_SECRET. When
 * that env var is unset the route is disabled entirely (404) so no one can turn
 * on preview by guessing. The editor builds the link from the secret; see
 * docs/deploy.md. Disabling needs no secret — anyone may leave preview.
 */

const enableSchema = z.object({
  secret: z.string().min(1),
  // Where to land after enabling. A site-local path only — never an absolute
  // URL or a protocol-relative path, so this can't be used as an open redirect.
  path: z
    .string()
    .startsWith("/", "path must be a site-local path")
    .refine((p) => !p.startsWith("//"), "path must be a site-local path")
    .default("/"),
});

/** Constant-time string comparison that never throws on length mismatch. */
function secretMatches(provided: string, expected: string): boolean {
  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export async function GET(request: Request): Promise<Response> {
  const url = new URL(request.url);

  // Leave preview — no secret required.
  if (url.searchParams.get("disable") !== null) {
    const draft = await draftMode();
    draft.disable();
    redirect("/");
  }

  // The route is off unless a preview secret is configured.
  const expected = env.KEYSTATIC_PREVIEW_SECRET;
  if (!expected) {
    return new Response("Not found", { status: 404 });
  }

  const parsed = enableSchema.safeParse({
    secret: url.searchParams.get("secret") ?? "",
    path: url.searchParams.get("path") ?? "/",
  });
  if (!parsed.success || !secretMatches(parsed.data.secret, expected)) {
    // Same response whether the secret is wrong or the path is malformed, so a
    // caller learns nothing about why it failed.
    return new Response("Not found", { status: 404 });
  }

  const draft = await draftMode();
  draft.enable();
  redirect(parsed.data.path);
}
