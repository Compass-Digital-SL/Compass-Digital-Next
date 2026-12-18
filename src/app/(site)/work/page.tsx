import type { Metadata } from "next";
import { Suspense } from "react";
import { draftMode } from "next/headers";
import { Container, Section, Heading, Text, Link } from "@/components/ui";
import { DraftBanner } from "@/components/content/DraftBanner";
import { getWork } from "@/lib/content";
import s from "@/components/content/content.module.css";

/**
 * Work hub (COMDIGIT-161.4, minimal publish-flow page).
 *
 * Lists published work (client case studies and sample/showcase sites). Sample
 * sites are labelled as samples (content.md rule). Drafts show only in Draft
 * Mode preview. The designed layout is COMDIGIT-154.4.
 *
 * Cache Components model: static heading shell + a Suspense-wrapped list that
 * reads Draft Mode at request time.
 */
export const metadata: Metadata = {
  title: "Our Work — Case Studies | Compass Digital",
  description:
    "Real case studies from Compass Digital — websites, SEO, POS and software for businesses worldwide, with the problem, the work and the results.",
  alternates: { canonical: "/work/" },
};

async function WorkList() {
  const { isEnabled } = await draftMode();
  const work = await getWork({ includeDrafts: isEnabled });

  if (work.length === 0) {
    return (
      <>
        {isEnabled && <DraftBanner />}
        <Text className={s.empty}>No case studies yet — check back soon.</Text>
      </>
    );
  }

  return (
    <>
      {isEnabled && <DraftBanner />}
      <ul className={s.list}>
        {work.map((item) => (
          <li key={item.slug} className={s.item}>
            <Heading level={2}>
              <Link href={`/work/${item.slug}/`}>{item.title}</Link>
            </Heading>
            <Text muted>{item.summary}</Text>
            <p className={s.meta}>
              <span>{item.industry}</span>
              <span>{item.isClientWork ? "Client project" : "Sample site"}</span>
            </p>
          </li>
        ))}
      </ul>
    </>
  );
}

export default function WorkHub() {
  return (
    <Section aria-labelledby="work-title">
      <Container>
        <Heading level={1} id="work-title">
          Our work
        </Heading>
        <Text variant="lead" muted>
          Real businesses, real results.
        </Text>
        <Suspense fallback={<Text className={s.empty}>Loading…</Text>}>
          <WorkList />
        </Suspense>
      </Container>
    </Section>
  );
}
