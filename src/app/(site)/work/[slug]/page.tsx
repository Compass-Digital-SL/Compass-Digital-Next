import type { Metadata } from "next";
import { Suspense } from "react";
import { draftMode } from "next/headers";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Container, Section, Heading, Text, Link } from "@/components/ui";
import { DraftBanner } from "@/components/content/DraftBanner";
import { MarkdocBody } from "@/components/content/MarkdocBody";
import { getWorkBySlug, getWorkContent, getWorkSlugs } from "@/lib/content";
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
 * streamed Markdoc body under <Suspense>.
 */

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const slugs = await getWorkSlugs({ includeDrafts: true });
  return slugs.map((slug) => ({ slug }));
}

async function getPublishedWork(slug: string) {
  "use cache";
  return getWorkBySlug(slug, { includeDrafts: false });
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const item = await getPublishedWork(slug);
  if (!item) return {};
  return {
    title: `${item.title} — Case Study | Compass Digital`,
    description: item.summary,
    alternates: { canonical: `/work/${item.slug}/` },
  };
}

async function WorkBody({ slug }: { slug: string }) {
  const content = await getWorkContent(slug);
  return <MarkdocBody content={content} />;
}

export default async function WorkPage({ params }: Params) {
  const { slug } = await params;
  const { isEnabled } = await draftMode();
  const item = isEnabled
    ? await getWorkBySlug(slug, { includeDrafts: true })
    : await getPublishedWork(slug);
  if (!item) notFound();

  return (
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
          <Suspense fallback={null}>
            <WorkBody slug={slug} />
          </Suspense>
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
  );
}
