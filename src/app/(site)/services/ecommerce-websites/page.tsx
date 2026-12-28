import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import { PageSchema } from "@/components/JsonLd";
import { Container, Section, Heading, Text, Link } from "@/components/ui";
import { ContactActions } from "@/components/ContactActions";
import s from "./page.module.css";

/**
 * E-commerce websites service page (154.4). Static Server Component built word
 * for word from the approved copy in docs/content/pages/ecommerce-websites.md.
 * Tokens and base components only; no motion, no Client Component. Mirrors the
 * mobile app development, POS systems and SEO service pages.
 */
export const metadata: Metadata = pageMetadata({
  title: "E-commerce Website Development | Compass Digital",
  description: "Start selling online with a fast, secure store, the right payment options for your customers, and easy stock control. Ask for a quote.",
  path: "/services/ecommerce-websites/",
  brandInTitle: true,
});

export default function EcommerceWebsites() {
  return (
    <>
      <PageSchema
        path="/services/ecommerce-websites/"
        service={{
          name: "E-commerce Website Development",
          description:
            "Start selling online with a fast, secure store, the right payment options for your customers, and easy stock control. Ask for a quote.",
          path: "/services/ecommerce-websites/",
        }}
      />
      {/* Hero */}
      <Section aria-labelledby="hero-title">
        <Container>
          <div className={s.hero}>
            <Heading level={1} id="hero-title">
              Start selling online, without needing a tech team to run it.
            </Heading>
            <Text variant="lead" muted className={s.heroSub}>
              A fast, secure online store with the payment options your customers
              already use, and stock you can manage yourself.
            </Text>
            <div className={s.heroActions}>
              <ContactActions page="Ecommerce websites" actions={["freeCall"]} />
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
              A lot of online stores are slow, awkward to run, and only take payment
              methods half your customers don&rsquo;t have. Sales slip away at the
              checkout.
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
            <li className={s.benefit}>
              <Text as="span" className={s.benefitTitle}>
                Fast and secure.
              </Text>
              <Text as="span" muted>
                Built to load quickly and to keep customer details safe.
              </Text>
            </li>
            <li className={s.benefit}>
              <Text as="span" className={s.benefitTitle}>
                The right payments.
              </Text>
              <Text as="span" muted>
                Set up with the payment options customers in your market actually
                use.
              </Text>
            </li>
            <li className={s.benefit}>
              <Text as="span" className={s.benefitTitle}>
                Easy stock control.
              </Text>
              <Text as="span" muted>
                Add products, update prices and watch stock without a developer.
              </Text>
            </li>
            <li className={s.benefit}>
              <Text as="span" className={s.benefitTitle}>
                Built to be found.
              </Text>
              <Text as="span" muted>
                Search-friendly from the start, so people can find your products.
                (Full <Link href="/services/seo/">SEO</Link>.)
              </Text>
            </li>
            <li className={s.benefit}>
              <Text as="span" className={s.benefitTitle}>
                Yours to keep.
              </Text>
              <Text as="span" muted>
                The store, the content and the domain are 100% yours.
              </Text>
            </li>
          </ul>
        </Container>
      </Section>

      {/* Works with your counter / Who it's for */}
      <Section surface="tile" aria-label="Works with your counter, and who it's for">
        <Container>
          <div className={s.twoCol}>
            <div className={s.prose}>
              <Heading level={2} id="counter-title">
                Works with your counter
              </Heading>
              <Text muted>
                Selling in a shop too? Your online store can line up with your{" "}
                <Link href="/services/pos-systems/">POS system</Link>, so stock and
                sales stay in step.
              </Text>
            </div>
            <div className={s.prose}>
              <Heading level={2} id="who-title">
                Who it&rsquo;s for
              </Heading>
              <Text muted>
                Growing brands and shops ready to{" "}
                <Link href="/industries/ecommerce-brands/">sell online</Link>. We
                work with clients worldwide, remotely, with local payment knowledge
                for Sri Lanka.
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
              Ready to sell online?
            </Heading>
            <Text variant="lead" muted>
              Book a free 30-minute call and we&rsquo;ll map out your store and a
              fixed quote, with no obligation.
            </Text>
            <div className={s.heroActions}>
              <ContactActions page="Ecommerce websites" onStage dot />
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
