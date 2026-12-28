import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import { PageSchema } from "@/components/JsonLd";
import { Container, Section, Heading, Text, Link } from "@/components/ui";
import { ContactActions } from "@/components/ContactActions";
import s from "./page.module.css";

/**
 * Mobile app development service page (154.4). Static Server Component built word
 * for word from the approved copy in docs/content/pages/mobile-app-development.md.
 * Tokens and base components only; no motion, no Client Component. Mirrors the
 * POS systems and SEO service pages.
 */
export const metadata: Metadata = pageMetadata({
  title: "Mobile App Development — Android & iOS | Compass Digital",
  description: "Android and iOS apps that are clear, dependable and built around how you work. See our work and ask for a fixed quote.",
  path: "/services/mobile-app-development/",
  brandInTitle: true,
});

type Benefit = { title: string; body: string };

const benefits: readonly Benefit[] = [
  {
    title: "Android and iOS.",
    body: "One app, both phones.",
  },
  {
    title: "Simple to use.",
    body: "Designed so a first-time user gets it without a manual.",
  },
  {
    title: "Built around your work.",
    body: "We start from what you and your customers need to do, not a feature list.",
  },
  {
    title: "Dependable.",
    body: "Tested properly before it goes live, and supported after.",
  },
] as const;

export default function MobileAppDevelopment() {
  return (
    <>
      <PageSchema
        path="/services/mobile-app-development/"
        service={{
          name: "Mobile App Development",
          description:
            "Android and iOS apps that are clear, dependable and built around how you work. See our work and ask for a fixed quote.",
          path: "/services/mobile-app-development/",
        }}
      />
      {/* Hero */}
      <Section aria-labelledby="hero-title">
        <Container>
          <div className={s.hero}>
            <Heading level={1} id="hero-title">
              An app your customers understand on the first try.
            </Heading>
            <Text variant="lead" muted className={s.heroSub}>
              Android and iOS apps built around how your business actually works,
              simple to use and dependable.
            </Text>
            <div className={s.heroActions}>
              <ContactActions page="Mobile apps" actions={["freeCall"]} />
            </div>
          </div>
        </Container>
      </Section>

      {/* The problem */}
      <Section surface="tile" aria-labelledby="problem-title">
        <Container>
          <div className={s.prose}>
            <Heading level={2} id="problem-title">
              The problem
            </Heading>
            <Text variant="lead" muted>
              Most business apps try to do too much and end up confusing. People
              download them once and never open them again.
            </Text>
          </div>
        </Container>
      </Section>

      {/* What you get */}
      <Section aria-labelledby="benefits-title">
        <Container>
          <div className={s.sectionHead}>
            <Heading level={2} id="benefits-title">
              What you get
            </Heading>
          </div>
          <ul className={s.benefits}>
            {benefits.map((benefit) => (
              <li key={benefit.title} className={s.benefit}>
                <Text as="span" className={s.benefitTitle}>
                  {benefit.title}
                </Text>
                <Text as="span" muted>
                  {benefit.body}
                </Text>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* How we work / Who it's for */}
      <Section surface="tile" aria-label="How we work, and who it's for">
        <Container>
          <div className={s.twoCol}>
            <div className={s.prose}>
              <Heading level={2} id="how-title">
                How we work
              </Heading>
              <Text muted>
                We agree what the app must do, give you a fixed quote, then build
                in clear stages so you see it take shape.{" "}
                <Link href="/process/">See the full path</Link>.
              </Text>
            </div>
            <div className={s.prose}>
              <Heading level={2} id="who-title">
                Who it&rsquo;s for
              </Heading>
              <Text muted>
                Businesses that need their own app for customers or their team. We
                work with clients worldwide, remotely.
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
              Have an app in mind?
            </Heading>
            <Text variant="lead" muted>
              Book a free 30-minute call. Tell us the idea and we&rsquo;ll tell you
              honestly what it would take and what it would cost.
            </Text>
            <div className={s.heroActions}>
              <ContactActions page="Mobile apps" onStage dot />
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
