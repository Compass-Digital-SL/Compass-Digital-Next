import type { Metadata } from "next";
import { Container, Section, Heading, Text, ButtonLink, Link, Card } from "@/components/ui";
import s from "./services.module.css";

/**
 * Services overview page (154.4). Static Server Component built word for word
 * from the approved copy in docs/content/pages/services.md. Tokens and base
 * components only; no motion, no Client Component.
 */
export const metadata: Metadata = {
  title: "Services — Websites, SEO, POS & Software | Compass Digital",
  description:
    "Websites, SEO, POS systems, apps, e-commerce and custom software, built and supported by one team. Fixed quote on request.",
  alternates: { canonical: "/services/" },
};

const WHATSAPP = "https://wa.me/94763651998";

const services = [
  {
    name: "Website design & development",
    desc: "A website you're proud to share: fast, modern and easy to run yourself.",
    href: "/services/website-design-and-development/",
  },
  {
    name: "SEO",
    desc: "Get found on Google by the customers already looking for you.",
    href: "/services/seo/",
  },
  {
    name: "POS systems",
    desc: "Bill in seconds, know your stock, and keep selling even when the internet drops.",
    href: "/services/pos-systems/",
  },
  {
    name: "Mobile app development",
    desc: "An app your customers understand on the first try.",
    href: "/services/mobile-app-development/",
  },
  {
    name: "E-commerce websites",
    desc: "Start selling online without needing a tech team to run it.",
    href: "/services/ecommerce-websites/",
  },
  {
    name: "Custom software",
    desc: "Software built around how your team actually works.",
    href: "/services/custom-software/",
  },
] as const;

const reasons = [
  {
    title: "One team to call.",
    body: "6 services, one point of contact.",
  },
  {
    title: "Fixed quotes, no surprises.",
    body: "You get a fixed quote on request before any work starts.",
  },
  {
    title: "100% yours to keep.",
    body: "Code, content and domain.",
  },
  {
    title: "We reply within one working day.",
    body: "",
  },
] as const;

export default function Services() {
  return (
    <>
      {/* Hero + intro */}
      <Section aria-labelledby="hero-title">
        <Container>
          <div className={s.hero}>
            <Heading level={1} id="hero-title">
              Everything your business needs online, from one team.
            </Heading>
            <Text variant="lead" muted className={s.heroSub}>
              Most businesses end up with a web designer, an SEO person and a POS
              supplier who never talk to each other. We do all of it, so there&rsquo;s
              one team to build it and one number to call.
            </Text>
          </div>
        </Container>
      </Section>

      {/* The six services */}
      <Section surface="tile" aria-labelledby="services-title">
        <Container>
          <div className={s.sectionHead}>
            <Heading level={2} id="services-title">
              The six services
            </Heading>
          </div>
          <ul className={s.grid}>
            {services.map((service) => (
              <li key={service.href}>
                <Card>
                  <div className={s.serviceCard}>
                    <Heading level={3} size="h4">
                      {service.name}
                    </Heading>
                    <Text className={s.serviceDesc}>{service.desc}</Text>
                    <Link href={service.href} more>
                      {service.name}
                    </Link>
                  </div>
                </Card>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* How it works together */}
      <Section aria-labelledby="together-title">
        <Container>
          <div className={s.sectionHead}>
            <Heading level={2} id="together-title">
              How it works together
            </Heading>
            <Text variant="lead" muted>
              Because one team handles all of it, the pieces fit. Your website,
              your online store and your POS can share one look and one way of
              working, and when something needs fixing you don&rsquo;t have to work
              out whose fault it is.
            </Text>
          </div>
        </Container>
      </Section>

      {/* Why it's simpler this way */}
      <Section surface="tile" aria-labelledby="why-title">
        <Container>
          <div className={s.sectionHead}>
            <Heading level={2} id="why-title">
              Why it&rsquo;s simpler this way
            </Heading>
          </div>
          <ul className={s.reasons}>
            {reasons.map((reason) => (
              <li key={reason.title} className={s.reason}>
                <Text as="span" className={s.reasonTitle}>
                  {reason.title}
                </Text>
                {reason.body && (
                  <Text as="span" muted>
                    {reason.body}
                  </Text>
                )}
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Close — one clear next step */}
      <Section surface="stage" aria-labelledby="close-title">
        <Container>
          <div className={s.closeCta}>
            <Heading level={2} id="close-title">
              Tell us what you need.
            </Heading>
            <Text variant="lead" muted>
              Book a free 30-minute call and we&rsquo;ll point you to the right
              service and a fixed quote. Not sure which service fits? That&rsquo;s
              fine, we&rsquo;ll help you work it out.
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
