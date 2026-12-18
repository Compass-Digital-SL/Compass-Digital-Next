import type { Metadata } from "next";
import { Container, Section, Heading, Text, ButtonLink, Link } from "@/components/ui";
import s from "./page.module.css";

/**
 * POS systems service page (154.4). Static Server Component built word for word
 * from the approved copy in docs/content/pages/pos-systems.md. Tokens and base
 * components only; no motion, no Client Component.
 */
export const metadata: Metadata = {
  title: "POS Systems — Billing & Stock | Compass Digital",
  description:
    "Fast, reliable POS for shops and restaurants: quick billing, live stock, clear reports, and it keeps working offline. Ask for a demo quote.",
  alternates: { canonical: "/services/pos-systems/" },
};

const WHATSAPP = "https://wa.me/94763651998";

type Benefit = { title: string; body: string };

const benefits: readonly Benefit[] = [
  {
    title: "Quick billing.",
    body: "Serve the queue fast, even at the busiest time.",
  },
  {
    title: "Live stock.",
    body: "Know what you have and what's running low, in real time.",
  },
  {
    title: "Clear reports.",
    body: "See your sales, best-sellers and quiet days without a spreadsheet.",
  },
  {
    title: "Works offline.",
    body: "Keeps billing through an internet cut or power dip, then catches up when you're back.",
  },
] as const;

export default function PosSystems() {
  return (
    <>
      {/* Hero */}
      <Section aria-labelledby="hero-title">
        <Container>
          <div className={s.hero}>
            <Heading level={1} id="hero-title">
              Bill in seconds, know your stock, and keep selling even when the
              internet drops.
            </Heading>
            <Text variant="lead" muted className={s.heroSub}>
              A point-of-sale system for shops and restaurants that&rsquo;s quick
              at the counter, honest about your stock, and doesn&rsquo;t stop when
              the connection does.
            </Text>
            <div className={s.heroActions}>
              <ButtonLink href="/get-a-quote/">Ask for a demo quote</ButtonLink>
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
              A slow till holds up the queue. Guesswork on stock costs you money.
              And a POS that dies the moment the internet or power drops costs you
              sales.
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

      {/* Built for how you work / Who it's for */}
      <Section surface="tile" aria-label="How we set it up, and who it's for">
        <Container>
          <div className={s.twoCol}>
            <div className={s.prose}>
              <Heading level={2} id="built-title">
                Built for how you really work
              </Heading>
              <Text muted>
                We set it up around your counter, your products and your team, not
                a generic template. Prices and totals show in your currency, with
                examples in Sri Lankan rupees for shops here.
              </Text>
            </div>
            <div className={s.prose}>
              <Heading level={2} id="who-title">
                Who it&rsquo;s for
              </Heading>
              <Text muted>
                <Link href="/industries/retail-shops/">Retail shops</Link> and{" "}
                <Link href="/industries/restaurants-and-cafes/">
                  restaurants &amp; caf&eacute;s
                </Link>
                .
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
              See it working for your shop.
            </Heading>
            <Text variant="lead" muted>
              Book a free 30-minute call and we&rsquo;ll walk you through a demo
              and a fixed quote. Tell us your trade and we&rsquo;ll show you the
              setup that fits.
            </Text>
            <div className={s.heroActions}>
              <ButtonLink href="/get-a-quote/" onStage>
                Ask for a demo quote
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
