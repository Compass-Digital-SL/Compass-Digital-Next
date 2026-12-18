import type { DatedEntry } from "./schema";

/**
 * Pure draft/publish and ordering helpers, kept free of any file or server
 * dependency so they can be unit-tested in isolation. The loaders in
 * `./index.ts` apply these after reading and validating entries.
 */

/**
 * Whether drafts should be included. Drafts are shown only outside production
 * (local dev and the preview build in COMDIGIT-161.4); a production build never
 * includes them.
 */
export function includeDraftsForEnv(
  nodeEnv: string | undefined = process.env.NODE_ENV,
): boolean {
  return nodeEnv !== "production";
}

/** Drop drafts unless explicitly included. */
export function filterDrafts<T extends { draft: boolean }>(
  entries: readonly T[],
  includeDrafts: boolean,
): T[] {
  return includeDrafts ? [...entries] : entries.filter((e) => !e.draft);
}

/** Newest first by publish date; stable for equal dates (by slug). */
export function sortByPublishedDesc<T extends DatedEntry>(
  entries: readonly T[],
): T[] {
  return [...entries].sort((a, b) => {
    if (a.publishedAt === b.publishedAt) return a.slug.localeCompare(b.slug);
    return a.publishedAt < b.publishedAt ? 1 : -1;
  });
}

/** Published-or-not filter, then newest-first ordering. */
export function selectVisible<T extends DatedEntry>(
  entries: readonly T[],
  includeDrafts: boolean,
): T[] {
  return sortByPublishedDesc(filterDrafts(entries, includeDrafts));
}
