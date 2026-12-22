"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { Analytics as VercelAnalytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { analyticsEnabled } from "@/lib/analytics/paths";
import { CONTACT_EVENTS, isContactEvent, trackEvent } from "@/lib/analytics/events";

/**
 * Mounts Vercel Web Analytics + Speed Insights and the one click-tracking
 * listener — on public pages only (COMDIGIT-158.3).
 *
 * Both tools are cookieless and same-origin: their scripts and beacons live
 * under `/_vercel/*`, so the strict public CSP needs no new origins and no
 * cookie banner is required (see docs/security.md).
 *
 * Click tracking is done once, here, by event delegation: contact links carry
 * `data-track` / `data-track-page` attributes (see `trackAttrs`) so the Server
 * Components that render them stay server-only. We listen for a click anywhere,
 * find the nearest `[data-track]` ancestor and fire the matching custom event.
 * The form-submit event is fired by the form itself.
 *
 * Renders nothing and attaches no listener on the content editor, a future
 * `/admin`, or the styleguide — nor anywhere off Vercel (local/CI), where the
 * `/_vercel/*` scripts do not exist (see `analyticsEnabled`).
 */
export function Analytics() {
  const pathname = usePathname();
  const active = analyticsEnabled(pathname);

  useEffect(() => {
    if (!active) return;

    function onClick(event: MouseEvent) {
      const target = event.target as Element | null;
      const el = target?.closest<HTMLElement>("[data-track]");
      if (!el) return;
      const name = el.dataset.track;
      if (!name || !isContactEvent(name)) return;
      const page = el.dataset.trackPage;
      trackEvent(name, page ? { page } : {});
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [active]);

  if (!active) return null;

  return (
    <>
      <VercelAnalytics />
      <SpeedInsights />
    </>
  );
}

// Re-exported so tests and callers have the canonical event list in one place.
export { CONTACT_EVENTS };
