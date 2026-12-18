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
 * Restaurants & cafés industry page (154.4). Static Server Component built word
 * for word from the approved copy in docs/content/pages/restaurants-and-cafes.md.
 * Tokens and base components only; no motion, no Client Component.
 */
export const metadata: Metadata = {
  title: "POS & Websites for Restaurants & Cafés | Compass Digital",
  description:
    "Quick table billing, kitchen tickets, online orders and a website that fills seats, for restaurants and cafés. Ask for a quote.",
  alternates: { canonical: "/industries/restaurants-and-cafes/" },
};

const WHATSAPP = "https://wa.me/94763651998";

type Need = { title: ReactNode; body: string };

const needs: readonly Need[] = [
  {
    title: <Link href="/services/pos-systems/">Fast table billing.</Link>,
    body: "Serve a full room without the queue backing up.",
  },
  {
    title: "Kitchen tickets.",
    body: "Orders go straight to the kitchen, clearly, with no lost dockets.",
  },
  {
    title: "Works offline.",
    body: "Keep serving through an internet or power cut.",
  },
  {
    title: (
      <Link href="/services/website-design-and-development/">
        A website that fills seats.
      </Link>
    ),
    body: "Your menu, hours and location, easy to find on Google.",
  },
  {
    title: (
      <Link href="/services/ecommerce-websites/">
        Online orders, if you want them.
      </Link>
    ),
    body: "Take orders through your own site.",
  },
] as const;

export default function RestaurantsAndCafes() {
  return (
    <>
      <Section aria-labelledby="hero-title">
        <Container>
          <div className={s.hero}>
            <Heading level={1} id="hero-title">
              Turn tables faster, take orders online, and fill more seats.
            </Heading>
            <Text variant="lead" muted className={s.heroSub}>
              Billing that keeps up with a full house, online orders, and a
              website that gets people booking, built for restaurants and
              caf&eacute;s.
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
              What your restaurant needs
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
              Why restaurants work with us
            </Heading>
            <Text muted>
              One team for your billing and your website, so they fit together.
              Fixed quotes, no lock-in, and it&rsquo;s all yours to keep.
            </Text>
          </div>
        </Container>
      </Section>

      <Section surface="stage" aria-labelledby="close-title">
        <Container>
          <div className={s.closeCta}>
            <Heading level={2} id="close-title">
              See it working at service.
            </Heading>
            <Text variant="lead" muted>
              Book a free 30-minute call. Tell us about your place and
              we&rsquo;ll show you the setup and a fixed quote.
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
