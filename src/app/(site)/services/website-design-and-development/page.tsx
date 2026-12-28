import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import { PageSchema } from "@/components/JsonLd";
import { Container, Section, Heading, Text, Link } from "@/components/ui";
import { ContactActions } from "@/components/ContactActions";
import s from "./page.module.css";

/**
 * Website design & development service page (154.4). Static Server Component
 * built word for word from the approved copy in
 * docs/content/pages/website-design-and-development.md. Tokens and base
 * components only; no motion, no Client Component.
 */
export const metadata: Metadata = pageMetadata({
  title: "Website Design & Development | Compass Digital",
  description: "Fast, modern business websites you can update yourself. Built to load in under two seconds and to rank on Google. Fixed quote on request.",
  path: "/services/website-design-and-development/",
  brandInTitle: true,
});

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
      <PageSchema
        path="/services/website-design-and-development/"
        service={{
          name: "Website Design & Development",
          description:
            "Fast, modern business websites you can update yourself. Built to load in under two seconds and to rank on Google. Fixed quote on request.",
          path: "/services/website-design-and-development/",
        }}
      />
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
              <ContactActions page="Website design" actions={["freeCall"]} />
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
          <ul className={s.benefits}>
            {benefits.map((benefit) => (
              <li key={benefit.title} className={s.benefit}>
                <Text as="span" className={s.benefitTitle}>
                  {benefit.title}
                </Text>
                <Text as="span" muted>
                  {benefit.body}
                  {benefit.seoLink ? (
                    <>
                      {" "}
                      Full <Link href="/services/seo/">SEO</Link> is a service
                      of its own.
                    </>
                  ) : null}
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
                We listen first, agree a fixed quote, then build and support.
              </Text>
              <Link href="/process/" more>
                See the full path
              </Link>
            </div>
            <div className={s.prose}>
              <Heading level={2} id="who-title">
                Who it&rsquo;s for
              </Heading>
              <Text muted>
                Shops, restaurants, tour operators, growing brands and SMEs. We
                work with clients worldwide, remotely, and know the local market
                well here in Sri Lanka and Colombo.
              </Text>
              <Link href="/work/" more>
                See recent builds
              </Link>
            </div>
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
              <ContactActions page="Website design" onStage dot />
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
