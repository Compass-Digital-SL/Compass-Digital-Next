import { config, collection, fields } from "@keystatic/core";

/**
 * Keystatic content model and editor UI (editor mounted in COMDIGIT-161.3).
 *
 * Approach (docs/admin/DECISIONS.md, 2026-12-18): Git-based, GitHub mode.
 * Content lives as files in this repo under `src/content/`; publishing a change
 * is a commit that triggers a Vercel rebuild. No database; the public pages
 * carry no admin JavaScript.
 *
 * Storage is chosen by NODE_ENV (inlined identically on server and client, so
 * the UI and the API route always agree):
 *   - production / preview (NODE_ENV=production) → GitHub mode: every editor
 *     signs in with GitHub and must be a repo collaborator (no public sign-up).
 *   - local development & the admin e2e (`next dev`) → local mode: edits write
 *     straight to the working tree so the editor can be driven without GitHub.
 * The same content files are produced either way.
 *
 * Field shapes here mirror `src/lib/content/schema.ts`, which is the single
 * source of truth that loaders re-validate against. Plain-language labels and
 * descriptions are written for non-technical editors.
 */

const storage =
  process.env.NODE_ENV === "production"
    ? ({
        kind: "github",
        repo: { owner: "Compass-Digital-SL", name: "Compass-Digital-Next" },
      } as const)
    : ({ kind: "local" } as const);

const heroImage = (type: "insights" | "work") => ({
  heroImage: fields.image({
    label: "Hero image (optional)",
    description:
      "The main picture. JPG, PNG or WebP, under 500 KB. Leave empty to keep this as a draft.",
    directory: `src/content/${type}/_hero`,
    publicPath: `/content/${type}/_hero/`,
    validation: { isRequired: false },
  }),
  heroImageAlt: fields.text({
    label: "Hero image description (alt text)",
    description:
      "Describe the image in a few words for people who can't see it. Required before an entry that has an image can be published.",
    validation: { length: { min: 0 } },
  }),
});

const baseMeta = {
  title: fields.text({
    label: "Title",
    validation: { length: { min: 1 } },
  }),
  summary: fields.text({
    label: "Short summary (shown on Google)",
    description:
      "One or two plain sentences. This is the description people see in search results. Up to 200 characters.",
    multiline: true,
    validation: { length: { min: 1, max: 200 } },
  }),
  publishedAt: fields.date({
    label: "Publish date",
    validation: { isRequired: true },
  }),
  updatedAt: fields.date({ label: "Last updated (optional)" }),
  draft: fields.checkbox({
    label: "Draft — not shown on the live site",
    defaultValue: true,
  }),
};

export default config({
  storage,
  ui: {
    brand: { name: "Compass Digital" },
  },
  collections: {
    insights: collection({
      label: "Insights (blog)",
      slugField: "title",
      path: "src/content/insights/*",
      format: { contentField: "content" },
      entryLayout: "content",
      schema: {
        title: fields.slug({
          name: {
            label: "Title",
            validation: { length: { min: 1 } },
          },
        }),
        summary: baseMeta.summary,
        category: fields.select({
          label: "Category",
          options: [
            { label: "Websites", value: "websites" },
            { label: "SEO", value: "seo" },
            { label: "POS & payments", value: "pos-payments" },
            { label: "General", value: "general" },
          ],
          defaultValue: "general",
        }),
        publishedAt: baseMeta.publishedAt,
        updatedAt: baseMeta.updatedAt,
        draft: baseMeta.draft,
        ...heroImage("insights"),
        content: fields.markdoc({ label: "Article body" }),
      },
    }),

    work: collection({
      label: "Our work",
      slugField: "title",
      path: "src/content/work/*",
      format: { contentField: "content" },
      entryLayout: "content",
      schema: {
        title: fields.slug({
          name: {
            label: "Title",
            validation: { length: { min: 1 } },
          },
        }),
        summary: baseMeta.summary,
        isClientWork: fields.checkbox({
          label: "Real client work (not a demo site)",
          defaultValue: false,
        }),
        client: fields.text({
          label: "Client name (real client work only)",
          description: "Leave empty for a demo/showcase site.",
        }),
        industry: fields.text({
          label: "Industry / trade",
          validation: { length: { min: 1 } },
        }),
        services: fields.array(
          fields.text({ label: "Service", validation: { length: { min: 1 } } }),
          {
            label: "Services provided",
            itemLabel: (props) => props.value,
          },
        ),
        url: fields.url({
          label: "Live example URL (optional)",
          description: "The demo site or the client's live site, if any.",
        }),
        result: fields.text({
          label: "Result (optional — only if real and confirmed)",
          description:
            "A real, confirmed outcome. Leave empty if there is no result to show — never invent one.",
          multiline: true,
        }),
        publishedAt: baseMeta.publishedAt,
        updatedAt: baseMeta.updatedAt,
        draft: baseMeta.draft,
        ...heroImage("work"),
        content: fields.markdoc({ label: "Case study body" }),
      },
    }),

    testimonials: collection({
      label: "Testimonials",
      slugField: "name",
      path: "src/content/testimonials/*",
      format: { data: "yaml" },
      schema: {
        name: fields.slug({
          name: {
            label: "Client's name",
            validation: { length: { min: 1 } },
          },
        }),
        business: fields.text({
          label: "Client's business",
          validation: { length: { min: 1 } },
        }),
        quote: fields.text({
          label: "Quote",
          multiline: true,
          validation: { length: { min: 1 } },
        }),
        permissionConfirmed: fields.checkbox({
          label: "Permission confirmed — the client agreed to publish this",
          description:
            "A testimonial cannot go live until this is ticked (never publish a review without the client's permission).",
          defaultValue: false,
        }),
        linkedCaseStudy: fields.text({
          label: "Linked case study slug (optional)",
          description: "e.g. ceylonprive-travels",
        }),
        publishedAt: baseMeta.publishedAt,
        draft: baseMeta.draft,
      },
    }),
  },
});
