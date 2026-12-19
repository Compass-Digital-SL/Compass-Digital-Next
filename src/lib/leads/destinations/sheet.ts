import type { LeadDestination } from "../types";

/**
 * Google Sheet destination (COMDIGIT-158.1), the second of the two chosen in
 * docs/admin/DECISIONS.md (Q4). Posts the lead as JSON to a Google Apps Script
 * web-app URL that appends a row to the team's sheet. Using an Apps Script
 * webhook keeps this a plain `fetch` — no `googleapis` dependency and no Google
 * service-account private key stored in the repo or env. An optional shared
 * secret lets the Apps Script reject anything that isn't from us. See
 * docs/leads/HANDOFF.md for the Apps Script to paste into the sheet.
 */
export type SheetConfig = {
  /** The Apps Script web-app URL (SHEETS_WEBHOOK_URL). */
  url: string;
  /** Optional shared secret the Apps Script checks (SHEETS_WEBHOOK_SECRET). */
  secret?: string;
};

export function createSheetDestination(config: SheetConfig): LeadDestination {
  return {
    name: "sheet",
    async send(lead) {
      try {
        const res = await fetch(config.url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...(config.secret ? { secret: config.secret } : {}),
            lead,
          }),
          redirect: "follow",
        });
        if (!res.ok) return { ok: false, error: `sheet_http_${res.status}` };
        return { ok: true };
      } catch {
        return { ok: false, error: "sheet_network_error" };
      }
    },
  };
}
