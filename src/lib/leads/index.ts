/**
 * Lead hand-off module (COMDIGIT-158.1). Server-side barrel.
 *
 * The client ContactForm imports `./services` directly (plain data, no zod);
 * everything here is for server code — the form's server action. See
 * docs/leads/HANDOFF.md for the whole picture and how to add a CRM later.
 */
export type {
  Lead,
  LeadDestination,
  LeadSendResult,
  DispatchResult,
} from "./types";
export {
  leadInputSchema,
  parseLead,
  keptValues,
  fieldErrorsOf,
  toLead,
  leadFingerprint,
  KEEP_FIELDS,
  type LeadInput,
} from "./schema";
export {
  buildDestinations,
  dispatchLead,
  type LeadConfig,
} from "./dispatch";
export { rateLimit, isDuplicate, __resetGuards, GUARD_LIMITS } from "./guards";
export {
  SERVICES,
  SERVICE_VALUES,
  isService,
  serviceLabel,
  type ServiceOption,
} from "./services";
