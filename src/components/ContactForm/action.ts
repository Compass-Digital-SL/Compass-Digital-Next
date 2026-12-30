"use server";

import { headers } from "next/headers";
import { env } from "@/env";
import {
  parseLead,
  keptValues,
  fieldErrorsOf,
  toLead,
  leadFingerprint,
} from "@/lib/leads/schema";
import { buildDestinations, dispatchLead, type LeadConfig } from "@/lib/leads/dispatch";
import { captureDestination } from "@/lib/leads/destinations/capture";
import { rateLimit, isDuplicate, rememberLead } from "@/lib/leads/guards";
import type { DispatchResult } from "@/lib/leads/types";
import type { ContactFormState } from "./state";

/**
 * The single server action behind the contact / free-call form
 * (COMDIGIT-158.1). Order of defence:
 *   1. Honeypot — a hidden field; if filled, it's a bot: pretend success.
 *   2. Time check — a submit faster than a human could type is a bot.
 *   3. Validate with one zod schema (reject HTML, trim, length-limit).
 *   4. Rate-limit by IP.
 *   5. De-duplicate rapid double submits (send once).
 *   6. Hand the typed Lead to the one destination module.
 *
 * Bots always get the same generic success message so they learn nothing.
 * A failed real send never loses the lead silently: the visitor is shown the
 * WhatsApp / phone fallback and the failure is logged without personal data.
 */

const MIN_FILL_MS = 2500;

// Bots are told the same thing as a real success, so they can't probe.
const genericSuccess: ContactFormState = { status: "success" };

function leadConfigFromEnv(): LeadConfig {
  const config: LeadConfig = {};
  if (env.RESEND_API_KEY && env.LEAD_EMAIL_FROM && env.LEAD_EMAIL_TO) {
    config.email = {
      apiKey: env.RESEND_API_KEY,
      from: env.LEAD_EMAIL_FROM,
      to: env.LEAD_EMAIL_TO,
    };
  }
  if (env.SHEETS_WEBHOOK_URL) {
    config.sheet = {
      url: env.SHEETS_WEBHOOK_URL,
      secret: env.SHEETS_WEBHOOK_SECRET,
    };
  }
  return config;
}

export async function submitContact(
  _prev: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  // 1. Honeypot: a hidden field real people never see or fill.
  const honeypot = formData.get("company_website");
  if (typeof honeypot === "string" && honeypot.trim() !== "") {
    return genericSuccess;
  }

  // 2. Time check: only when present (a no-JS submit has no start time, so we
  //    never penalise those visitors). Too fast = a script, not a person.
  const startedRaw = formData.get("startedAt");
  if (typeof startedRaw === "string" && startedRaw !== "") {
    const started = Number(startedRaw);
    if (Number.isFinite(started) && Date.now() - started < MIN_FILL_MS) {
      return genericSuccess;
    }
  }

  // 3. Validate.
  const parsed = parseLead(formData);
  if (!parsed.success) {
    return {
      status: "error",
      fieldErrors: fieldErrorsOf(parsed.error),
      values: keptValues(formData),
    };
  }

  // 4. Rate-limit by IP.
  const h = await headers();
  const ip =
    (h.get("x-forwarded-for") ?? "").split(",")[0]?.trim() ||
    h.get("x-real-ip") ||
    "unknown";
  if (!rateLimit(`contact:${ip}`)) {
    return {
      status: "error",
      formError:
        "You've sent a few messages already. Please try again in a little while, or reach us on WhatsApp at +94 76 365 1998.",
      values: keptValues(formData),
    };
  }

  const lead = toLead(parsed.data);
  const fingerprint = leadFingerprint(lead);

  // 5. De-duplicate: a double submit within a minute is one lead, not two.
  //    This is a pure check; the lead is only remembered after it is delivered
  //    (below), so a retry after a failed send is not mistaken for a duplicate
  //    (COMDIGIT-159 B1).
  if (isDuplicate(fingerprint)) {
    return genericSuccess;
  }

  // 6. Hand off to the destination module.
  //
  // Test-only hook (LEADS_E2E; set only by the Playwright webServer, never in
  // production — see playwright.config.ts). fail@contact.test forces every
  // send to fail so the e2e can exercise the fallback; otherwise a capture
  // destination records the accepted lead so the enquiry-journey e2e can read
  // it back (/api/test/last-lead) and confirm the right page and service.
  const e2e = process.env.LEADS_E2E === "1";

  let result: DispatchResult;
  if (e2e && lead.email === "fail@contact.test") {
    result = { ok: false, results: [] };
  } else if (e2e) {
    result = await dispatchLead(lead, [captureDestination]);
  } else {
    const destinations = buildDestinations(leadConfigFromEnv());
    // In production a real destination must be configured. With none set, the
    // log-only fallback would tell the visitor "thank you" while the enquiry
    // reaches no one (COMDIGIT-159 B2) — so show the WhatsApp / phone fallback
    // instead. In dev / CI the log fallback is fine and keeps the form working.
    if (destinations.length === 0 && process.env.NODE_ENV === "production") {
      console.error(
        `[leads] no delivery destination configured (page=${lead.pageUrl || "?"})`,
      );
      return {
        status: "error",
        formError:
          "Sorry — we couldn't send your message just now. Please WhatsApp or call us on +94 76 365 1998 and we'll pick it up straight away.",
        values: keptValues(formData),
      };
    }
    result = await dispatchLead(lead, destinations);
  }

  if (!result.ok) {
    // No personal data in logs — just which page and that every send failed.
    const failed = result.results.map((r) => r.destination).join(",") || "all";
    console.error(
      `[leads] delivery failed (page=${lead.pageUrl || "?"}, destinations=${failed})`,
    );
    return {
      status: "error",
      formError:
        "Sorry — something went wrong sending your message. Please WhatsApp or call us on +94 76 365 1998 and we'll pick it up straight away.",
      values: keptValues(formData),
    };
  }

  // Delivered: remember it so an identical double submit within the minute is
  // de-duplicated. Only now, never before the send (COMDIGIT-159 B1).
  rememberLead(fingerprint);
  return { status: "success" };
}
