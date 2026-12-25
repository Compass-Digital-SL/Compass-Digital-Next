import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import type { ReactNode } from "react";
import {
  Container,
  Section,
  Heading,
  Text,
  Link,
} from "@/components/ui";
import { ContactActions } from "@/components/ContactActions";
import { PageSchema } from "@/components/JsonLd";
import s from "./page.module.css";

/**
 * FAQ page (154.4). Static Server Component built word for word from the
 * approved copy in docs/content/pages/faq.md. Tokens and base components only;
 * no motion, no Client Component.
 *
 * FAQ structured data (schema) is added in the SEO pass (task 157), only for
 * the Q&A shown here.
 */
export const metadata: Metadata = pageMetadata({
  title: "FAQ — Websites, SEO, POS & Software | Compass Digital",
  description: "Straight answers on cost, ownership, support, SEO and POS, the questions business owners actually ask.",
  path: "/faq/",
  brandInTitle: true,
});

// `a` is what the page renders (may be rich markup); `text` is the plain-text
// answer for FAQPage JSON-LD. Omit `text` when `a` is already a plain string.
type QA = { q: string; a: ReactNode; text?: string };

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
    text: "Yes, that's our SEO service: honest, measurable work, with the numbers to show what's changed.",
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
    text: "Yes. Our POS system keeps billing through an internet or power cut, then catches up when you're back.",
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

/** Plain-text Q&A pairs for FAQPage JSON-LD (only the real questions shown). */
const faqSchemaItems = faqs.map((item) => ({
  q: item.q,
  a: item.text ?? (typeof item.a === "string" ? item.a : ""),
}));

export default function Faq() {
  return (
    <>
      <PageSchema path="/faq/" faq={faqSchemaItems} />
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
              <ContactActions page="FAQ" onStage dot />
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
