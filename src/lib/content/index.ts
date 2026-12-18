import "server-only";
import {
  loadInsights,
  loadWork,
  loadTestimonials,
  loadInsightContent,
  loadWorkContent,
} from "./reader";
import { includeDraftsForEnv, selectVisible } from "./select";
import type { Insight, Work, Testimonial } from "./schema";

/**
 * Public content API. Pages, the sitemap, OG images and JSON-LD import from
 * here — never from the raw reader — so every consumer gets validated,
 * draft-filtered, date-sorted content. By default drafts are excluded in
 * production and included elsewhere; pass `includeDrafts` to override (the
 * preview build in COMDIGIT-161.4 sets it true).
 */

type Options = { includeDrafts?: boolean };

function resolveIncludeDrafts(opts?: Options): boolean {
  return opts?.includeDrafts ?? includeDraftsForEnv();
}

export async function getInsights(opts?: Options): Promise<Insight[]> {
  return selectVisible(await loadInsights(), resolveIncludeDrafts(opts));
}

export async function getWork(opts?: Options): Promise<Work[]> {
  return selectVisible(await loadWork(), resolveIncludeDrafts(opts));
}

export async function getTestimonials(opts?: Options): Promise<Testimonial[]> {
  return selectVisible(await loadTestimonials(), resolveIncludeDrafts(opts));
}

export async function getInsightSlugs(opts?: Options): Promise<string[]> {
  return (await getInsights(opts)).map((i) => i.slug);
}

export async function getWorkSlugs(opts?: Options): Promise<string[]> {
  return (await getWork(opts)).map((w) => w.slug);
}

export async function getInsightBySlug(
  slug: string,
  opts?: Options,
): Promise<Insight | null> {
  return (await getInsights(opts)).find((i) => i.slug === slug) ?? null;
}

export async function getWorkBySlug(
  slug: string,
  opts?: Options,
): Promise<Work | null> {
  return (await getWork(opts)).find((w) => w.slug === slug) ?? null;
}

export { loadInsightContent as getInsightContent };
export { loadWorkContent as getWorkContent };
export type { Insight, Work, Testimonial } from "./schema";
