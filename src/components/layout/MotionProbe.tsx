"use client";

import { useEffect } from "react";

const KEY = "cd-motion";

/**
 * EXPERIMENTAL — opt-in motion trial (not shipped on by default).
 *
 * Adds `data-motion="on"` to <html> so the gated scroll/entrance motion in
 * globals.css can run, but ONLY when the visitor opts in with `?motion=on`
 * (persisted) — `?motion=off` turns it back off. With no flag the site behaves
 * exactly as before. This is here so the motion can be tried on a live preview
 * and removed or promoted once confirmed; see docs note + DESIGN.md ## Open.
 *
 * Renders nothing. Client-only, no effect on first paint or SSR output, so it
 * adds no layout shift and a negligible amount of JS.
 */
export function MotionProbe() {
  useEffect(() => {
    const root = document.documentElement;
    let on = false;
    try {
      const q = new URLSearchParams(window.location.search).get("motion");
      if (q === "on") {
        localStorage.setItem(KEY, "on");
        on = true;
      } else if (q === "off") {
        localStorage.removeItem(KEY);
        on = false;
      } else {
        on = localStorage.getItem(KEY) === "on";
      }
    } catch {
      /* storage/URL unavailable — leave motion off */
    }
    if (on) root.setAttribute("data-motion", "on");
    else root.removeAttribute("data-motion");
  }, []);

  return null;
}
