import { ButtonLink } from "@/components/ui";
import { site } from "@/config/site";
import {
  FREE_CALL_HREF,
  emailHref,
  phoneHref,
  whatsappHref,
} from "@/lib/contact/links";
import { trackAttrs } from "@/lib/analytics/events";

export type ContactAction = "freeCall" | "whatsapp" | "call" | "email";

type ContactActionsProps = {
  /** Page name, used in the WhatsApp message and for click tracking. */
  page: string;
  /** Which buttons to show, in order. Default: free call, then WhatsApp. */
  actions?: readonly ContactAction[];
  /** Visible label of the free-call button. One name site-wide: "Talk to us". */
  freeCallLabel?: string;
  /** Visible label of the WhatsApp button (pages keep their approved copy). */
  whatsappLabel?: string;
  /** Buttons sit on a black stage. */
  onStage?: boolean;
  /** Red dot on the free-call button. */
  dot?: boolean;
};

/**
 * The contact buttons used at the end of pages and in heroes: the free
 * 30-minute call (booked through the quote form), WhatsApp with a pre-filled
 * message naming the page, tap-to-call and email. Numbers come only from
 * src/config/site.ts (facts.md). Server Component: no client JavaScript.
 *
 * Renders the buttons only; the page keeps its own wrapper for layout.
 */
export function ContactActions({
  page,
  actions = ["freeCall", "whatsapp"],
  freeCallLabel = "Talk to us",
  whatsappLabel = "Message us on WhatsApp",
  onStage = false,
  dot = false,
}: ContactActionsProps) {
  return (
    <>
      {actions.map((action, i) => {
        const variant = i === 0 ? "primary" : "secondary";
        switch (action) {
          case "freeCall":
            return (
              <ButtonLink
                key={action}
                href={FREE_CALL_HREF}
                variant={variant}
                onStage={onStage}
                dot={dot}
                {...trackAttrs("free_call_click", page)}
              >
                {freeCallLabel}
              </ButtonLink>
            );
          case "whatsapp":
            return (
              <ButtonLink
                key={action}
                href={whatsappHref(page === "Home" ? undefined : page)}
                variant={variant}
                onStage={onStage}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${whatsappLabel} (opens in a new tab)`}
                {...trackAttrs("whatsapp_click", page)}
              >
                {whatsappLabel}
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path
                    d="M5 11 11 5M6 5h5v5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </ButtonLink>
            );
          case "call":
            return (
              <ButtonLink
                key={action}
                href={phoneHref()}
                variant={variant}
                onStage={onStage}
                aria-label={`Call us on ${site.contact.phoneDisplay}`}
                {...trackAttrs("call_click", page)}
              >
                Call {site.contact.phoneDisplay}
              </ButtonLink>
            );
          case "email":
            return (
              <ButtonLink
                key={action}
                href={emailHref()}
                variant={variant}
                onStage={onStage}
                aria-label={`Email us at ${site.contact.email}`}
                {...trackAttrs("email_click", page)}
              >
                Email us
              </ButtonLink>
            );
        }
      })}
    </>
  );
}
