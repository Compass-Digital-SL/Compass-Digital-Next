import type { Metadata } from "next";
import { Container, Section, Heading, Text, ButtonLink, Link, Card } from "@/components/ui";
import s from "./page.module.css";

/**
 * Website design & development service page (154.4). Static Server Component
 * built word for word from the approved copy in
 * docs/content/pages/website-design-and-development.md. Tokens and base
 * components only; no motion, no Client Component.
 */
export const metadata: Metadata = {
  title: "Website Design & Development | Compass Digital",
  description:
    "Fast, modern business websites you can update yourself. Built to load in under two seconds and to rank on Google. Fixed quote on request.",
  alternates: { canonical: "/services/website-design-and-development/" },
};

const WHATSAPP = "https://wa.me/94763651998";

type Benefit = { title: string; body: string; seoLink?: boolean };

const benefits: readonly Benefit[] = [
  {
    title: "Fast by default.",
    body: "Every site is built to load in under two seconds on mobile and to score 95+ on Google's speed check.",
  },
  {
    title: "Looks right everywhere.",
    body: "Designed mobile-first, so it works on the phone most of your customers use.",
  },
  {
    title: "Easy to update.",
    body: "Change your text, prices and photos yourself.",
  },
  {
    title: "Built to be found.",
    body: "Clean, search-friendly pages from day one.",
    seoLink: true,
  },
  {
    title: "Yours to keep.",
    body: "The code, content and domain are 100% yours. No lock-in.",
  },
] as const;

export default function WebsiteDesignAndDevelopment() {
  return (
    <>
      {/* Hero */}
      <Section aria-labelledby="hero-title">
        <Container>
          <div className={s.hero}>
            <Heading level={1} id="hero-title">
              A website you&rsquo;re proud to share, fast, modern and easy to run.
            </Heading>
            <Text variant="lead" muted className={s.heroSub}>
              We build business websites that load fast, look right on a phone,
              and you can update yourself without calling a developer.
            </Text>
            <div className={s.heroActions}>
              <ButtonLink href="/get-a-quote/">Get a free quote</ButtonLink>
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
              Most business websites are slow, hard to change, and need a
              developer for every small edit. People leave before the page even
              loads.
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
          <ul className={s.grid}>
            {benefits.map((benefit) => (
              <li key={benefit.title}>
                <Card>
                  <div className={s.benefitCard}>
                    <Heading level={3} size="h4">
                      {benefit.title}
                    </Heading>
                    <Text muted>
                      {benefit.body}
                      {benefit.seoLink ? (
                        <>
                          {" "}
                          Full <Link href="/services/seo/">SEO</Link> is a
                          service of its own.
                        </>
                      ) : null}
                    </Text>
                  </div>
                </Card>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* How we work */}
      <Section surface="tile" aria-labelledby="how-title">
        <Container>
          <div className={s.prose}>
            <Heading level={2} id="how-title">
              How we work
            </Heading>
            <Text variant="lead" muted>
              We listen first, agree a fixed quote, then build and support.
            </Text>
            <Link href="/process/" more>
              See the full path
            </Link>
          </div>
        </Container>
      </Section>

      {/* Who it's for */}
      <Section aria-labelledby="who-title">
        <Container>
          <div className={s.prose}>
            <Heading level={2} id="who-title">
              Who it&rsquo;s for
            </Heading>
            <Text variant="lead" muted>
              Shops, restaurants, tour operators, growing brands and SMEs. We
              work with clients worldwide, remotely, and know the local market
              well here in Sri Lanka and Colombo.
            </Text>
            <Link href="/work/" more>
              See recent builds
            </Link>
          </div>
        </Container>
      </Section>

      {/* Close — one clear next step */}
      <Section surface="stage" aria-labelledby="close-title">
        <Container>
          <div className={s.closeCta}>
            <Heading level={2} id="close-title">
              Let&rsquo;s build a site that works for you.
            </Heading>
            <Text variant="lead" muted>
              Book a free 30-minute call. We&rsquo;ll look at your current site,
              if you have one, and give you a fixed quote with no obligation.
            </Text>
            <div className={s.heroActions}>
              <ButtonLink href="/get-a-quote/" onStage>
                Get a free quote
              </ButtonLink>
              <ButtonLink
                href={WHATSAPP}
                variant="secondary"
                onStage
                target="_blank"
                rel="noopener noreferrer"
              >
                Talk to us on WhatsApp
                <span className={s.srOnly}> (opens in a new tab)</span>
              </ButtonLink>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
