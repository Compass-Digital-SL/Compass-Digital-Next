import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import { PageSchema } from "@/components/JsonLd";
import { Container, Section, Heading, Text, Link } from "@/components/ui";
import { ContactActions } from "@/components/ContactActions";
import s from "./page.module.css";

/**
 * Custom software service page (154.4). Static Server Component built word for
 * word from the approved copy in docs/content/pages/custom-software.md. Tokens
 * and base components only; no motion, no Client Component. Mirrors the mobile
 * app development, POS systems, SEO and e-commerce websites service pages.
 */
export const metadata: Metadata = pageMetadata({
  title: "Custom Software Development | Compass Digital",
  description: "Bespoke business software built around how your team actually works. Dependable systems, clear pricing, no lock-in. Ask for a quote.",
  path: "/services/custom-software/",
  brandInTitle: true,
});

export default function CustomSoftware() {
  return (
    <>
      <PageSchema
        path="/services/custom-software/"
        service={{
          name: "Custom Software Development",
          description:
            "Bespoke business software built around how your team actually works. Dependable systems, clear pricing, no lock-in. Ask for a quote.",
          path: "/services/custom-software/",
        }}
      />
      {/* Hero */}
      <Section aria-labelledby="hero-title">
        <Container>
          <div className={s.hero}>
            <Heading level={1} id="hero-title">
              Software built around how your team actually works.
            </Heading>
            <Text variant="lead" muted className={s.heroSub}>
              When off-the-shelf software doesn&rsquo;t fit, we build a system that
              does, around your process, not someone else&rsquo;s.
            </Text>
            <div className={s.heroActions}>
              <ContactActions page="Custom software" actions={["freeCall"]} />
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
              Growing businesses end up gluing together spreadsheets and apps that
              were never meant to work together. It&rsquo;s slow, it breaks, and only
              one person understands it.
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
            <li className={s.benefit}>
              <Text as="span" className={s.benefitTitle}>
                Built around your process.
              </Text>
              <Text as="span" muted>
                We start from how your team really works and build to fit.
              </Text>
            </li>
            <li className={s.benefit}>
              <Text as="span" className={s.benefitTitle}>
                Dependable.
              </Text>
              <Text as="span" muted>
                Tested properly and supported after launch, so it keeps running.
              </Text>
            </li>
            <li className={s.benefit}>
              <Text as="span" className={s.benefitTitle}>
                Clear to use.
              </Text>
              <Text as="span" muted>
                Made for your team, not for developers.
              </Text>
            </li>
            <li className={s.benefit}>
              <Text as="span" className={s.benefitTitle}>
                Yours to keep.
              </Text>
              <Text as="span" muted>
                You own the system. No lock-in.
              </Text>
            </li>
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
                We map out what you need, agree a fixed quote, then build in stages
                you can see and check.{" "}
                <Link href="/process/">See the full path</Link>.
              </Text>
            </div>
            <div className={s.prose}>
              <Heading level={2} id="who-title">
                Who it&rsquo;s for
              </Heading>
              <Text muted>
                <Link href="/industries/corporates-and-smes/">
                  Corporates and SMEs
                </Link>{" "}
                that have outgrown spreadsheets. We work with clients worldwide,
                remotely.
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
              Got a process that needs fixing?
            </Heading>
            <Text variant="lead" muted>
              Book a free 30-minute call. Tell us where things get stuck and
              we&rsquo;ll tell you honestly whether custom software is worth it, and
              what it would cost.
            </Text>
            <div className={s.heroActions}>
              <ContactActions page="Custom software" onStage dot />
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
