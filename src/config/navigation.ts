/**
 * Navigation trees for the site shell.
 *
 * URLs and labels come from docs/seo/keywords.md ("Top navigation" and
 * "Footer links") and DESIGN.md ## Navigation. At most 6 top-level items
 * (CLAUDE.md), plain shop-owner labels, one clear "talk to us" action.
 */

export type NavItem = { label: string; href: string };

/** Top nav: 5 plain links (keywords.md). The CTA below is separate. */
export const primaryNav: readonly NavItem[] = [
  { label: "Services", href: "/services/" },
  { label: "Industries", href: "/industries/" },
  { label: "Our work", href: "/work/" },
  { label: "About", href: "/about/" },
  { label: "Insights", href: "/insights/" },
];

/**
 * The single "talk to us" action (DESIGN.md ## Navigation / ## Components).
 * It is the one hand-off point: the free 30-minute first call is booked
 * through this form (facts.md ## The free first call). keywords.md labels the
 * button "Get a quote"; DESIGN.md calls it "Talk to us" — DESIGN.md decides.
 */
export const talkToUs: NavItem = { label: "Talk to us", href: "/get-a-quote/" };

/** Footer columns (DESIGN.md ## Navigation — Footer). */
export const footerNav: readonly { heading: string; items: readonly NavItem[] }[] = [
  {
    heading: "Services",
    items: [
      { label: "Website design", href: "/services/website-design-and-development/" },
      { label: "SEO", href: "/services/seo/" },
      { label: "POS systems", href: "/services/pos-systems/" },
      { label: "Mobile apps", href: "/services/mobile-app-development/" },
      { label: "E-commerce", href: "/services/ecommerce-websites/" },
      { label: "Custom software", href: "/services/custom-software/" },
    ],
  },
  {
    heading: "Company",
    items: [
      { label: "About", href: "/about/" },
      { label: "Our process", href: "/process/" },
      { label: "Our work", href: "/work/" },
    ],
  },
  {
    heading: "More",
    items: [
      { label: "Insights", href: "/insights/" },
      { label: "FAQ", href: "/faq/" },
    ],
  },
];

/** Legal links (DESIGN.md ## Navigation — Footer: Privacy, Terms, Cookies). */
export const legalNav: readonly NavItem[] = [
  { label: "Privacy", href: "/privacy/" },
  { label: "Terms", href: "/terms/" },
  { label: "Cookie policy", href: "/cookie-policy/" },
];
