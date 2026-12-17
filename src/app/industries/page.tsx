import type { Metadata } from "next";
import {
  Container,
  Section,
  Heading,
  Text,
  ButtonLink,
  Link,
  Card,
} from "@/components/ui";
import s from "./page.module.css";

/**
 * Industries hub (154.4). Static Server Component built word for word from the
 * approved copy in docs/content/pages/industries.md. Tokens and base
 * components only; no motion, no Client Component.
 */
export const metadata: Metadata = {
  title: "Industries We Serve | Compass Digital",
  description:
    "Websites, POS, e-commerce and software built for retail, restaurants, travel, e-commerce brands and SMEs. Fixed quote on request.",
  alternates: { canonical: "/industries/" },
};

const WHATSAPP = "https://wa.me/94763651998";

const industries = [
  {
    name: "Retail shops",
    href: "/industries/retail-shops/",
    body: "Billing, stock and a website that brings shoppers in.",
  },
  {
    name: "Restaurants & cafés",
    href: "/industries/restaurants-and-cafes/",
    body: "Quick table billing, online orders and a site that fills seats.",
  },
  {
    name: "Travel & tourism",
    href: "/industries/travel-and-tourism/",
    body: "Beautiful, fast sites that win direct bookings.",
  },
  {
    name: "E-commerce brands",
    href: "/industries/ecommerce-brands/",
    body: "Online stores built to sell and to rank.",
  },
  {
    name: "Corporates & SMEs",
    href: "/industries/corporates-and-smes/",
    body: "Professional websites and dependable software.",
  },
] as const;

export default function Industries() {
  return (
    <>
      {/* Hero */}
      <Section aria-labelledby="hero-title">
        <Container>
          <div className={s.hero}>
            <Heading level={1} id="hero-title">
              Built for your line of work, not a one-size-fits-all template.
            </Heading>
            <Text variant="lead" muted className={s.heroSub}>
              Different trades have different problems. A shop needs a fast
              till; a tour operator needs direct bookings. We build around the
              way your business actually works.
            </Text>
          </div>
        </Container>
      </Section>

      {/* The industries we know */}
      <Section aria-labelledby="list-title">
        <Container>
          <div className={s.sectionHead}>
            <Heading level={2} id="list-title">
              The industries we know
            </Heading>
          </div>
          <ul className={s.grid}>
            {industries.map((item) => (
              <li key={item.href}>
                <Card className={s.card}>
                  <Heading level={3} size="h4">
                    <Link href={item.href} className={s.cardLink}>
                      {item.name}
                    </Link>
                  </Heading>
                  <Text muted>{item.body}</Text>
                </Card>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Don't see your trade? */}
      <Section aria-labelledby="other-title">
        <Container>
          <div className={s.prose}>
            <Heading level={2} id="other-title">
              Don&rsquo;t see your trade?
            </Heading>
            <Text muted>
              We work with businesses of all kinds. If your line of work
              isn&rsquo;t listed, tell us what you do and we&rsquo;ll say
              honestly whether we&rsquo;re a good fit.
            </Text>
          </div>
        </Container>
      </Section>

      {/* Close — one clear next step */}
      <Section surface="stage" aria-labelledby="close-title">
        <Container>
          <div className={s.closeCta}>
            <Heading level={2} id="close-title">
              Let&rsquo;s talk about your business.
            </Heading>
            <Text variant="lead" muted>
              Book a free 30-minute call. Tell us your trade and we&rsquo;ll
              point you to the right setup and a fixed quote.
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
