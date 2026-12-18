import type { Metadata } from "next";
import { Container, Section, Heading, Text, ButtonLink, Link, Card } from "@/components/ui";
import { CompassSvg } from "@/components/CompassSvg";
import s from "./home.module.css";

/**
 * Home page. Static Server Component built from the approved copy in
 * docs/content/pages/home.md (154.4). The hero carries the one immersive
 * moment — the compass (154.5) — in a slot that reserves its square space so
 * there is no layout shift. Only that child is a Client Component.
 */
export const metadata: Metadata = {
  title: "Compass Digital — Websites, SEO, POS & Software, One Team",
  description:
    "Websites, SEO, POS systems, apps and custom software, built and supported by one team. Fixed quotes, no lock-in, and a free 30-minute call to start.",
  alternates: { canonical: "/" },
};

const WHATSAPP = "https://wa.me/94763651998";

const services = [
  {
    name: "Websites",
    desc: "Fast sites you can update yourself.",
    href: "/services/website-design-and-development/",
  },
  {
    name: "SEO",
    desc: "Honest, measurable work to get you found on Google.",
    href: "/services/seo/",
  },
  {
    name: "POS systems",
    desc: "Quick billing, live stock and clear reports; keeps working offline.",
    href: "/services/pos-systems/",
  },
  {
    name: "Mobile apps",
    desc: "Android and iOS apps built around how you work.",
    href: "/services/mobile-app-development/",
  },
  {
    name: "E-commerce",
    desc: "Secure online stores with the payment options customers already use.",
    href: "/services/ecommerce-websites/",
  },
  {
    name: "Custom software",
    desc: "Systems built around how your team works.",
    href: "/services/custom-software/",
  },
] as const;

const reasons = [
  {
    title: "6 services, one team to call.",
    body: "No chasing three suppliers to fix one problem.",
  },
  {
    title: "Fixed quotes, no surprises.",
    body: "Every project is different, so you get a fixed quote on request before any work starts.",
  },
  {
    title: "100% yours to keep.",
    body: "The code, the content and the domain stay yours.",
  },
  {
    title: "Built to be fast.",
    body: "Every site is built to load in under two seconds on mobile and to score 95+ on Google's speed check.",
  },
  {
    title: "We reply within one working day.",
    body: "",
  },
] as const;

const industries = [
  { name: "Retail shops", href: "/industries/retail-shops/" },
  { name: "Restaurants & cafés", href: "/industries/restaurants-and-cafes/" },
  { name: "Travel & tourism", href: "/industries/travel-and-tourism/" },
  { name: "E-commerce brands", href: "/industries/ecommerce-brands/" },
  { name: "Corporates & SMEs", href: "/industries/corporates-and-smes/" },
] as const;

export default function Home() {
  return (
    <>
      {/* Hero — the one restrained immersive moment (154.5). A dark "stage"
          hero: the head is centred, the compass sits below it showing its top
          two-thirds, and its lower third sinks behind the hero-foot strip,
          exactly as DESIGN.md ## Motion and design-preview/index.html describe.
          The compass is server-rendered into a slot that reserves its square,
          so there is no layout shift; a tiny inline bootstrap loads the
          behaviour on first interaction and costs no first-load JS. */}
      <section className={s.heroStage} aria-labelledby="hero-title">
        <Container>
          <div className={s.heroWrap}>
            <div className={s.heroHead}>
              <Heading level={1} id="hero-title">
                Find your way forward.
              </Heading>
              <Text variant="lead" muted className={s.heroSub}>
                One team for your website, SEO, POS system, app and software, so
                you always know who to call.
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
            <div className={s.compassSlot}>
              <CompassSvg />
            </div>
          </div>
        </Container>
        {/* Hero-foot strip: the short version. The compass's lower third sinks
            behind it (DESIGN.md ## Motion line 133). */}
        <div className={s.heroFoot}>
          <ul className={s.heroFootList} aria-label="The short version">
            <li>
              <b>Plain words</b>, no jargon
            </li>
            <li>
              <b>One team</b> for all six services
            </li>
            <li>
              <b>A real person</b> replies
            </li>
          </ul>
        </div>
      </section>

      {/* What we do (six services) */}
      <Section surface="tile" aria-labelledby="services-title">
        <Container>
          <div className={s.sectionHead}>
            <Heading level={2} id="services-title">
              What we do
            </Heading>
            <Text variant="lead" muted>
              Six things your business needs online. One team to build them and
              one number to call when you need a hand.
            </Text>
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
                      <span className={s.srOnly}>Learn about </span>
                      {service.name}
                    </Link>
                  </div>
                </Card>
              </li>
            ))}
          </ul>
          <div className={s.sectionFoot}>
            <ButtonLink href="/services/" variant="secondary">
              See all services
            </ButtonLink>
          </div>
        </Container>
      </Section>

      {/* Why Compass Digital */}
      <Section aria-labelledby="why-title">
        <Container>
          <div className={s.sectionHead}>
            <Heading level={2} id="why-title">
              Why Compass Digital
            </Heading>
            <Text variant="lead" muted>
              No middleman, no lock-in. You talk to the people doing the work,
              and everything we build is yours to keep.
            </Text>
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

      {/* Who we help */}
      <Section surface="tile" aria-labelledby="industries-title">
        <Container>
          <div className={s.sectionHead}>
            <Heading level={2} id="industries-title">
              Who we help
            </Heading>
            <Text variant="lead" muted>
              We build for the trades we know well.
            </Text>
          </div>
          <ul className={s.industries}>
            {industries.map((industry) => (
              <li key={industry.href}>
                <Link href={industry.href} more>
                  {industry.name}
                </Link>
              </li>
            ))}
          </ul>
          <ButtonLink href="/industries/" variant="secondary">
            Find your industry
          </ButtonLink>
        </Container>
      </Section>

      {/* Our work */}
      <Section aria-labelledby="work-title">
        <Container>
          <div className={s.sectionHead}>
            <Heading level={2} id="work-title">
              Our work
            </Heading>
            <Text variant="lead" muted>
              A look at what we have built — real client work and demo sites
              that show what we can do. Demo sites are labelled “Demo site”; see
              Work.
            </Text>
          </div>
          <ButtonLink href="/work/" variant="secondary">
            See our work
          </ButtonLink>
        </Container>
      </Section>

      {/* Close — one clear next step */}
      <Section surface="stage" aria-labelledby="close-title">
        <Container>
          <div className={s.closeCta}>
            <Heading level={2} id="close-title">
              Not sure where to start? That&rsquo;s what the first call is for.
            </Heading>
            <Text variant="lead" muted>
              Book a free 30-minute video call. We&rsquo;ll talk through what
              you need, what it might cost, and the best next step. No pressure,
              no jargon.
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
                Message us on WhatsApp
                <span className={s.srOnly}> (opens in a new tab)</span>
              </ButtonLink>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
