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
 * Retail shops industry page (154.4). Static Server Component built word for
 * word from the approved copy in docs/content/pages/retail-shops.md. Tokens
 * and base components only; no motion, no Client Component.
 */
export const metadata: Metadata = {
  title: "Websites & POS for Retail Shops | Compass Digital",
  description:
    "Fast billing, live stock and a website that brings shoppers in, built for independent retail shops. Ask for a quote.",
  alternates: { canonical: "/industries/retail-shops/" },
};

const WHATSAPP = "https://wa.me/94763651998";

type Need = { title: ReactNode; body: string };

const needs: readonly Need[] = [
  {
    title: <Link href="/services/pos-systems/">A fast till.</Link>,
    body: "Quick billing and live stock, so the queue keeps moving and you never oversell.",
  },
  {
    title: "Works offline.",
    body: "Keep billing through an internet or power cut.",
  },
  {
    title: (
      <Link href="/services/website-design-and-development/">
        A website that brings shoppers in.
      </Link>
    ),
    body: "Easy to find on Google, with your opening hours, products and directions.",
  },
  {
    title: (
      <Link href="/services/ecommerce-websites/">
        Sell online too, if you want.
      </Link>
    ),
    body: "Add an online store when you're ready.",
  },
] as const;

export default function RetailShops() {
  return (
    <>
      <Section aria-labelledby="hero-title">
        <Container>
          <div className={s.hero}>
            <Heading level={1} id="hero-title">
              Sell faster at the counter, and get found before customers leave
              home.
            </Heading>
            <Text variant="lead" muted className={s.heroSub}>
              A POS that&rsquo;s quick at the till and a website that brings
              people through the door, built for independent shops.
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
              What your shop needs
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
              Why shops work with us
            </Heading>
            <Text muted>
              One team for your till and your website, so they fit together and
              there&rsquo;s one number to call. Fixed quotes, no lock-in, and
              everything is yours to keep.
            </Text>
          </div>
        </Container>
      </Section>

      <Section surface="stage" aria-labelledby="close-title">
        <Container>
          <div className={s.closeCta}>
            <Heading level={2} id="close-title">
              See it set up for your shop.
            </Heading>
            <Text variant="lead" muted>
              Book a free 30-minute call. Tell us what you sell and we&rsquo;ll
              show you the right till-and-website setup and a fixed quote.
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
