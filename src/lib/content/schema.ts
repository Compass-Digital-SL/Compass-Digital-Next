import { z } from "zod";

/**
 * Content model for the three admin-managed content types: insights, work
 * (sample sites + case studies) and testimonials.
 *
 * This zod layer is the single source of truth for validation. Keystatic
 * (see `keystatic.config.ts`) defines the same shape for the editor UI, but
 * every loader in this folder re-validates entries with these schemas so a
 * malformed or hand-edited file fails loudly instead of rendering broken HTML.
 *
 * Decisions this encodes (docs/admin/DECISIONS.md, 2026-12-18):
 * - Q3: hero image + alt text are required, alt text can never be empty.
 * - Q5: a testimonial cannot be published without a permission-confirmed tick,
 *   and name + business are always required (CLAUDE.md: never invent reviews).
 * - Drafts never ship: the `draft` flag gates publication; loaders drop drafts
 *   in production builds.
 */

/** A date stored as an ISO calendar date, e.g. "2026-11-25". */
const isoDate = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "date must be in YYYY-MM-DD form");

/** Lower-case, hyphen-separated slug, matching the url-map new_url segments. */
export const slugSchema = z
  .string()
  .regex(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    "slug must be lower-case words separated by single hyphens",
  );

/**
 * A hero image is a file reference plus its alt text. Alt text is mandatory
 * whenever an image is present (WCAG 2.2 AA). The image itself may be absent on
 * a draft (migrated entries carry a TODO until the owner supplies the asset).
 */
export const heroImageSchema = z.object({
  src: z.string().min(1, "image path is required"),
  alt: z.string().min(1, "alt text is required for every image"),
});

/** Fields shared by every content type. */
const baseShape = {
  title: z.string().min(1, "title is required"),
  slug: slugSchema,
  /** Shown on Google and in list pages — the meta description. */
  summary: z.string().min(1, "summary is required").max(200),
  publishedAt: isoDate,
  updatedAt: isoDate.optional(),
  draft: z.boolean(),
  heroImage: heroImageSchema.nullable(),
};

/** When an entry is published it must carry a complete hero image. */
function requireHeroWhenPublished<T extends { draft: boolean; heroImage: unknown }>(
  value: T,
  ctx: z.RefinementCtx,
) {
  if (!value.draft && value.heroImage == null) {
    ctx.addIssue({
      code: "custom",
      path: ["heroImage"],
      message: "a published entry must have a hero image with alt text",
    });
  }
}

export const insightSchema = z
  .object({
    ...baseShape,
    /** Optional grouping shown in the UI; not an indexable taxonomy page. */
    category: z
      .enum(["websites", "seo", "pos-payments", "general"])
      .default("general"),
  })
  .superRefine(requireHeroWhenPublished);

export const workSchema = z
  .object({
    ...baseShape,
    /** Real client name, or null for a demo/showcase site (never invented). */
    client: z.string().min(1).nullable(),
    /** True only for a paid client engagement; false = demo/showcase site. */
    isClientWork: z.boolean(),
    industry: z.string().min(1),
    services: z.array(z.string().min(1)).min(1),
    /** Live example URL (demo site or client site). */
    url: z.url().nullable(),
    /** Outcome/result copy — included only when it is a real, confirmed result. */
    result: z.string().min(1).nullable(),
  })
  .superRefine((value, ctx) => {
    requireHeroWhenPublished(value, ctx);
    if (value.isClientWork && value.client == null) {
      ctx.addIssue({
        code: "custom",
        path: ["client"],
        message: "client work must name the client",
      });
    }
  });

export const testimonialSchema = z
  .object({
    slug: slugSchema,
    /** Client's name — required (CLAUDE.md: never invent reviews). */
    name: z.string().min(1, "the client's name is required"),
    /** Client's business — required. */
    business: z.string().min(1, "the client's business is required"),
    quote: z.string().min(1, "the quote is required"),
    publishedAt: isoDate,
    draft: z.boolean(),
    /** Must be ticked before a testimonial can be published (Q5). */
    permissionConfirmed: z.boolean(),
    /** Optional slug of a related work case study. */
    linkedCaseStudy: slugSchema.nullable(),
  })
  .superRefine((value, ctx) => {
    if (!value.draft && !value.permissionConfirmed) {
      ctx.addIssue({
        code: "custom",
        path: ["permissionConfirmed"],
        message:
          "a testimonial cannot be published until permission is confirmed",
      });
    }
  });

export type Insight = z.infer<typeof insightSchema>;
export type Work = z.infer<typeof workSchema>;
export type Testimonial = z.infer<typeof testimonialSchema>;

/** Any entry that participates in draft/publish gating and date sorting. */
export type DatedEntry = { slug: string; draft: boolean; publishedAt: string };
