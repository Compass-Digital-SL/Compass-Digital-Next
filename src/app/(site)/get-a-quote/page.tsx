import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import { PageSchema } from "@/components/JsonLd";
import {
  Container,
  Section,
  Heading,
  Text,
  Link,
} from "@/components/ui";
import { emailHref, phoneHref, whatsappHref } from "@/lib/contact/links";
import { trackAttrs } from "@/lib/analytics/events";
import { ContactForm } from "@/components/ContactForm";
import s from "./page.module.css";

/**
 * Get a quote / free-call page (154.4, form wired in 158.1). Static Server
 * Component; the shared <ContactForm> (a Client Component) posts to the lead
 * hand-off server action and degrades to a plain form POST without JavaScript.
 * A link like /get-a-quote/?service=seo pre-selects that service in the form.
 */
export const metadata: Metadata = pageMetadata({
  title: "Get a Free Quote | Compass Digital",
  description: "Tell us what you need and get a free, no-obligation quote, websites, SEO, POS, apps, e-commerce and custom software. We reply within one working day.",
  path: "/get-a-quote/",
  brandInTitle: true,
});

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

export default function GetAQuote() {
  return (
    <>
      <PageSchema path="/get-a-quote/" />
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
              <ContactForm
                pageUrl="/get-a-quote/"
                submitLabel="Get my free quote"
              />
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
                    href={whatsappHref("Get a quote")}
                    {...trackAttrs("whatsapp_click", "Get a quote")}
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
                  <Link href={phoneHref()} {...trackAttrs("call_click", "Get a quote")} aria-label="Call +94 76 365 1998">
                    +94 76 365 1998
                  </Link>
                </li>
                <li>
                  <Text as="span" className={s.contactLabel}>
                    Email
                  </Text>
                  <Link
                    href={emailHref()}
                    {...trackAttrs("email_click", "Get a quote")}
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
