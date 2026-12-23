import type { Lead, LeadDestination } from "../types";

/**
 * Test-only destination (COMDIGIT-158.4).
 *
 * Records accepted leads in memory so the enquiry-journey e2e can read one back
 * and confirm it reached a destination with the right source page and service —
 * without ever sending to a real inbox or sheet.
 *
 * The e2e suite runs fully parallel against one shared server, so every
 * accepted submit lands here. Tests therefore look a lead up by the unique name
 * they submitted rather than trusting a single "last" slot. A small bounded
 * ring keeps memory flat.
 *
 * Wired up only by the server action when `LEADS_E2E === "1"`, which the
 * Playwright webServer sets (see playwright.config.ts) and production never
 * does. The read-back route (`/api/test/last-lead`) is gated the same way.
 */
const MAX = 100;

// The server action and the read-back route are built into separate bundles,
// so a plain module-level array would be a different instance in each. Pin the
// store to globalThis so both share one ring within the single test server.
const globalForCapture = globalThis as typeof globalThis & {
  __leadCapture?: Lead[];
};
const captured: Lead[] = (globalForCapture.__leadCapture ??= []);

export const captureDestination: LeadDestination = {
  name: "capture",
  async send(lead) {
    captured.push(lead);
    if (captured.length > MAX) captured.shift();
    return { ok: true };
  },
};

/** The most recently captured lead whose name matches, or null. */
export function findCapturedLeadByName(name: string): Lead | null {
  for (let i = captured.length - 1; i >= 0; i--) {
    if (captured[i]?.name === name) return captured[i] ?? null;
  }
  return null;
}
