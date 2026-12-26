import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import { draftMode } from "next/headers";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Container, Section, Heading, Text, Link } from "@/components/ui";
import { DraftBanner } from "@/components/content/DraftBanner";
import { MarkdocBody } from "@/components/content/MarkdocBody";
import { getWork, getWorkBySlug, getWorkContent } from "@/lib/content";
import { pageMetadata } from "@/lib/seo/metadata";
import { PageSchema } from "@/components/JsonLd";
import s from "@/components/content/content.module.css";

/**
 * Work case study / sample site (COMDIGIT-161.4, minimal publish-flow page).
 *
 * A draft 404s on the live site but renders in Draft Mode preview. Sample
 * (non-client) sites are labelled as samples; a result is shown only when the
 * content records a real one (never invented — content.md). Designed layout:
 * COMDIGIT-154.4. Sitemap/OG/JSON-LD: COMDIGIT-157 (docs/NOW.md TODO).
 *
 * Cache Components model: see the insight route — concrete paths, a `"use
 * cache"` published-only lookup for the live 404, Draft Mode for preview, and a
 * cached Markdoc body so the text is in the static HTML (157.3a).
 */

type Params = { params: Promise<{ slug: string }> };

/**
 * Only real client work gets an internal case-study page. The demo/showcase
 * sites (154.7) link out to the live sample from the /work index, so they have
 * no /work/<slug>/ page — building ~60 near-identical internal pages would be
 * thin content and hurt rankings. We pre-build only client work and 404 any
 * non-client slug below (dynamicParams can't be used with cacheComponents).
 */
export async function generateStaticParams() {
  const work = await getWork({ includeDrafts: true });
  return work.filter((w) => w.isClientWork).map((w) => ({ slug: w.slug }));
}

async function getPublishedWork(slug: string) {
  "use cache";
  return getWorkBySlug(slug, { includeDrafts: false });
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const item = await getPublishedWork(slug);
  // Demo/showcase sites have no internal case-study page (154.7).
  if (!item || !item.isClientWork) return {};
  return pageMetadata({
    title: `${item.title} — Case Study`,
    description: item.summary,
    path: `/work/${item.slug}/`,
    type: "article",
    publishedTime: item.publishedAt,
    modifiedTime: item.updatedAt ?? item.publishedAt,
    ogLabel: "Case study",
  });
}

async function WorkBody({ slug }: { slug: string }) {
  "use cache";
  cacheLife("max");
  const content = await getWorkContent(slug);
  return <MarkdocBody content={content} />;
}

export default async function WorkPage({ params }: Params) {
  const { slug } = await params;
  const { isEnabled } = await draftMode();
  const item = isEnabled
    ? await getWorkBySlug(slug, { includeDrafts: true })
    : await getPublishedWork(slug);
  // Only real client work has a case-study page; demo/showcase sites (154.7)
  // link out from the /work index and 404 here.
  if (!item || !item.isClientWork) notFound();

  return (
    <>
      {!isEnabled && (
        <PageSchema
          path={`/work/${item.slug}/`}
          leafLabel={item.title}
          article={{
            headline: `${item.title} — Case Study`,
            description: item.summary,
            path: `/work/${item.slug}/`,
            publishedAt: item.publishedAt,
            updatedAt: item.updatedAt,
            image: item.heroImage?.src,
          }}
        />
      )}
      <Section aria-labelledby="work-article-title">
        <Container>
          {isEnabled && <DraftBanner />}
          {item.heroImage && (
            <Image
              className={s.hero}
              src={item.heroImage.src}
              alt={item.heroImage.alt}
              width={1200}
              height={675}
              priority
            />
          )}
          <Heading level={1} id="work-article-title">
            {item.title}
          </Heading>
          <p className={s.meta}>
            <span>{item.industry}</span>
            <span>{item.isClientWork ? "Client project" : "Sample site"}</span>
            {item.isClientWork && item.client && <span>{item.client}</span>}
          </p>
          <div className={s.prose}>
            <Text muted>{item.summary}</Text>
            {item.result && (
              <Text>
                <strong>Result:</strong> {item.result}
              </Text>
            )}
            <WorkBody slug={slug} />
            {item.url && (
              <Text>
                <Link href={item.url} target="_blank" rel="noopener noreferrer">
                  Visit the {item.isClientWork ? "site" : "sample site"}
                </Link>
              </Text>
            )}
          </div>
        </Container>
      </Section>
    </>
  );
}
