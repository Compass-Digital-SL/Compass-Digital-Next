import type { Metadata } from "next";
import {
  Container,
  Section,
  Heading,
  Text,
  ButtonLink,
} from "@/components/ui";
import s from "./page.module.css";

/**
 * Process page (154.4). Static Server Component built word for word from the
 * approved copy in docs/content/pages/process.md. Tokens and base components
 * only; no motion, no Client Component.
 */
export const metadata: Metadata = {
  title: "Our Process — How We Work | Compass Digital",
  description:
    "How we work, step by step: listen, plan, build, support. What we need from you, in plain language.",
  alternates: { canonical: "/process/" },
};

const WHATSAPP = "https://wa.me/94763651998";

const steps = [
  {
    title: "Listen.",
    body: "We start with a free 30-minute call to understand your business and what you need. No pressure.",
  },
  {
    title: "Plan and quote.",
    body: "We agree what we'll build and give you a fixed quote before any work starts. No surprises later.",
  },
  {
    title: "Build.",
    body: "We build in clear stages so you can see it take shape and give feedback as we go.",
  },
  {
    title: "Launch.",
    body: "We get it live, check everything works, and hand it over, yours to keep, code, content and domain.",
  },
  {
    title: "Support.",
    body: "We're here after launch. You talk to the people who did the work, not a middleman.",
  },
] as const;

export default function Process() {
  return (
    <>
      {/* Hero */}
      <Section aria-labelledby="hero-title">
        <Container>
          <div className={s.hero}>
            <Heading level={1} id="hero-title">
              A clear path from first chat to launch, and after.
            </Heading>
            <Text variant="lead" muted className={s.heroSub}>
              No mystery and no jargon. Here&rsquo;s exactly how working with us
              goes.
            </Text>
          </div>
        </Container>
      </Section>

      {/* The steps */}
      <Section surface="tile" aria-labelledby="steps-title">
        <Container>
          <div className={s.sectionHead}>
            <Heading level={2} id="steps-title">
              The steps
            </Heading>
          </div>
          <ol className={s.steps}>
            {steps.map((step, i) => (
              <li key={step.title} className={s.step}>
                <span className={s.stepNum} aria-hidden="true">
                  {i + 1}
                </span>
                <div className={s.stepBody}>
                  <Text as="span" className={s.stepTitle}>
                    {step.title}
                  </Text>{" "}
                  <Text as="span" muted>
                    {step.body}
                  </Text>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {/* What we need / How long */}
      <Section aria-label="What we need from you, and how long it takes">
        <Container>
          <div className={s.twoCol}>
            <div className={s.prose}>
              <Heading level={2} id="need-title">
                What we need from you
              </Heading>
              <Text muted>
                A short conversation, your content and photos where we need
                them, and quick feedback at each stage. We&rsquo;ll always tell
                you what we need and when.
              </Text>
            </div>
            <div className={s.prose}>
              <Heading level={2} id="long-title">
                How long it takes
              </Heading>
              <Text muted>
                Every project is different, so we give you a realistic timeline
                with your fixed quote, before any work starts. Small sites move
                quickly; bigger builds take longer. You&rsquo;ll always know
                what&rsquo;s next and roughly when.
              </Text>
            </div>
          </div>
        </Container>
      </Section>

      {/* Close — one clear next step */}
      <Section surface="stage" aria-labelledby="close-title">
        <Container>
          <div className={s.closeCta}>
            <Heading level={2} id="close-title">
              Ready to start?
            </Heading>
            <Text variant="lead" muted>
              The first step is a free 30-minute call. Book it and we&rsquo;ll
              take it from there.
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
