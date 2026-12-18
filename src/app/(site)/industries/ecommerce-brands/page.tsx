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
 * E-commerce brands industry page (154.4). Static Server Component built word
 * for word from the approved copy in docs/content/pages/ecommerce-brands.md.
 * Tokens and base components only; no motion, no Client Component.
 */
export const metadata: Metadata = {
  title: "E-commerce for Growing Brands | Compass Digital",
  description:
    "Online stores built to sell and to rank, for growing e-commerce brands. Faster pages, the right payments, more orders. Ask for a quote.",
  alternates: { canonical: "/industries/ecommerce-brands/" },
};

const WHATSAPP = "https://wa.me/94763651998";

type Need = { title: ReactNode; body: string };

const needs: readonly Need[] = [
  {
    title: <Link href="/services/ecommerce-websites/">A fast store.</Link>,
    body: "Slow pages lose sales; yours is built to load quickly.",
  },
  {
    title: <Link href="/services/seo/">Found on Google.</Link>,
    body: "Product and category pages built to rank, so people find what you sell.",
  },
  {
    title: "The right payments.",
    body: "Set up for the payment options your customers already use.",
  },
  {
    title: "Easy to run and grow.",
    body: "Add products and update stock yourself, and add features as you scale.",
  },
  {
    title: "Yours to keep.",
    body: "The store and the domain are 100% yours. No lock-in.",
  },
] as const;

export default function EcommerceBrands() {
  return (
    <>
      <Section aria-labelledby="hero-title">
        <Container>
          <div className={s.hero}>
            <Heading level={1} id="hero-title">
              An online store built to sell, fast, findable, and yours to grow.
            </Heading>
            <Text variant="lead" muted className={s.heroSub}>
              A store that loads fast, ranks on Google and takes the payments
              your customers use, built for brands that want to grow.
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
              What a growing brand needs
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
              Why brands work with us
            </Heading>
            <Text muted>
              One team for your store and your search, so growth isn&rsquo;t
              held up waiting on two suppliers. Fixed quotes, and everything is
              yours.
            </Text>
          </div>
        </Container>
      </Section>

      <Section surface="stage" aria-labelledby="close-title">
        <Container>
          <div className={s.closeCta}>
            <Heading level={2} id="close-title">
              Ready to grow your store?
            </Heading>
            <Text variant="lead" muted>
              Book a free 30-minute call. Tell us where you want to get to and
              we&rsquo;ll map out the store and a fixed quote.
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
