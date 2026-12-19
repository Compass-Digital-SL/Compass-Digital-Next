/**
 * The lead hand-off contract (COMDIGIT-158.1).
 *
 * A validated enquiry becomes a `Lead`. The form server action passes that one
 * typed object to every `LeadDestination`. Adding a CRM later means writing a
 * new destination that implements this interface and enabling it with an env
 * var — no change to the form, the pages or the validation. See
 * docs/leads/HANDOFF.md.
 */

/** A validated enquiry, ready to hand off. No secrets, no raw form data. */
export type Lead = {
  /** The person's name. */
  name: string;
  /** Their business name. */
  business: string;
  /** Phone or WhatsApp number (the primary way we reply). */
  phone: string;
  /** Email, if they gave one. */
  email?: string;
  /** The service they're after, as a human-readable label. */
  service: string;
  /** Their message. */
  message: string;
  /** The site path the enquiry was sent from, e.g. "/contact/". */
  pageUrl: string;
  /** When the enquiry was accepted, ISO 8601. */
  submittedAt: string;
};

/** The outcome of sending one lead to one destination. */
export type LeadSendResult =
  | { ok: true }
  | { ok: false; error: string };

/**
 * One place a lead can be delivered (team email, a Google Sheet, a future CRM).
 * Implementations must never throw: catch their own errors and return
 * `{ ok: false, error }` so one broken destination can't lose the lead for the
 * others. `error` must not contain personal data — it is for logs.
 */
export interface LeadDestination {
  /** Short, stable id used in logs and results, e.g. "email". */
  readonly name: string;
  send(lead: Lead): Promise<LeadSendResult>;
}

/** The aggregate result of fanning one lead out to every destination. */
export type DispatchResult = {
  /** True when at least one destination accepted the lead (it's not lost). */
  ok: boolean;
  results: { destination: string; result: LeadSendResult }[];
};
