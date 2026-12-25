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
import { ContactActions } from "@/components/ContactActions";
import { ContactForm } from "@/components/ContactForm";
import s from "./page.module.css";

/**
 * Contact page (154.4, form wired in 158.1). Static Server Component; the only
 * interactive part is the shared <ContactForm>, a Client Component that posts
 * to the lead hand-off server action and degrades to a plain form POST with
 * JavaScript off. The page itself stays static.
 */
export const metadata: Metadata = pageMetadata({
  title: "Contact Us — Talk to a Real Person | Compass Digital",
  description: "Talk to Compass Digital about your website, SEO, POS or software. Call, WhatsApp or email, we reply within one working day.",
  path: "/contact/",
  brandInTitle: true,
});

export default function Contact() {
  return (
    <>
      <PageSchema path="/contact/" />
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
                  <Link href={phoneHref()} {...trackAttrs("call_click", "Contact")} aria-label="Call +94 76 365 1998">
                    +94 76 365 1998
                  </Link>
                </li>
                <li>
                  <Text as="span" className={s.contactLabel}>
                    WhatsApp
                  </Text>
                  <Link
                    href={whatsappHref("Contact")}
                    {...trackAttrs("whatsapp_click", "Contact")}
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
                    href={emailHref()}
                    {...trackAttrs("email_click", "Contact")}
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
            <ContactForm pageUrl="/contact/" submitLabel="Send message" />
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
              <ContactActions page="Contact" whatsappLabel="Message us on WhatsApp" onStage dot />
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
