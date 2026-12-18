import type { Metadata } from "next";
import {
  Container,
  Section,
  Heading,
  Text,
  Button,
  ButtonLink,
  Link,
  Field,
  Input,
  Textarea,
} from "@/components/ui";
import s from "./page.module.css";

/**
 * Contact page (154.4). Static Server Component built word for word from the
 * approved copy in docs/content/pages/contact.md. Tokens and base components
 * only; no motion, no Client Component.
 *
 * Form UI only: the form is not wired to anything yet, task 158.1 connects it
 * to the lead hand-off. The submit button is deliberately type="button" (inert)
 * so that, with no action and no JS handler, pressing it cannot reload the page
 * as a GET that would put the visitor's name, contact and message in the URL
 * (privacy rule: no personal data in URLs). 158.1 wires the real submit.
 */
export const metadata: Metadata = {
  title: "Contact Us — Talk to a Real Person | Compass Digital",
  description:
    "Talk to Compass Digital about your website, SEO, POS or software. Call, WhatsApp or email, we reply within one working day.",
  alternates: { canonical: "/contact/" },
};

const WHATSAPP = "https://wa.me/94763651998";

export default function Contact() {
  return (
    <>
      {/* Hero */}
      <Section aria-labelledby="hero-title">
        <Container>
          <div className={s.hero}>
            <Heading level={1} id="hero-title">
              Let&rsquo;s talk about your project.
            </Heading>
            <Text variant="lead" muted className={s.heroSub}>
              Reach a real person, no call centre, no middleman. We reply within
              one working day.
            </Text>
          </div>
        </Container>
      </Section>

      {/* How to reach us + the free first call */}
      <Section surface="tile" aria-labelledby="reach-title">
        <Container>
          <div className={s.layout}>
            <div className={s.reachCol}>
              <div className={s.sectionHead}>
                <Heading level={2} id="reach-title">
                  How to reach us
                </Heading>
              </div>
              <ul className={s.contactList}>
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
                    Email
                  </Text>
                  <Link
                    href="mailto:info@compassdigital.space"
                    aria-label="Email info@compassdigital.space"
                  >
                    info@compassdigital.space
                  </Link>
                </li>
                <li>
                  <Text as="span" className={s.contactLabel}>
                    Where we are
                  </Text>
                  <Text as="span" muted>
                    Colombo, Sri Lanka. We work with clients worldwide,
                    remotely.
                  </Text>
                </li>
                <li>
                  <Text as="span" className={s.contactLabel}>
                    Hours
                  </Text>
                  <Text as="span" muted>
                    Always open; we reply within one working day.
                  </Text>
                </li>
              </ul>
            </div>

            <aside className={s.callCol} aria-labelledby="call-title">
              <Heading level={2} size="h4" id="call-title">
                The free first call
              </Heading>
              <Text muted>
                The best way to start is a free 30-minute video call. Tell us
                what you need and we&rsquo;ll talk through the best next step and
                a fixed quote.
              </Text>
            </aside>
          </div>
        </Container>
      </Section>

      {/* Contact form (UI only; 158.1 connects it) */}
      <Section aria-labelledby="form-title">
        <Container>
          <div className={s.formWrap}>
            <div className={s.sectionHead}>
              <Heading level={2} id="form-title">
                Send us a message
              </Heading>
              <Text muted>
                A short note is all we need, name, how to reach you, and what
                you&rsquo;re after.
              </Text>
            </div>
            <form className={s.form} noValidate>
              <Field id="name" label="Your name" required>
                {(props) => (
                  <Input {...props} name="name" type="text" autoComplete="name" />
                )}
              </Field>

              <Field
                id="contact"
                label="Email or phone"
                required
                hint="A WhatsApp number is welcome."
              >
                {(props) => <Input {...props} name="contact" type="text" />}
              </Field>

              <Field
                id="need"
                label="What do you need?"
                hint="For example: a new website, SEO, a POS system."
              >
                {(props) => <Input {...props} name="need" type="text" />}
              </Field>

              <Field id="message" label="Your message">
                {(props) => <Textarea {...props} name="message" />}
              </Field>

              <div className={s.submitRow}>
                {/* Inert until 158.1 wires the lead hand-off (see file note). */}
                <Button type="button">Send message</Button>
              </div>
            </form>
          </div>
        </Container>
      </Section>

      {/* Close — one clear next step */}
      <Section surface="stage" aria-labelledby="close-title">
        <Container>
          <div className={s.closeCta}>
            <Heading level={2} id="close-title">
              Ready when you are.
            </Heading>
            <Text variant="lead" muted>
              Get a free, fixed quote, or send a quick message on WhatsApp.
            </Text>
            <div className={s.actions}>
              <ButtonLink href="/get-a-quote/" onStage dot>
                Get a free quote
              </ButtonLink>
              <ButtonLink
                href={WHATSAPP}
                variant="secondary"
                onStage
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message us on WhatsApp (opens in a new tab)"
              >
                Message us on WhatsApp
              </ButtonLink>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
