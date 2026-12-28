import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import { PageSchema } from "@/components/JsonLd";
import { cacheLife } from "next/cache";
import { draftMode } from "next/headers";
import { Container, Section, Heading, Text, Link } from "@/components/ui";
import { DraftBanner } from "@/components/content/DraftBanner";
import { getInsights } from "@/lib/content";
import s from "@/components/content/content.module.css";
import h from "./page.module.css";

/** Deterministic "17 December 2026" from an ISO date (UTC, so no tz/hydration drift). */
function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

/**
 * Insights hub (COMDIGIT-161.4, minimal publish-flow page).
 *
 * Lists published insights. In Draft Mode (the editor preview, /api/preview)
 * drafts are included too; every normal visitor sees only published entries, so
 * drafts never appear on the live site. The designed layout is COMDIGIT-154.4.
 *
 * Cache Components model (nextConfig.cacheComponents): published entries come
 * from a `"use cache"` lookup, so the whole list is in the static HTML and needs
 * no JavaScript (157.3a). Don't wrap it in <Suspense>: search engines would get
 * the fallback. Draft Mode requests skip the static page and read drafts fresh.
 */
export const metadata: Metadata = pageMetadata({
  title: "Insights — Practical Digital Advice | Compass Digital",
  description:
    "Practical, jargon-free advice on websites, SEO, POS and selling online — written for business owners by Compass Digital.",
  path: "/insights/",
  brandInTitle: true,
});

/** Published entries only. They change only with a deploy, so cache them long. */
async function getPublishedInsights() {
  "use cache";
  cacheLife("max");
  return getInsights({ includeDrafts: false });
}

async function InsightsList() {
  const { isEnabled } = await draftMode();
  const insights = isEnabled
    ? await getInsights({ includeDrafts: true })
    : await getPublishedInsights();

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
              <time dateTime={insight.publishedAt}>
                {formatDate(insight.publishedAt)}
              </time>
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
          <div className={h.intro}>
            <Heading level={1} id="insights-title">
              Plain advice on getting your business online.
            </Heading>
            <Text variant="lead" muted>
              Straight, useful advice on getting your business online, with no
              jargon and nothing to buy. Written for owners, not developers.
            </Text>
          </div>
          <InsightsList />
        </Container>
      </Section>
    </>
  );
}
