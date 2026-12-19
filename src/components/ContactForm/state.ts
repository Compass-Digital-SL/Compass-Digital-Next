/**
 * Shared state for the contact form server action and client component
 * (COMDIGIT-158.1). Kept in its own file (no server imports) so both the
 * "use server" action and the "use client" form can import it.
 */
export type ContactFormState = {
  status: "idle" | "success" | "error";
  /** One message per field, keyed by field name. */
  fieldErrors?: Record<string, string>;
  /** A form-level error (rate limit, failed send). */
  formError?: string;
  /** The user's entered values, echoed back so an errored form isn't wiped. */
  values?: Record<string, string>;
};

export const initialContactState: ContactFormState = { status: "idle" };
