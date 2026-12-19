import { z } from "zod";
import { SERVICE_VALUES, serviceLabel } from "./services";
import type { Lead } from "./types";

/**
 * Server-side validation for the contact / free-call form (COMDIGIT-158.1).
 *
 * Never trust the browser: every field is validated here, trimmed and
 * length-limited, and `< >` are rejected so no markup is ever stored or
 * forwarded. Messages are plain language for non-technical business owners.
 */

// Reject angle brackets anywhere — cheap, strict "no HTML" guard.
const noMarkup = (msg: string) =>
  z.string().refine((v) => !/[<>]/.test(v), { message: msg });

const name = noMarkup("Please remove < and > from your name.")
  .trim()
  .min(1, "Please tell us your name.")
  .max(100, "That name is too long.");

const business = noMarkup("Please remove < and > from your business name.")
  .trim()
  .min(1, "Please tell us your business name.")
  .max(120, "That business name is too long.");

const phone = noMarkup("Please remove < and > from the number.")
  .trim()
  .min(5, "Please give a phone or WhatsApp number.")
  .max(40, "That number is too long.");

// Email is optional. An empty string is allowed and becomes `undefined`.
const email = z
  .string()
  .trim()
  .max(160, "That email is too long.")
  .refine((v) => v === "" || z.email().safeParse(v).success, {
    message: "Please check your email address.",
  })
  .transform((v) => (v === "" ? undefined : v));

const service = z.enum(SERVICE_VALUES, {
  message: "Please choose what you need.",
});

const message = noMarkup("Please remove < and > from your message.")
  .trim()
  .min(1, "Please add a short message.")
  .max(2000, "Please shorten your message a little.");

const pageUrl = z.string().trim().max(300).optional();

// The checkbox posts "on" when ticked and nothing when not.
const consent = z.preprocess(
  (v) => v === "on" || v === true,
  z.literal(true, { message: "Please tick the box so we can reply to you." }),
);

export const leadInputSchema = z.object({
  name,
  business,
  phone,
  email,
  service,
  message,
  pageUrl,
  consent,
});

export type LeadInput = z.infer<typeof leadInputSchema>;

/** The raw string fields we keep so an errored form can be re-filled. */
export const KEEP_FIELDS = [
  "name",
  "business",
  "phone",
  "email",
  "service",
  "message",
] as const;

function asString(value: FormDataEntryValue | null): string {
  return typeof value === "string" ? value : "";
}

/** Validate a submitted FormData into a LeadInput (or zod errors). */
export function parseLead(formData: FormData) {
  return leadInputSchema.safeParse({
    name: asString(formData.get("name")),
    business: asString(formData.get("business")),
    phone: asString(formData.get("phone")),
    email: asString(formData.get("email")),
    service: asString(formData.get("service")),
    message: asString(formData.get("message")),
    pageUrl: asString(formData.get("pageUrl")),
    consent: formData.get("consent"),
  });
}

/** The user-entered values we echo back so an errored form isn't wiped. */
export function keptValues(formData: FormData): Record<string, string> {
  const out: Record<string, string> = {};
  for (const key of KEEP_FIELDS) {
    const v = formData.get(key);
    if (typeof v === "string") out[key] = v;
  }
  return out;
}

/** One error message per field, from a failed parse. */
export function fieldErrorsOf(
  error: z.ZodError<unknown>,
): Record<string, string> {
  const { fieldErrors } = z.flattenError(error);
  const out: Record<string, string> = {};
  for (const [field, messages] of Object.entries(fieldErrors)) {
    const list = messages as string[] | undefined;
    const first = list?.[0];
    if (first) out[field] = first;
  }
  return out;
}

/** Turn a validated input into the Lead handed to destinations. */
export function toLead(input: LeadInput): Lead {
  return {
    name: input.name,
    business: input.business,
    phone: input.phone,
    email: input.email,
    service: serviceLabel(input.service),
    message: input.message,
    pageUrl: input.pageUrl ?? "",
    submittedAt: new Date().toISOString(),
  };
}

/** A stable fingerprint used to de-duplicate rapid double submits. */
export function leadFingerprint(lead: Lead): string {
  return `${lead.name}|${lead.phone}|${lead.message}`.toLowerCase();
}
