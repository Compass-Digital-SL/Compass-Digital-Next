import type { Metadata } from "next";
import { Suspense } from "react";
import Keystatic from "../keystatic";

/**
 * Content editor, mounted at /keystatic (the path Keystatic's own client
 * navigation expects). Private, logged-in area:
 *   - `noindex, nofollow` in metadata (belt-and-braces with the X-Robots-Tag
 *     header in next.config.ts and the robots.txt disallow in app/robots.ts);
 *   - rendered dynamically, never statically cached.
 * Access control itself is Keystatic GitHub mode in production: only repo
 * collaborators can sign in, and there is no public sign-up.
 */
export const metadata: Metadata = {
  title: "Content editor",
  robots: { index: false, follow: false },
};

// The editor is a dynamic client app with no single prerenderable path (and the
// layout reads usePathname), so render it as a blocking/dynamic route rather
// than trying to prerender it. `instant = false` is the cacheComponents-era way
// to do this (the old `export const dynamic` is incompatible with it).
export const instant = false;

export default function KeystaticPage() {
  // Keystatic renders entirely in the browser; a Suspense boundary lets the
  // build ship the shell without prerendering the client app.
  return (
    <Suspense fallback={null}>
      <Keystatic />
    </Suspense>
  );
}
