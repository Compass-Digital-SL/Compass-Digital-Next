import type { Metadata } from "next";
import {
  Container,
  Section,
  Heading,
  Text,
  Button,
  Link,
  Field,
  Input,
  Textarea,
  Select,
} from "@/components/ui";
import s from "./page.module.css";

/**
 * Get a quote page (154.4). Static Server Component built word for word from
 * the approved copy in docs/content/pages/get-a-quote.md. Tokens and base
 * components only; no motion, no Client Component.
 *
 * Form UI only: the form is not wired to anything yet — task 158.1 connects it
 * to the lead hand-off. The <form> has no action, so it stays static and the
 * page prerenders. Link-based prefill (service/industry) also comes with 158.1.
 */
export const metadata: Metadata = {
  title: "Get a Free Quote | Compass Digital",
  description:
    "Tell us what you need and get a free, no-obligation quote, websites, SEO, POS, apps, e-commerce and custom software. We reply within one working day.",
  alternates: { canonical: "/get-a-quote/" },
};

const WHATSAPP = "https://wa.me/94763651998";

const steps = [
  {
    title: "You tell us what you need.",
    body: "The form below, or a quick WhatsApp message.",
  },
  {
    title: "We talk it through.",
    body: "A free 30-minute call to understand your business.",
  },
  {
    title: "You get a fixed quote.",
    body: "Clear pricing before any work starts. No surprises.",
  },
] as const;

const serviceOptions = [
  { value: "", label: "Choose a service" },
  { value: "website", label: "Website" },
  { value: "seo", label: "SEO" },
  { value: "pos", label: "POS system" },
  { value: "app", label: "Mobile app" },
  { value: "ecommerce", label: "E-commerce" },
  { value: "custom-software", label: "Custom software" },
  { value: "not-sure", label: "Not sure yet" },
] as const;

const industryOptions = [
  { value: "", label: "Prefer not to say" },
  { value: "retail-shops", label: "Retail shop" },
  { value: "restaurants-and-cafes", label: "Restaurant or café" },
  { value: "travel-and-tourism", label: "Travel & tourism" },
  { value: "ecommerce-brands", label: "E-commerce brand" },
  { value: "corporates-and-smes", label: "Corporate or SME" },
] as const;

export default function GetAQuote() {
  return (
    <>
      {/* Hero */}
      <Section aria-labelledby="hero-title">
        <Container>
          <div className={s.hero}>
            <Heading level={1} id="hero-title">
              Tell us where you want to go.
            </Heading>
            <Text variant="lead" muted className={s.heroSub}>
              Tell us what you need and get a free, fixed quote, no obligation.
              It starts with a free 30-minute call, and we reply within one
              working day.
            </Text>
          </div>
        </Container>
      </Section>

      {/* What happens next */}
      <Section surface="tile" aria-labelledby="next-title">
        <Container>
          <div className={s.sectionHead}>
            <Heading level={2} id="next-title">
              What happens next
            </Heading>
          </div>
          <ol className={s.steps}>
            {steps.map((step, i) => (
              <li key={step.title} className={s.step}>
                <span className={s.stepNum} aria-hidden="true">
                  {i + 1}
                </span>
                <div className={s.stepBody}>
                  <Text className={s.stepTitle}>{step.title}</Text>
                  <Text muted>{step.body}</Text>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {/* The form + contact aside */}
      <Section aria-labelledby="form-title">
        <Container>
          <div className={s.layout}>
            {/* Form UI only (158.1 connects it) */}
            <div className={s.formCol}>
              <div className={s.sectionHead}>
                <Heading level={2} id="form-title">
                  Tell us what you need
                </Heading>
              </div>
              <form className={s.form} noValidate>
                <Field id="name" label="Your name" required>
                  {(props) => (
                    <Input
                      {...props}
                      name="name"
                      type="text"
                      autoComplete="name"
                    />
                  )}
                </Field>

                <Field
                  id="contact"
                  label="Email or phone"
                  required
                  hint="A WhatsApp number is welcome."
                >
                  {(props) => (
                    <Input {...props} name="contact" type="text" />
                  )}
                </Field>

                <Field id="service" label="What are you interested in?">
                  {(props) => (
                    <Select {...props} name="service" defaultValue="">
                      {serviceOptions.map((option) => (
                        <option
                          key={option.value || "placeholder"}
                          value={option.value}
                          disabled={option.value === ""}
                        >
                          {option.label}
                        </option>
                      ))}
                    </Select>
                  )}
                </Field>

                <Field id="industry" label="Your industry (optional)">
                  {(props) => (
                    <Select {...props} name="industry" defaultValue="">
                      {industryOptions.map((option) => (
                        <option key={option.value || "none"} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </Select>
                  )}
                </Field>

                <Field
                  id="message"
                  label="Your message (optional)"
                  hint="A short note about what you need."
                >
                  {(props) => <Textarea {...props} name="message" />}
                </Field>

                <div className={s.submitRow}>
                  <Button type="submit">Get my free quote</Button>
                </div>
              </form>
            </div>

            {/* Prefer to talk now + reassurance */}
            <aside className={s.aside} aria-labelledby="talk-title">
              <Heading level={2} size="h4" id="talk-title">
                Prefer to talk now?
              </Heading>
              <ul className={s.contactList}>
                <li>
                  <Text as="span" className={s.contactLabel}>
                    WhatsApp
                  </Text>
                  <Link
                    href={WHATSAPP}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp +94 76 365 1998 (opens in a new tab)"
                  >
                    +94 76 365 1998
                  </Link>
                </li>
                <li>
                  <Text as="span" className={s.contactLabel}>
                    Phone
                  </Text>
                  <Link href="tel:+94763651998" aria-label="Call +94 76 365 1998">
                    +94 76 365 1998
                  </Link>
                </li>
                <li>
                  <Text as="span" className={s.contactLabel}>
                    Email
                  </Text>
                  <Link
                    href="mailto:info@compassdigital.space"
                    aria-label="Email info@compassdigital.space"
                  >
                    info@compassdigital.space
                  </Link>
                </li>
              </ul>
              <Text muted className={s.reassurance}>
                Free, no obligation, and your details go to us, not a sales
                list. We reply within one working day.
              </Text>
            </aside>
          </div>
        </Container>
      </Section>
    </>
  );
}
