import type { Metadata } from "next";
import { Suspense } from "react";
import { draftMode } from "next/headers";
import {
  Container,
  Section,
  Heading,
  Text,
  ButtonLink,
} from "@/components/ui";
import { DraftBanner } from "@/components/content/DraftBanner";
import { WorkCard } from "@/components/content/WorkCard";
import { getWork } from "@/lib/content";
import s from "./page.module.css";

/**
 * Work showcase (COMDIGIT-154.6). The designed /work/ index: a grid of our
 * work, built from docs/content/pages/work.md. Items come from the content
 * store (COMDIGIT-161) through the getWork loader, so the team can add them in
 * the admin (the demo sites are added in 154.7).
 *
 * Real client work is featured first and links to its case study; demo sites
 * are labelled "Demo site" and open the live sample in a new tab. Drafts never
 * show on the live site (the loader drops them); an editor sees them through
 * the gated Draft Mode preview.
 *
 * The hero and the work blocks share one section (single vertical rhythm, with
 * internal gaps) so there is no dead space above an empty grid. A static shell
 * wraps a Suspense list that reads Draft Mode at request time.
 */

const WHATSAPP = "https://wa.me/94763651998";

export const metadata: Metadata = {
  title: "Our Work | Compass Digital",
  description:
    "A look at websites, stores and platforms we've built, including our work for CeylonPrivé Travels. See what we can build for you.",
  alternates: { canonical: "/work/" },
};

async function WorkBlocks() {
  const { isEnabled } = await draftMode();
  const work = await getWork({ includeDrafts: isEnabled });
  const clientWork = work.filter((w) => w.isClientWork);
  const demos = work.filter((w) => !w.isClientWork);

  return (
    <>
      {isEnabled && <DraftBanner />}
      <div className={s.blocks}>
        {clientWork.length > 0 && (
          <section className={s.block} aria-labelledby="client-title">
            <Heading level={2} id="client-title" className={s.blockHead}>
              Featured client work
            </Heading>
            <ul className={s.grid}>
              {clientWork.map((item) => (
                <WorkCard key={item.slug} item={item} />
              ))}
            </ul>
          </section>
        )}

        <section className={s.block} aria-labelledby="built-title">
          <Heading level={2} id="built-title" className={s.blockHead}>
            What we&rsquo;ve built
          </Heading>
          {demos.length > 0 ? (
            <ul className={s.grid}>
              {demos.map((item) => (
                <WorkCard key={item.slug} item={item} />
              ))}
            </ul>
          ) : (
            <Text muted className={s.empty}>
              We&rsquo;re adding our work here &mdash; check back soon.
            </Text>
          )}
        </section>
      </div>
    </>
  );
}

export default function WorkShowcase() {
  return (
    <>
      <Section aria-labelledby="work-title">
        <Container>
          <div className={s.hero}>
            <Heading level={1} id="work-title">
              Real businesses, real results.
            </Heading>
            <Text variant="lead" muted className={s.heroSub}>
              A look at what we build. Where it&rsquo;s work for a real client,
              we say so and link to the full story. The rest are demo sites
              we&rsquo;ve built to show what we can do.
            </Text>
          </div>
          <Suspense
            fallback={<div className={s.fallback} aria-hidden="true" />}
          >
            <WorkBlocks />
          </Suspense>
        </Container>
      </Section>

      <Section surface="stage" aria-labelledby="close-title">
        <Container>
          <div className={s.closeCta}>
            <Heading level={2} id="close-title">
              Want something like this?
            </Heading>
            <Text variant="lead" muted>
              Book a free 30-minute call. Tell us what you&rsquo;re after and
              we&rsquo;ll show you how we&rsquo;d build it, and a fixed quote.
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
