/**
 * Site-wide facts used by the shell (header, footer, metadata).
 *
 * Every value here is traced to docs/content/facts.md — the only source of
 * facts (CLAUDE.md hard rule). Do not add a contact detail, number or name
 * that is not confirmed there.
 */

export const site = {
  /** Company name (facts.md ## Company). */
  name: "Compass Digital",

  /** Confirmed contact (facts.md ## Contact details, Harsha 2026-12-16). */
  contact: {
    /** Human-readable phone. */
    phoneDisplay: "+94 76 365 1998",
    /** tel: href form. */
    phoneHref: "tel:+94763651998",
    /** WhatsApp chat link (same number). */
    whatsapp: "https://wa.me/94763651998",
    email: "info@compassdigital.space",
    /** No public street address (facts.md: "Worldwide, remotely"). */
    address: null as string | null,
  },

  /** Confirmed social links (facts.md ## Social links, Harsha 2026-12-16). */
  social: [
    { label: "Facebook", href: "https://www.facebook.com/compassdigital" },
    { label: "Instagram", href: "https://www.instagram.com/compassdigital" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/compassdigital" },
  ],
} as const;
