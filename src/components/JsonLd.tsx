import { breadcrumbTrail } from "@/lib/seo/breadcrumbs";
import {
  breadcrumbListLd,
  serviceLd,
  articleLd,
  faqPageLd,
  type ServiceLdInput,
  type ArticleLdInput,
  type FaqItem,
} from "@/lib/seo/jsonld";

/**
 * Renders one or more schema.org objects as <script type="application/ld+json">
 * in the page HTML (COMDIGIT-157.2). Server Component — the markup is in the
 * static HTML with no client JS.
 *
 * JSON.stringify output is safe inside a script element except for a literal
 * "</" sequence, which we escape so a value can never close the tag early.
 */
function serialise(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</gu, "\\u003c");
}

export function JsonLd({
  data,
}: {
  data: Record<string, unknown> | Array<Record<string, unknown> | null>;
}) {
  const items = (Array.isArray(data) ? data : [data]).filter(
    (item): item is Record<string, unknown> => item != null,
  );
  return (
    <>
      {items.map((item, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serialise(item) }}
        />
      ))}
    </>
  );
}

/**
 * Per-page schema in one line: always a BreadcrumbList (derived from `path`),
 * plus an optional Service, Article or FAQPage. Pass `leafLabel` on content
 * pages so the last crumb shows the entry title, not its slug.
 */
export function PageSchema({
  path,
  leafLabel,
  service,
  article,
  faq,
}: {
  path: string;
  leafLabel?: string;
  service?: ServiceLdInput;
  article?: ArticleLdInput;
  faq?: readonly FaqItem[];
}) {
  const data = [
    breadcrumbListLd(breadcrumbTrail(path, leafLabel)),
    service ? serviceLd(service) : null,
    article ? articleLd(article) : null,
    faq ? faqPageLd(faq) : null,
  ];
  return <JsonLd data={data} />;
}
