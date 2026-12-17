import type { Metadata } from "next";
import type { ReactNode } from "react";
import {
  Container,
  Section,
  Heading,
  Text,
  ButtonLink,
  Link,
} from "@/components/ui";
import s from "./page.module.css";

/**
 * FAQ page (154.4). Static Server Component built word for word from the
 * approved copy in docs/content/pages/faq.md. Tokens and base components only;
 * no motion, no Client Component.
 *
 * FAQ structured data (schema) is added in the SEO pass (task 157), only for
 * the Q&A shown here.
 */
export const metadata: Metadata = {
  title: "FAQ — Websites, SEO, POS & Software | Compass Digital",
  description:
    "Straight answers on cost, ownership, support, SEO and POS, the questions business owners actually ask.",
  alternates: { canonical: "/faq/" },
};

const WHATSAPP = "https://wa.me/94763651998";

type QA = { q: string; a: ReactNode };

const faqs: readonly QA[] = [
  {
    q: "How much will it cost?",
    a: "Every project is different, so we don't list fixed prices. You get a fixed quote on request before any work starts, with no surprises later.",
  },
  {
    q: "How long does it take?",
    a: "Every project is different, so we give you a realistic timeline with your fixed quote before any work starts. Small sites move quickly; bigger builds take longer.",
  },
  {
    q: "Do I own the website when it's done?",
    a: "Yes. The code, content and domain are 100% yours to keep. No lock-in.",
  },
  {
    q: "Do you support it after launch?",
    a: "Yes. We're here after launch, and you talk to the people who did the work, not a middleman.",
  },
  {
    q: "Will my site be fast?",
    a: "Yes. Every site is built to load in under two seconds on mobile and to score 95+ on Google's speed check.",
  },
  {
    q: "Do you only work with businesses in Sri Lanka?",
    a: "No. We work with clients worldwide, remotely, from our base in Colombo, Sri Lanka.",
  },
  {
    q: "Will you help me get found on Google?",
    a: (
      <>
        Yes, that&rsquo;s our{" "}
        <Link href="/services/seo/">SEO service</Link>: honest, measurable
        work, with the numbers to show what&rsquo;s changed.
      </>
    ),
  },
  {
    q: "Does the POS work if the internet goes down?",
    a: (
      <>
        Yes. Our{" "}
        <Link href="/services/pos-systems/">POS system</Link> keeps billing
        through an internet or power cut, then catches up when you&rsquo;re
        back.
      </>
    ),
  },
  {
    q: "What about hosting, email and domains?",
    a: "We can set these up for you, or work with what you already have. Either way the domain stays 100% yours.",
  },
  {
    q: "How do I start?",
    a: "Book a free 30-minute call, or message us on WhatsApp. We'll talk it through and give you a fixed quote.",
  },
] as const;

export default function Faq() {
  return (
    <>
      {/* Hero */}
      <Section aria-labelledby="hero-title">
        <Container>
          <div className={s.hero}>
            <Heading level={1} id="hero-title">
              The questions owners actually ask.
            </Heading>
            <Text variant="lead" muted className={s.heroSub}>
              Plain answers to the questions we hear most. Still unsure? The
              first call is free.
            </Text>
          </div>
        </Container>
      </Section>

      {/* Questions and answers. A heading-per-question list (valid HTML and a
          clear outline); FAQPage JSON-LD is added in the SEO pass (157). */}
      <Section surface="tile" aria-label="Questions and answers">
        <Container>
          <div className={s.faqs}>
            {faqs.map((item) => (
              <div key={item.q} className={s.qa}>
                <Heading level={2} size="h4" className={s.question}>
                  {item.q}
                </Heading>
                <Text muted className={s.answer}>
                  {item.a}
                </Text>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Close — one clear next step */}
      <Section surface="stage" aria-labelledby="close-title">
        <Container>
          <div className={s.closeCta}>
            <Heading level={2} id="close-title">
              Didn&rsquo;t find your answer?
            </Heading>
            <Text variant="lead" muted>
              Ask us directly on a free 30-minute call, or send a quick message
              on WhatsApp.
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
                aria-label="Talk to us on WhatsApp (opens in a new tab)"
              >
                Talk to us on WhatsApp
              </ButtonLink>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
