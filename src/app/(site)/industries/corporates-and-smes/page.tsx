import type { Metadata } from "next";
import type { ReactNode } from "react";
import {
  Container,
  Section,
  Heading,
  Text,
  ButtonLink,
  Link,
} from "@/components/ui";
import s from "../industry.module.css";

/**
 * Corporates & SMEs industry page (154.4). Static Server Component built word
 * for word from the approved copy in docs/content/pages/corporates-and-smes.md.
 * Tokens and base components only; no motion, no Client Component.
 */
export const metadata: Metadata = {
  title: "Websites & Software for Corporates & SMEs | Compass Digital",
  description:
    "Professional websites and dependable business software for corporates and SMEs. Clear, reliable, built to last. Ask for a quote.",
  alternates: { canonical: "/industries/corporates-and-smes/" },
};

const WHATSAPP = "https://wa.me/94763651998";

type Need = { title: ReactNode; body: string };

const needs: readonly Need[] = [
  {
    title: (
      <Link href="/services/website-design-and-development/">
        A professional website.
      </Link>
    ),
    body: "Clear, fast and trustworthy, the way your business should look online.",
  },
  {
    title: <Link href="/services/custom-software/">Software that fits.</Link>,
    body: "Systems built around your process when spreadsheets and off-the-shelf tools stop coping.",
  },
  {
    title: (
      <Link href="/services/mobile-app-development/">An app, if it helps.</Link>
    ),
    body: "For your customers or your team.",
  },
  {
    title: "Dependable support.",
    body: "We're here after launch, and you talk to the people who did the work.",
  },
] as const;

export default function CorporatesAndSmes() {
  return (
    <>
      <Section aria-labelledby="hero-title">
        <Container>
          <div className={s.hero}>
            <Heading level={1} id="hero-title">
              A professional website and software your business can rely on.
            </Heading>
            <Text variant="lead" muted className={s.heroSub}>
              A website that represents you well and dependable software that
              fits how your team works, from one team you can actually reach.
            </Text>
            <div className={s.heroActions}>
              <ButtonLink href="/get-a-quote/">Get a free quote</ButtonLink>
            </div>
          </div>
        </Container>
      </Section>

      <Section surface="tile" aria-labelledby="needs-title">
        <Container>
          <div className={s.sectionHead}>
            <Heading level={2} id="needs-title">
              What corporates and SMEs need
            </Heading>
          </div>
          <ul className={s.needs}>
            {needs.map((need, i) => (
              <li key={i} className={s.need}>
                <Text as="span" className={s.needTitle}>
                  {need.title}
                </Text>
                <Text as="span" muted>
                  {need.body}
                </Text>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section aria-labelledby="why-title">
        <Container>
          <div className={s.prose}>
            <Heading level={2} id="why-title">
              Why companies work with us
            </Heading>
            <Text muted>
              One team for your website and your systems, so the pieces fit and
              there&rsquo;s one number to call. Fixed quotes, no lock-in, and
              it&rsquo;s all yours to keep.
            </Text>
          </div>
        </Container>
      </Section>

      <Section surface="stage" aria-labelledby="close-title">
        <Container>
          <div className={s.closeCta}>
            <Heading level={2} id="close-title">
              Let&rsquo;s make your systems work for you.
            </Heading>
            <Text variant="lead" muted>
              Book a free 30-minute call. Tell us what&rsquo;s slowing your team
              down and we&rsquo;ll suggest the best fix and a fixed quote.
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
