import { absoluteUrl } from "./metadata";

/**
 * Breadcrumb trails for JSON-LD BreadcrumbList (COMDIGIT-157.2).
 *
 * A trail is derived from the page's canonical path so every inner page can
 * declare its place in the hierarchy with one line. Labels come from this map
 * (short, human versions of the url-map titles); a content entry passes its own
 * title as `leafLabel` since its slug is not in the map.
 *
 * Pure and dependency-light so it can be unit-tested and imported from a Server
 * Component.
 */

export type Crumb = { name: string; url: string };

/** Short label for each known path segment. Home is added as the first crumb. */
const SEGMENT_LABELS: Record<string, string> = {
  services: "Services",
  "website-design-and-development": "Website Design & Development",
  seo: "SEO",
  "pos-systems": "POS Systems",
  "mobile-app-development": "Mobile App Development",
  "ecommerce-websites": "Ecommerce Websites",
  "custom-software": "Custom Software",
  industries: "Industries",
  "retail-shops": "Retail Shops",
  "restaurants-and-cafes": "Restaurants & Cafés",
  "travel-and-tourism": "Travel & Tourism",
  "ecommerce-brands": "Ecommerce Brands",
  "corporates-and-smes": "Corporates & SMEs",
  work: "Our Work",
  about: "About",
  process: "Our Process",
  faq: "FAQ",
  insights: "Insights",
  contact: "Contact",
  "get-a-quote": "Get a Quote",
};

/** Turn an unknown slug into a readable label ("ceylonprive-travels" → "Ceylonprive Travels"). */
function humanize(segment: string): string {
  return segment
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

/**
 * Build the breadcrumb trail for a canonical path (with or without a trailing
 * slash). Always starts at Home. The last segment may be overridden with
 * `leafLabel` (used by insight/case-study pages, whose slug has no map entry).
 * Returns an empty array for the home page, which has no breadcrumb.
 */
export function breadcrumbTrail(path: string, leafLabel?: string): Crumb[] {
  const segments = path.split("/").filter(Boolean);
  if (segments.length === 0) return [];

  const crumbs: Crumb[] = [{ name: "Home", url: absoluteUrl("/") }];
  let acc = "";
  segments.forEach((segment, index) => {
    acc += `/${segment}`;
    const isLast = index === segments.length - 1;
    const label =
      isLast && leafLabel
        ? leafLabel
        : (SEGMENT_LABELS[segment] ?? humanize(segment));
    crumbs.push({ name: label, url: absoluteUrl(`${acc}/`) });
  });
  return crumbs;
}
