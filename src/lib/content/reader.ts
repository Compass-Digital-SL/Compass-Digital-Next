import "server-only";
import { createReader } from "@keystatic/core/reader";
import keystaticConfig from "../../../keystatic.config";
import {
  insightSchema,
  workSchema,
  testimonialSchema,
  heroImageSchema,
  type Insight,
  type Work,
  type Testimonial,
} from "./schema";
import { assertHeroImageWithinLimits } from "./image-limits";

/**
 * Reads content from the repo via Keystatic's local reader and validates every
 * entry with the zod schemas. Pages, the sitemap, OG images and JSON-LD all go
 * through these loaders (see `./index.ts`) so no consumer ever sees an
 * unvalidated entry. Server-only: never bundled into client JavaScript.
 */

const reader = createReader(process.cwd(), keystaticConfig);

/** Combine Keystatic's separate image + alt fields into the model's heroImage. */
function toHeroImage(
  src: string | null | undefined,
  alt: string | null | undefined,
) {
  if (!src) return null;
  // Reject an over-size or wrong-format image at build time (COMDIGIT-161.4);
  // the Keystatic editor has no cap of its own.
  assertHeroImageWithinLimits(src);
  // An image with no alt text is invalid; surface it loudly.
  return heroImageSchema.parse({ src, alt: alt ?? "" });
}

export async function loadInsights(): Promise<Insight[]> {
  const entries = await reader.collections.insights.all();
  return entries.map(({ slug, entry }) =>
    insightSchema.parse({
      title: entry.title,
      slug,
      summary: entry.summary,
      category: entry.category,
      publishedAt: entry.publishedAt,
      updatedAt: entry.updatedAt ?? undefined,
      draft: entry.draft,
      heroImage: toHeroImage(entry.heroImage, entry.heroImageAlt),
    }),
  );
}

export async function loadWork(): Promise<Work[]> {
  const entries = await reader.collections.work.all();
  return entries.map(({ slug, entry }) =>
    workSchema.parse({
      title: entry.title,
      slug,
      summary: entry.summary,
      client: entry.client ? entry.client : null,
      isClientWork: entry.isClientWork,
      industry: entry.industry,
      services: [...entry.services],
      url: entry.url ? entry.url : null,
      result: entry.result ? entry.result : null,
      publishedAt: entry.publishedAt,
      updatedAt: entry.updatedAt ?? undefined,
      draft: entry.draft,
      heroImage: toHeroImage(entry.heroImage, entry.heroImageAlt),
    }),
  );
}

export async function loadTestimonials(): Promise<Testimonial[]> {
  const entries = await reader.collections.testimonials.all();
  return entries.map(({ slug, entry }) =>
    testimonialSchema.parse({
      slug,
      name: entry.name,
      business: entry.business,
      quote: entry.quote,
      permissionConfirmed: entry.permissionConfirmed,
      linkedCaseStudy: entry.linkedCaseStudy ? entry.linkedCaseStudy : null,
      publishedAt: entry.publishedAt,
      draft: entry.draft,
    }),
  );
}

/** Resolve the Markdoc body of a single insight, or null if absent. */
export async function loadInsightContent(slug: string) {
  const entry = await reader.collections.insights.read(slug);
  return entry ? await entry.content() : null;
}

/** Resolve the Markdoc body of a single work item, or null if absent. */
export async function loadWorkContent(slug: string) {
  const entry = await reader.collections.work.read(slug);
  return entry ? await entry.content() : null;
}
