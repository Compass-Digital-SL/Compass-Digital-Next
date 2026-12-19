import type { DispatchResult, Lead, LeadDestination } from "./types";
import { createEmailDestination, type EmailConfig } from "./destinations/email";
import { createSheetDestination, type SheetConfig } from "./destinations/sheet";
import { logDestination } from "./destinations/log";

/**
 * The single lead hand-off point (COMDIGIT-158.1).
 *
 * `buildDestinations` turns the configured env into the destinations chosen in
 * docs/admin/DECISIONS.md (email + Google Sheet). `dispatchLead` fans one lead
 * out to every destination in parallel and never throws. A lead counts as not
 * lost if ANY destination accepts it; the caller logs partial failures.
 *
 * Both functions are pure (no env, no I/O of their own beyond the destinations
 * passed in), so they are unit-tested with a fake destination. The server
 * action reads env and calls `buildDestinations`.
 */
export type LeadConfig = {
  email?: EmailConfig;
  sheet?: SheetConfig;
};

export function buildDestinations(config: LeadConfig): LeadDestination[] {
  const destinations: LeadDestination[] = [];
  if (config.email) destinations.push(createEmailDestination(config.email));
  if (config.sheet) destinations.push(createSheetDestination(config.sheet));
  return destinations;
}

export async function dispatchLead(
  lead: Lead,
  destinations: LeadDestination[],
): Promise<DispatchResult> {
  // With nothing configured, fall back to the log destination so the form still
  // works (dev / CI / pre-launch) instead of telling the visitor it failed.
  const active = destinations.length > 0 ? destinations : [logDestination];

  const results = await Promise.all(
    active.map(async (destination) => ({
      destination: destination.name,
      result: await destination.send(lead),
    })),
  );

  return { ok: results.some((r) => r.result.ok), results };
}
