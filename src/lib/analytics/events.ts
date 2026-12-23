/**
 * Typed analytics events for contact actions.
 *
 * Analytics is not set up yet (that is step 158.3), so `trackEvent` is a
 * no-op. Links carry `data-track` attributes (see `trackAttrs`) so 158.3 can
 * listen for clicks in one place without turning Server Components into
 * Client Components. When 158.3 adds analytics, wire it up here only.
 */
export type ContactEvent =
  | "contact_form_submit"
  | "whatsapp_click"
  | "call_click"
  | "email_click"
  | "free_call_click";

export type ContactEventProps = { page?: string };

export function trackEvent(
  name: ContactEvent,
  props: ContactEventProps = {},
): void {
  // Intentionally empty until 158.3 chooses the analytics tool.
  void name;
  void props;
}

/** Data attributes that mark a link for click tracking. */
export function trackAttrs(name: ContactEvent, page?: string) {
  return {
    "data-track": name,
    ...(page ? { "data-track-page": page } : {}),
  } as const;
}
