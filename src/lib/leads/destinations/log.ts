import type { LeadDestination } from "../types";

/**
 * Fallback destination used only when no real destination is configured
 * (local dev, CI, and the production build before the owner adds the Resend /
 * Sheet env vars). It records nothing but the source page and service — never
 * personal data — so a developer can see the hand-off ran without leaking a
 * lead to a log. In production, once env vars are set, the real destinations
 * replace this (see dispatch.ts).
 */
export const logDestination: LeadDestination = {
  name: "log",
  async send(lead) {
    console.info(
      `[leads] no destination configured — enquiry from ${lead.pageUrl || "the website"} for "${lead.service}" was accepted but not delivered anywhere.`,
    );
    return { ok: true };
  },
};
