import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import { Container, Section, Heading, Text, ButtonLink, Link, Card } from "@/components/ui";
import { ContactActions } from "@/components/ContactActions";
import { CompassSvg } from "@/components/CompassSvg";
import { site } from "@/config/site";
import { phoneHref } from "@/lib/contact/links";
import { trackAttrs } from "@/lib/analytics/events";
import s from "./home.module.css";

/**
 * Home page. Static Server Component built from the approved copy in
 * docs/content/pages/home.md (154.4). The hero carries the one immersive
 * moment — the compass (154.5) — in a slot that reserves its square space so
 * there is no layout shift. Only that child is a Client Component.
 */
export const metadata: Metadata = pageMetadata({
  title: "Compass Digital — Websites, SEO, POS & Software, One Team",
  description: "Websites, SEO, POS systems, apps and custom software, built and supported by one team. Fixed quotes, no lock-in, and a free 30-minute call to start.",
  path: "/",
  brandInTitle: true,
});

/* Each line opens with the owner's problem, then what we do about it
   (DESIGN.md ## Voice). What we do is from facts.md ## the six services. */
const services = [
  {
    name: "Website design",
    desc: "No website, or one that looks out of date? Get a fast site you can update yourself.",
    href: "/services/website-design-and-development/",
  },
  {
    name: "SEO",
    desc: "Customers can’t find you on Google? We do honest, measurable work to get you found.",
    href: "/services/seo/",
  },
  {
    name: "POS systems",
    desc: "Still billing by hand? Get quick billing, live stock and clear reports, even offline.",
    href: "/services/pos-systems/",
  },
  {
    name: "Mobile apps",
    desc: "Need an app for your customers or your team? We build for Android and iPhone.",
    href: "/services/mobile-app-development/",
  },
  {
    name: "E-commerce",
    desc: "Want to sell online? Get a secure store with the payment options customers already use.",
    href: "/services/ecommerce-websites/",
  },
  {
    name: "Custom software",
    desc: "Outgrown your spreadsheets? Get a system built around how your team works.",
    href: "/services/custom-software/",
  },
] as const;

/* Confirmed promises only (facts.md ## Headline numbers / promises). */
const reasons = [
  {
    title: "Fixed quotes, no surprises.",
    body: "You know the full price before any work starts.",
  },
  {
    title: "100% yours to keep.",
    body: "The code, the content and the domain are yours. No lock-in.",
  },
  {
    title: "One team to call.",
    body: "Six services under one roof, so there’s no chasing three suppliers to fix one problem.",
  },
  {
    title: "Still here after launch.",
    body: "We support what we build, and you talk to the people who built it.",
  },
  {
    title: "Built to be fast.",
    body: "Every site is built to load in under two seconds on mobile and to score 95+ on Google’s speed check.",
  },
] as const;

/* Sites we designed and built to show what we can do (facts.md ## Clients &
   work). None is a client, so the section says why they exist and never calls
   them customers. Images: public/images/work/<slug>.webp and <slug>-phone.webp. */
const previews = [
  { slug: "temper-tide", kind: "Restaurant website", name: "Temper & Tide", url: "https://compass-restaurant.vercel.app" },
  { slug: "kottamba", kind: "Beach resort website", name: "Kottamba", url: "https://compass-resort.vercel.app" },
  { slug: "ratna-house", kind: "Jewellery shop website", name: "Ratna House", url: "https://ratna-house-gems-jewellery.vercel.app" },
  { slug: "kaolin", kind: "Fashion store website", name: "KAOLIN", url: "https://compass-fashion.vercel.app" },
  { slug: "saffron-lotus", kind: "Wedding planner website", name: "Saffron & Lotus", url: "https://saffron-lotus-wedding.vercel.app" },
] as const;

