import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import { draftMode } from "next/headers";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Container, Section, Heading, Text } from "@/components/ui";
import { DraftBanner } from "@/components/content/DraftBanner";
import { formatDate } from "@/components/content/formatDate";
import { MarkdocBody } from "@/components/content/MarkdocBody";
import {
  getInsightBySlug,
  getInsightContent,
  getInsightSlugs,
} from "@/lib/content";
import { pageMetadata } from "@/lib/seo/metadata";
import { PageSchema } from "@/components/JsonLd";
import s from "@/components/content/content.module.css";

/**
 * Insight article (COMDIGIT-161.4, minimal publish-flow page).
 *
 * A draft returns a real 404 on the live site but renders for an editor in
 * Draft Mode (/api/preview). The designed article layout and custom Markdoc
 * tags are COMDIGIT-154.4; the sitemap entry, OG image and JSON-LD come with
 * COMDIGIT-157 (see docs/NOW.md TODO).
 *
 * Cache Components model:
 * - `generateStaticParams` gives every slug a concrete path (needed by Cache
 *   Components, and so the shared header's usePathname is never dynamic).
 * - The live lookup is `"use cache"` (published-only, no dynamic input), so a
 *   draft slug calls notFound() during the pre-render → a cached, real 404.
 * - Draft Mode flips the lookup to include drafts; that request is dynamic and
 *   bypasses the cached 404.
 * - The Markdoc body is `"use cache"` too, so the full article is in the static
 *   HTML without JavaScript (157.3a); Draft Mode re-reads it on every request.
 */

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const slugs = await getInsightSlugs({ includeDrafts: true });
  return slugs.map((slug) => ({ slug }));
}

/** Published-only lookup, cached so the live page pre-renders. */
async function getPublishedInsight(slug: string) {
  "use cache";
  return getInsightBySlug(slug, { includeDrafts: false });
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const insight = await getPublishedInsight(slug);
  if (!insight) return {};
  return pageMetadata({
    title: insight.title,
    description: insight.summary,
    path: `/insights/${insight.slug}/`,
    type: "article",
    publishedTime: insight.publishedAt,
    modifiedTime: insight.updatedAt ?? insight.publishedAt,
    ogLabel: "Insight",
  });
}

/** Markdoc body, cached so the article text is in the static HTML. */
async function InsightBody({ slug }: { slug: string }) {
  "use cache";
  cacheLife("max");
  const content = await getInsightContent(slug);
  return <MarkdocBody content={content} />;
}

export default async function InsightPage({ params }: Params) {
  const { slug } = await params;
  const { isEnabled } = await draftMode();
  const insight = isEnabled
    ? await getInsightBySlug(slug, { includeDrafts: true })
    : await getPublishedInsight(slug);
  if (!insight) notFound();

  return (
    <>
      {!isEnabled && (
        <PageSchema
          path={`/insights/${insight.slug}/`}
          leafLabel={insight.title}
          article={{
            headline: insight.title,
            description: insight.summary,
            path: `/insights/${insight.slug}/`,
            publishedAt: insight.publishedAt,
            updatedAt: insight.updatedAt,
            image: insight.heroImage?.src,
          }}
        />
      )}
      <Section aria-labelledby="article-title">
        <Container>
          {isEnabled && <DraftBanner />}
          {insight.heroImage && (
            <Image
              className={s.hero}
              src={insight.heroImage.src}
              alt={insight.heroImage.alt}
              width={1200}
              height={675}
              priority
            />
          )}
          <Heading level={1} id="article-title">
            {insight.title}
          </Heading>
          <p className={s.meta}>
            <time dateTime={insight.publishedAt}>
              {formatDate(insight.publishedAt)}
            </time>
          </p>
          <div className={s.prose}>
            <Text muted>{insight.summary}</Text>
            <InsightBody slug={slug} />
          </div>
        </Container>
      </Section>
    </>
  );
}
