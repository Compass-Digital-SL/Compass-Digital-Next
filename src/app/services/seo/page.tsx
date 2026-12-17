import type { Metadata } from "next";
import { Container, Section, Heading, Text, ButtonLink, Link } from "@/components/ui";
import s from "./page.module.css";

/**
 * SEO service page (154.4). Static Server Component built word for word from
 * the approved copy in docs/content/pages/seo.md. Tokens and base components
 * only; no motion, no Client Component.
 */
export const metadata: Metadata = {
  title: "SEO Services — Get Found on Google | Compass Digital",
  description:
    "Honest, measurable SEO: better Google rankings, faster pages and more enquiries. No tricks, no lock-in. Ask for a free SEO review.",
  alternates: { canonical: "/services/seo/" },
};

const WHATSAPP = "https://wa.me/94763651998";

type Benefit = { title: string; body: string; siteLink?: boolean };

const benefits: readonly Benefit[] = [
  {
    title: "Fix the basics first.",
    body: "Fast pages, clear titles, a site Google can read. Speed is part of ranking, and every site we touch is built to be fast.",
    siteLink: true,
  },
  {
    title: "Target what your customers actually search.",
    body: "We work from real search intent, not a keyword wish-list.",
  },
  {
    title: "Local where it counts.",
    body: "If customers near you are searching, we help you show up, including on Google Maps and your Business Profile.",
  },
  {
    title: "Show the numbers.",
    body: "You see what moved: rankings, visits and enquiries. No vague monthly report.",
  },
] as const;

export default function Seo() {
  return (
    <>
      {/* Hero */}
      <Section aria-labelledby="hero-title">
        <Container>
          <div className={s.hero}>
            <Heading level={1} id="hero-title">
              Get found on Google, by the customers already looking.
            </Heading>
            <Text variant="lead" muted className={s.heroSub}>
              Honest, measurable SEO. We help the right people find your
              business on Google, and we show you what&rsquo;s working.
            </Text>
            <div className={s.heroActions}>
              <ButtonLink href="/get-a-quote/">Ask for a free SEO review</ButtonLink>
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
              Plenty of &ldquo;SEO&rdquo; is guesswork, jargon and promises no
              one can measure. You pay every month and never really know what
              changed.
            </Text>
          </div>
        </Container>
      </Section>

      {/* What we do */}
      <Section aria-labelledby="benefits-title">
        <Container>
          <div className={s.sectionHead}>
            <Heading level={2} id="benefits-title">
              What we do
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
                  {benefit.siteLink ? (
                    <>
                      {" "}
                      It pairs with our{" "}
                      <Link href="/services/website-design-and-development/">
                        website service
                      </Link>
                      .
                    </>
                  ) : null}
                </Text>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Honest about SEO / Who it's for */}
      <Section surface="tile" aria-label="What SEO can and can't do, and who it's for">
        <Container>
          <div className={s.twoCol}>
            <div className={s.prose}>
              <Heading level={2} id="honest-title">
                Honest about what SEO can and can&rsquo;t do
              </Heading>
              <Text muted>
                SEO is steady work, not a switch. We&rsquo;ll tell you plainly
                what&rsquo;s realistic and how long it usually takes, before you
                spend anything.
              </Text>
            </div>
            <div className={s.prose}>
              <Heading level={2} id="who-title">
                Who it&rsquo;s for
              </Heading>
              <Text muted>
                Any business that wants more enquiries from Google. We work with
                clients worldwide, remotely, with strong local knowledge of Sri
                Lanka and Colombo search.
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
              Want to know where you stand?
            </Heading>
            <Text variant="lead" muted>
              Book a free 30-minute call for a plain-English review of how
              you&rsquo;re doing on Google and the handful of changes that would
              help most.
            </Text>
            <div className={s.heroActions}>
              <ButtonLink href="/get-a-quote/" onStage>
                Ask for a free SEO review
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