/* The same three steps as /get-a-quote/ ("What happens next"). */
const steps = [
  { title: "You tell us what you need.", body: "Use our short form, or send a WhatsApp message." },
  { title: "We talk it through.", body: "A free 30-minute call to understand your business." },
  { title: "You get a fixed quote.", body: "Clear pricing before any work starts." },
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
      <section
        className={`${s.heroStage} cd-hero-motion`}
        aria-labelledby="hero-title"
      >
        <Container>
          <div className={s.heroWrap}>
            <div className={s.heroHead}>
              <Heading level={1} id="hero-title" className="cd-hero-rise cd-hero-rise-1">
                Find your way forward.
              </Heading>
              <Text
                variant="lead"
                muted
                className={`${s.heroSub} cd-hero-rise cd-hero-rise-2`}
              >
                One team for your website, SEO, POS system, app and software, so
                you always know who to call.
              </Text>
              <div className={`${s.heroActions} cd-hero-rise cd-hero-rise-3`}>
                <ContactActions page="Home" onStage />
              </div>
              <Text muted className={s.heroCall}>
                Or call{" "}
                <Link
                  href={phoneHref()}
                  className={s.callLink}
                  {...trackAttrs("call_click", "Home")}
                >
                  {site.contact.phoneDisplay}
                </Link>
              </Text>
            </div>
            <div className={`${s.compassSlot} cd-hero-compass`}>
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
              <li key={service.href} className={s.service}>
                <Card className={s.onTileCard}>
                  <Heading level={3} size="h4">
                    <Link href={service.href} more className={s.cardLink}>
                      {service.name}
                    </Link>
                  </Heading>
                  <Text muted>{service.desc}</Text>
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
              We’re a software team based in Colombo, Sri Lanka, working with
              businesses here and worldwide. You deal with us directly, never a
              middleman.
            </Text>
          </div>
          <ul className={s.reasons}>
            {reasons.map((reason) => (
              <li key={reason.title} className={s.reason}>
                <Heading level={3}>{reason.title}</Heading>
                <Text variant="lead" muted>
                  {reason.body}
                </Text>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Our work — the page's black middle stage */}
      <Section surface="stage" className={s.workStage} aria-labelledby="work-title">
        <Container>
          <div className={s.sectionHead}>
            <Heading level={2} id="work-title">
              See what we can build
            </Heading>
            <Text variant="lead" muted>
              We designed and built these sites to show what’s possible for a
              business like yours. Open one and try it on your phone.
            </Text>
          </div>
          <ul className={s.previews}>
            {previews.map((item) => (
              <li key={item.slug} className={s.preview}>
                <div className={s.screens}>
                  {/* Plain lazy <img>, as in WorkCard: pre-sized static WebP
                      keeps next/image's client code out of the JS budget. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    className={s.desktopShot}
                    src={`/images/work/${item.slug}.webp`}
                    alt={`${item.name}, a ${item.kind.toLowerCase()}, on a computer screen`}
                    width={1200}
                    height={750}
                    loading="lazy"
                    decoding="async"
                  />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    className={s.phoneShot}
                    src={`/images/work/${item.slug}-phone.webp`}
                    alt="The same site on a phone"
                    width={390}
                    height={844}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <Heading level={3} size="h4">
                  <Link
                    href={item.url}
                    more
                    className={s.cardLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${item.kind}: open ${item.name} (opens in a new tab)`}
                  >
                    {item.kind}
                  </Link>
                </Heading>
              </li>
            ))}
          </ul>
          <div className={s.sectionFoot}>
            <ButtonLink href="/work/" variant="secondary" onStage>
              See all our work
            </ButtonLink>
          </div>
        </Container>
      </Section>

      {/* Who we help */}
      <Section surface="tile" aria-labelledby="industries-title">
        <Container>
          <div className={s.split}>
            <div className={s.splitHead}>
              <Heading level={2} id="industries-title">
                Who we help
              </Heading>
              <Text variant="lead" muted>
                Find your line of work and see what would help you most.
              </Text>
              <ButtonLink href="/industries/" variant="secondary">
                Find your industry
              </ButtonLink>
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
          </div>
        </Container>
      </Section>

      {/* Close — one clear next step, and what happens after it */}
      <Section surface="stage" aria-labelledby="close-title">
        <Container>
          <div className={s.split}>
            <div className={s.splitHead}>
              <Heading level={2} id="close-title">
                Not sure where to start? That&rsquo;s what the first call is for.
              </Heading>
              <Text variant="lead" muted>
                It&rsquo;s free, it takes 30 minutes, and we reply within one
                working day. No pressure, no jargon.
              </Text>
              <div className={s.closeActions}>
                <ContactActions page="Home" onStage dot />
              </div>
              <Text muted>
                Or call{" "}
                <Link
                  href={phoneHref()}
                  className={s.callLink}
                  {...trackAttrs("call_click", "Home")}
                >
                  {site.contact.phoneDisplay}
                </Link>
              </Text>
            </div>
            <div>
              <ol className={s.steps} aria-label="What happens next">
                {steps.map((step) => (
                  <li key={step.title}>
                    <Heading level={3} size="h4">
                      {step.title}
                    </Heading>
                    <Text muted>{step.body}</Text>
                  </li>
                ))}
              </ol>
              <Link href="/process/" more>
                See how we work
              </Link>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
