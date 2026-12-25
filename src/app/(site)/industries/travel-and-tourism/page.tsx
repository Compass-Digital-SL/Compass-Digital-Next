import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import { PageSchema } from "@/components/JsonLd";
import type { ReactNode } from "react";
import {
  Container,
  Section,
  Heading,
  Text,
  Link,
} from "@/components/ui";
import { ContactActions } from "@/components/ContactActions";
import s from "../industry.module.css";

/**
 * Travel & tourism industry page (154.4). Static Server Component built word
 * for word from the approved copy in docs/content/pages/travel-and-tourism.md.
 * Tokens and base components only; no motion, no Client Component.
 *
 * The copy links the CeylonPrivé mention to /work/ceylonprive-travels/, but the
 * case-study template is built on the 161.2 content store (not merged yet), so
 * that page does not exist. To avoid a 404 the client is named as plain text
 * here; the link is added when the case study ships (154.6 / 161.2).
 */
export const metadata: Metadata = pageMetadata({
  title: "Websites for Travel & Tourism | Compass Digital",
  description: "Fast, beautiful websites and SEO for tour operators and hotels, built to win more direct bookings. See our work and ask for a quote.",
  path: "/industries/travel-and-tourism/",
  brandInTitle: true,
});

type Need = { title: ReactNode; body: string };

const needs: readonly Need[] = [
  {
    title: (
      <Link href="/services/website-design-and-development/">
        A site that sells the experience.
      </Link>
    ),
    body: "Fast-loading, with the photos and detail that make people book.",
  },
  {
    title: "Direct bookings.",
    body: "Take enquiries and bookings through your own site, so you keep more of every sale.",
  },
  {
    title: <Link href="/services/seo/">Found by travellers.</Link>,
    body: "SEO so you show up when people search for tours and stays.",
  },
  {
    title: "Built for a global audience.",
    body: "Fast everywhere, and ready for the payment methods international guests use.",
  },
] as const;

export default function TravelAndTourism() {
  return (
    <>
      <PageSchema path="/industries/travel-and-tourism/" />
      <Section aria-labelledby="hero-title">
        <Container>
          <div className={s.hero}>
            <Heading level={1} id="hero-title">
              Win direct bookings from travellers before an agency takes the
              cut.
            </Heading>
            <Text variant="lead" muted className={s.heroSub}>
              A fast, beautiful website and the search presence to match, so
              travellers find you and book with you directly.
            </Text>
            <div className={s.heroActions}>
              <ContactActions page="Travel & tourism" actions={["freeCall"]} />
            </div>
          </div>
        </Container>
      </Section>

      <Section surface="tile" aria-labelledby="needs-title">
        <Container>
          <div className={s.sectionHead}>
            <Heading level={2} id="needs-title">
              What tour operators and hotels need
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

      <Section aria-labelledby="built-title">
        <Container>
          <div className={s.prose}>
            <Heading level={2} id="built-title">
              We&rsquo;ve built for this trade
            </Heading>
            <Text muted>
              We built a custom web platform for CeylonPriv&eacute; Travels
              (Pvt) Ltd, a real travel client.
            </Text>
          </div>
        </Container>
      </Section>

      <Section surface="tile" aria-labelledby="why-title">
        <Container>
          <div className={s.prose}>
            <Heading level={2} id="why-title">
              Why travel businesses work with us
            </Heading>
            <Text muted>
              One team for your website and your search presence, with real
              experience in tourism here in Sri Lanka. Fixed quotes, no lock-in,
              yours to keep.
            </Text>
          </div>
        </Container>
      </Section>

      <Section surface="stage" aria-labelledby="close-title">
        <Container>
          <div className={s.closeCta}>
            <Heading level={2} id="close-title">
              Let&rsquo;s get you more direct bookings.
            </Heading>
            <Text variant="lead" muted>
              Book a free 30-minute call. Tell us about your tours or hotel and
              we&rsquo;ll map out the site and a fixed quote.
            </Text>
            <div className={s.actions}>
              <ContactActions page="Travel & tourism" onStage dot />
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
