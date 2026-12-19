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
 * Work showcase (COMDIGIT-154.6, demo sites added in 154.7 Part B). The designed
 * /work/ index, built from docs/content/pages/work.md. Items come from the
 * content store (COMDIGIT-161) through the getWork loader, so the team can add
 * them in the admin.
 *
 * Real client work is featured first and links to its case study; demo sites are
 * labelled "Demo site" and open the live sample in a new tab. With ~60 items the
 * demos are grouped by trade (the entry's `industry`), with a heading per group
 * and a plain-anchor jump list at the top that works without JS. Within a group,
 * featured items come first (154.7 step 9). Drafts never show on the live site
 * (the loader drops them); an editor sees them through the gated Draft Mode
 * preview.
 *
 * Featured demos and our single own product (Acync Ravers → "Our product") are
 * marked here at page level, not by content-type fields — a deliberate 154.7
 * decision to avoid changing the work schema (flagged in NOW.md for the owner).
 *
 * The hero and the work blocks share one section (single vertical rhythm, with
 * internal gaps) so there is no dead space above an empty grid. A static shell
 * wraps a Suspense list that reads Draft Mode at request time.
 */

const WHATSAPP = "https://wa.me/94763651998";

/** Trade groups, in display order — the `industry` values written in 154.7. */
const GROUP_ORDER = [
  "Food & drink",
  "Hotels, stays & travel",
  "Shops & retail",
  "Health & clinics",
  "Beauty & wellness",
  "Home services & trades",
  "Cars & transport",
  "Property, events & other",
] as const;

/** Featured demo sites, shown first within their trade group (facts.md ★). */
const FEATURED = new Set([
  "temper-tide",
  "kottamba",
  "ceylon-trails",
  "kaolin",
  "ratna-house",
  "saffron-lotus",
]);

/** Our own product (not a demo, not a client): labelled "Our product". */
const PRODUCT = new Set(["acyncravers"]);

/** A stable DOM id for a trade group, for the jump-list anchors. */
function groupId(group: string): string {
  return (
    "trade-" +
    group
      .toLowerCase()
      .replace(/&/g, "and")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
  );
}

export const metadata: Metadata = {
  title: "Our Work | Compass Digital",
  description:
    "A look at websites, stores and platforms we've built, including our work for CeylonPrivé Travels. See what we can build for you.",
  alternates: { canonical: "/work/" },
};

/** Featured demos first, then A→Z by title (locale-aware, case-insensitive). */
function byFeaturedThenTitle(a: { slug: string; title: string }, b: { slug: string; title: string }) {
  const fa = FEATURED.has(a.slug) ? 0 : 1;
  const fb = FEATURED.has(b.slug) ? 0 : 1;
  if (fa !== fb) return fa - fb;
  return a.title.localeCompare(b.title, "en", { sensitivity: "base" });
}

async function WorkBlocks() {
  const { isEnabled } = await draftMode();
  const work = await getWork({ includeDrafts: isEnabled });
  const clientWork = work.filter((w) => w.isClientWork);
  const demos = work.filter((w) => !w.isClientWork);

  // Group demos by trade group (their `industry`): the known groups in order,
  // then any unexpected group appended so nothing silently disappears.
  const known = GROUP_ORDER.filter((g) => demos.some((d) => d.industry === g));
  const extra = [...new Set(demos.map((d) => d.industry))].filter(
    (g) => !GROUP_ORDER.includes(g as (typeof GROUP_ORDER)[number]),
  );
  const groups = [...known, ...extra].map((group) => ({
    group,
    id: groupId(group),
    items: demos.filter((d) => d.industry === group).sort(byFeaturedThenTitle),
  }));

  const jump = [
    ...(clientWork.length > 0
      ? [{ id: "featured-client", label: "Featured client work" }]
      : []),
    ...groups.map((g) => ({ id: g.id, label: g.group })),
  ];

  return (
    <>
      {isEnabled && <DraftBanner />}

      {jump.length > 1 && (
        <nav className={s.jump} aria-label="Jump to a trade">
          <ul className={s.jumpList}>
            {jump.map((j) => (
              <li key={j.id}>
                <a href={`#${j.id}`}>{j.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <div className={s.blocks}>
        {clientWork.length > 0 && (
          <section
            className={s.block}
            id="featured-client"
            aria-labelledby="client-title"
          >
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

        {groups.length > 0 ? (
          groups.map((g) => (
            <section
              key={g.id}
              className={s.block}
              id={g.id}
              aria-labelledby={`${g.id}-title`}
            >
              <Heading level={2} id={`${g.id}-title`} className={s.blockHead}>
                {g.group}
              </Heading>
              <ul className={s.grid}>
                {g.items.map((item) => (
                  <WorkCard
                    key={item.slug}
                    item={item}
                    labelOverride={PRODUCT.has(item.slug) ? "Our product" : undefined}
                  />
                ))}
              </ul>
              <a href="#work-top" className={s.backToTop}>
                Back to top &uarr;
              </a>
            </section>
          ))
        ) : (
          <section className={s.block} aria-labelledby="built-title">
            <Heading level={2} id="built-title" className={s.blockHead}>
              What we&rsquo;ve built
            </Heading>
            <Text muted className={s.empty}>
              We&rsquo;re adding our work here &mdash; check back soon.
            </Text>
          </section>
        )}
      </div>
    </>
  );
}

export default function WorkShowcase() {
  return (
    <>
      <Section aria-labelledby="work-title">
        <Container>
          <div className={s.hero} id="work-top">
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
