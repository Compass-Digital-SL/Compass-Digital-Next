"use client";

import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

/**
 * The two Vercel components, kept in their own file so the Analytics wrapper
 * can load them lazily, in a separate chunk, after the page has rendered.
 * Importing them statically put about 1.6 KB of extra JavaScript into every
 * public page's first load and broke the Lighthouse script-size budget.
 */
export default function VercelScripts() {
  return (
    <>
      <Analytics />
      <SpeedInsights />
    </>
  );
}
