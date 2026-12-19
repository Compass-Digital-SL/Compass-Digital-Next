/**
 * The services a visitor can pick on the contact / free-call form.
 *
 * Plain data, deliberately free of any server-only or `zod` import so this file
 * is safe to pull into the client ContactForm without dragging validation code
 * into the browser bundle. The values match the service page slugs in
 * src/app/(site)/services/* so a link like /get-a-quote/?service=seo can
 * pre-select the right option. Labels follow docs/content/facts.md
 * (the six services, confirmed by Harsha 2026-12-16) plus a "Not sure yet".
 */
export type ServiceOption = { value: string; label: string };

export const SERVICES: readonly ServiceOption[] = [
  { value: "website-design-and-development", label: "Website design & development" },
  { value: "seo", label: "SEO" },
  { value: "pos-systems", label: "POS systems" },
  { value: "mobile-app-development", label: "Mobile app development" },
  { value: "ecommerce-websites", label: "E-commerce website" },
  { value: "custom-software", label: "Custom software" },
  { value: "not-sure", label: "Not sure yet" },
] as const;

/** The allowed service values, as a tuple for zod's enum. */
export const SERVICE_VALUES = SERVICES.map((s) => s.value) as [string, ...string[]];

/** True when `value` is one of the known service options. */
export function isService(value: string): boolean {
  return SERVICES.some((s) => s.value === value);
}

/** The human-readable label for a service value (falls back to the value). */
export function serviceLabel(value: string): string {
  return SERVICES.find((s) => s.value === value)?.label ?? value;
}
