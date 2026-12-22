/**
 * Typed analytics events for contact actions (COMDIGIT-158.3).
 *
 * `trackEvent` sends a Vercel Web Analytics custom event. It is a safe no-op
 * until the Analytics component is mounted (public pages only) and when running
 * off Vercel, so it can be called from anywhere without guards.
 *
 * Contact links carry `data-track` attributes (see `trackAttrs`) so the one
 * click listener in the Analytics component can fire these events without
 * turning Server Components into Client Components. Wire analytics here only.
 */
import { track } from "@vercel/analytics";

export const CONTACT_EVENTS = [
  "contact_form_submit",
  "whatsapp_click",
  "call_click",
  "email_click",
  "free_call_click",
] as const;

export type ContactEvent = (typeof CONTACT_EVENTS)[number];

export type ContactEventProps = { page?: string };

/** Narrows an arbitrary string (e.g. a `data-track` value) to a ContactEvent. */
export function isContactEvent(value: string): value is ContactEvent {
  return (CONTACT_EVENTS as readonly string[]).includes(value);
}

export function trackEvent(
  name: ContactEvent,
  props: ContactEventProps = {},
): void {
  // `track` only emits in the browser on a page where Analytics is mounted;
  // elsewhere it is a no-op, so no environment check is needed here.
  track(name, { ...props });
}

/** Data attributes that mark a link for click tracking. */
export function trackAttrs(name: ContactEvent, page?: string) {
  return {
    "data-track": name,
    ...(page ? { "data-track-page": page } : {}),
  } as const;
}
