"use client";

import { useActionState, useEffect, useId, useRef } from "react";
import {
  Field,
  Input,
  Textarea,
  Select,
  Checkbox,
  Button,
  Link,
  Heading,
  Text,
  ErrorMessage,
} from "@/components/ui";
import { SERVICES, isService } from "@/lib/leads/services";
import { submitContact } from "./action";
import { initialContactState } from "./state";
import s from "./ContactForm.module.css";
import { site } from "@/config/site";
import { phoneHref, whatsappHref } from "@/lib/contact/links";
import { trackEvent } from "@/lib/analytics/events";

const WHATSAPP = whatsappHref("Contact form");
const PHONE_DISPLAY = site.contact.phoneDisplay;

type ContactFormProps = {
  /** The site path this form sits on, stored with the lead, e.g. "/contact/". */
  pageUrl: string;
  /** Submit button text. */
  submitLabel?: string;
};

/**
 * The one contact / free-call form (COMDIGIT-158.1), used on /contact/ and
 * /get-a-quote/. A Client Component so errors and the success message appear
 * without a reload, but it degrades fully: the <form> posts to the server
 * action with JavaScript off and the server re-renders this component with the
 * result (progressive enhancement via useActionState).
 */
export function ContactForm({
  pageUrl,
  submitLabel = "Send message",
}: ContactFormProps) {
  const [state, formAction, pending] = useActionState(
    submitContact,
    initialContactState,
  );
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const formErrorRef = useRef<HTMLParagraphElement>(null);

  const id = (field: string) => `${uid}-${field}`;
  const serviceId = id("service");
  const consentErrorId = id("consent-error");

  // On mount: set the bot time-check start (empty with no JS, which we allow),
  // and pre-select a service from a link like /get-a-quote/?service=seo.
  useEffect(() => {
    const started = document.getElementById(
      id("startedAt"),
    ) as HTMLInputElement | null;
    if (started && !started.value) started.value = String(Date.now());

    const q = new URLSearchParams(window.location.search).get("service");
    if (q && isService(q)) {
      const select = document.getElementById(
        serviceId,
      ) as HTMLSelectElement | null;
      if (select && !select.value) select.value = q;
    }
    // id() is derived from the stable uid, so this runs once on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [uid]);

  // Move focus when the result comes back, so keyboard and screen-reader users
  // are taken to the success message or the first problem, not left behind.
  useEffect(() => {
    if (state.status === "success") {
      trackEvent("contact_form_submit", { page: pageUrl });
      successRef.current?.focus();
    } else if (state.status === "error") {
      const firstInvalid = formRef.current?.querySelector<HTMLElement>(
        '[aria-invalid="true"]',
      );
      (firstInvalid ?? formErrorRef.current)?.focus();
    }
  }, [state, pageUrl]);

  if (state.status === "success") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        className={s.success}
        role="status"
        aria-live="polite"
      >
        <Heading level={2} size="h4">
          Thank you. Your message is on its way.
        </Heading>
        <Text muted>
          We&rsquo;ve received your enquiry and will reply within one working
          day. Prefer to talk sooner? Message us on WhatsApp.
        </Text>
        <div className={s.successActions}>
          <Link
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Message us on WhatsApp (opens in a new tab)"
          >
            WhatsApp {PHONE_DISPLAY}
          </Link>
          <Link href={phoneHref()} aria-label={`Call ${PHONE_DISPLAY}`}>
            Call {PHONE_DISPLAY}
          </Link>
        </div>
      </div>
    );
  }

  const values = state.values ?? {};
  const errors = state.fieldErrors ?? {};

  return (
    <form
      ref={formRef}
      action={formAction}
      className={s.form}
      noValidate
      aria-busy={pending}
    >
      {state.formError && (
        <p ref={formErrorRef} tabIndex={-1} className={s.formError} role="alert">
          {state.formError}{" "}
          <Link
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Message us on WhatsApp (opens in a new tab)"
          >
            Message us on WhatsApp
          </Link>
        </p>
      )}

      {/* Honeypot: present in the DOM for bots, fully inert for people and AT. */}
      <div className={s.hp} aria-hidden="true" inert>
        <label htmlFor={id("company_website")}>
          Company website (leave this blank)
        </label>
        <input
          id={id("company_website")}
          name="company_website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <input type="hidden" name="pageUrl" value={pageUrl} />
      <input type="hidden" id={id("startedAt")} name="startedAt" />

      <Field id={id("name")} label="Your name" required error={errors.name}>
        {(props) => (
          <Input
            {...props}
            name="name"
            type="text"
            autoComplete="name"
            aria-required="true"
            defaultValue={values.name ?? ""}
          />
        )}
      </Field>

      <Field
        id={id("business")}
        label="Business name"
        required
        error={errors.business}
      >
        {(props) => (
          <Input
            {...props}
            name="business"
            type="text"
            autoComplete="organization"
            aria-required="true"
            defaultValue={values.business ?? ""}
          />
        )}
      </Field>

      <Field
        id={id("phone")}
        label="Phone or WhatsApp number"
        required
        hint={errors.phone ? undefined : "This is how we\u2019ll reply fastest."}
        error={errors.phone}
      >
        {(props) => (
          <Input
            {...props}
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            aria-required="true"
            defaultValue={values.phone ?? ""}
          />
        )}
      </Field>

      <Field
        id={id("email")}
        label="Email (optional)"
        hint={errors.email ? undefined : "Add an email if you\u2019d like a written reply too."}
        error={errors.email}
      >
        {(props) => (
          <Input
            {...props}
            name="email"
            type="email"
            autoComplete="email"
            spellCheck={false}
            defaultValue={values.email ?? ""}
          />
        )}
      </Field>

      <Field
        id={serviceId}
        label="What do you need?"
        required
        error={errors.service}
      >
        {(props) => (
          <Select
            {...props}
            name="service"
            aria-required="true"
            defaultValue={values.service ?? ""}
          >
            <option value="">Choose a service</option>
            {SERVICES.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
        )}
      </Field>

      <Field
        id={id("message")}
        label="Your message"
        required
        hint={errors.message ? undefined : "A short note about what you\u2019re after is plenty."}
        error={errors.message}
      >
        {(props) => (
          <Textarea
            {...props}
            name="message"
            aria-required="true"
            defaultValue={values.message ?? ""}
          />
        )}
      </Field>

      <div className={s.consent}>
        <Checkbox
          id={id("consent")}
          name="consent"
          aria-required="true"
          required
          aria-invalid={errors.consent ? true : undefined}
          aria-describedby={errors.consent ? consentErrorId : undefined}
          label="I agree to Compass Digital using these details to reply to my enquiry."
        />
        {errors.consent && (
          <ErrorMessage id={consentErrorId}>{errors.consent}</ErrorMessage>
        )}
      </div>

      <div className={s.submitRow}>
        <Button type="submit" disabled={pending}>
          {pending ? "Sending…" : submitLabel}
        </Button>
        <Text as="p" muted className={s.privacy}>
          We only use your details to reply to you. See our{" "}
          <Link href="/privacy/">privacy policy</Link>.
        </Text>
      </div>
    </form>
  );
}
