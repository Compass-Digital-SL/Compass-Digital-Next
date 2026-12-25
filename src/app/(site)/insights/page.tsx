import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import { PageSchema } from "@/components/JsonLd";
import { Suspense } from "react";
import { draftMode } from "next/headers";
import { Container, Section, Heading, Text, Link } from "@/components/ui";
import { DraftBanner } from "@/components/content/DraftBanner";
import { getInsights } from "@/lib/content";
import s from "@/components/content/content.module.css";

/**
 * Insights hub (COMDIGIT-161.4, minimal publish-flow page).
 *
 * Lists published insights. In Draft Mode (the editor preview, /api/preview)
 * drafts are included too; every normal visitor sees only published entries, so
 * drafts never appear on the live site. The designed layout is COMDIGIT-154.4.
 *
 * Cache Components model (nextConfig.cacheComponents): the heading is the static
 * shell; the list reads Draft Mode, so it lives in a Suspense-wrapped async
 * child that renders at request time.
 */
export const metadata: Metadata = pageMetadata({
  title: "Insights — Practical Digital Advice | Compass Digital",
  description:
    "Practical, jargon-free advice on websites, SEO, POS and selling online — written for business owners by Compass Digital.",
  path: "/insights/",
  brandInTitle: true,
});

async function InsightsList() {
  const { isEnabled } = await draftMode();
  const insights = await getInsights({ includeDrafts: isEnabled });

  if (insights.length === 0) {
    return (
      <>
        {isEnabled && <DraftBanner />}
        <Text className={s.empty}>No articles yet — check back soon.</Text>
      </>
    );
  }

  return (
    <>
      {isEnabled && <DraftBanner />}
      <ul className={s.list}>
        {insights.map((insight) => (
          <li key={insight.slug} className={s.item}>
            <Heading level={2}>
              <Link href={`/insights/${insight.slug}/`}>{insight.title}</Link>
            </Heading>
            <Text muted>{insight.summary}</Text>
            <p className={s.meta}>
              <time dateTime={insight.publishedAt}>{insight.publishedAt}</time>
            </p>
          </li>
        ))}
      </ul>
    </>
  );
}

export default function InsightsHub() {
  return (
    <>
      <PageSchema path="/insights/" />
      <Section aria-labelledby="insights-title">
        <Container>
          <Heading level={1} id="insights-title">
            Insights
          </Heading>
          <Text variant="lead" muted>
            Plain advice on getting your business online.
          </Text>
          <Suspense fallback={<Text className={s.empty}>Loading…</Text>}>
            <InsightsList />
          </Suspense>
        </Container>
      </Section>
    </>
  );
}
