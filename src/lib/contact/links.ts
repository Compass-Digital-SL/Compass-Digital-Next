/**
 * Contact links built from the confirmed facts in src/config/site.ts
 * (traced to docs/content/facts.md ## Contact details). Nothing here adds a
 * number or address: every link is derived from `site.contact`.
 */
import { site } from "@/config/site";

/** Digits only, as wa.me expects them (no "+", spaces or dashes). */
export function whatsappDigits(): string {
  return site.contact.whatsapp
    .replace(/^https:\/\/wa\.me\//, "")
    .replace(/\D/g, "");
}

/**
 * The short message WhatsApp pre-fills. Naming the page tells us what the
 * visitor was reading, so we can reply about the right thing.
 */
export function whatsappMessage(page?: string): string {
  const where = page?.trim();
  return where
    ? `Hi Compass Digital, I'm on your "${where}" page and I'd like to talk about my project.`
    : "Hi Compass Digital, I'd like to talk about my project.";
}

/** https://wa.me/<digits>?text=<message> */
export function whatsappHref(page?: string): string {
  return `https://wa.me/${whatsappDigits()}?text=${encodeURIComponent(whatsappMessage(page))}`;
}

/** tel: link (facts.md gives the +94… form). */
export function phoneHref(): string {
  return site.contact.phoneHref;
}

/** mailto: link to the team inbox. */
export function emailHref(): string {
  return `mailto:${site.contact.email}`;
}

/** Where the free 30-minute call is booked (facts.md: through the form; no calendar tool). */
export const FREE_CALL_HREF = "/get-a-quote/";
