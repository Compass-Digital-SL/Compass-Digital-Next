import Image from "next/image";
import { Heading, Text, Link } from "@/components/ui";
import type { Work } from "@/lib/content";
import s from "./WorkCard.module.css";

/**
 * Work showcase card (COMDIGIT-154.6). Presentational Server Component for one
 * published work item on the /work/ index.
 *
 * Two kinds, decided by `isClientWork`:
 * - Real client work → labelled "Client project" and the whole card links
 *   internally to its case study at /work/<slug>/.
 * - Demo / showcase site → labelled "Demo site" (never presented as client
 *   work; work.md label decision) and the whole card opens the live sample in
 *   a new tab (rel="noopener noreferrer").
 *
 * The screenshot is a next/image with reserved space (width/height) so the
 * card causes no layout shift, and real alt text from the content entry
 * (schema requires non-empty alt on every published entry).
 */
export function WorkCard({ item }: { item: Work }) {
  const isClient = item.isClientWork;
  const label = isClient ? "Client project" : "Demo site";

  // The whole card is one click target. Client work links to its case study;
  // a demo site opens its live URL in a new tab with an explicit accessible
  // name. The overlay is drawn by WorkCard.module.css (.cardLink::after).
  const link = isClient ? (
    <Link href={`/work/${item.slug}/`} className={s.cardLink}>
      {item.title}
    </Link>
  ) : item.url ? (
    <Link
      href={item.url}
      className={s.cardLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open the ${item.title} demo site (opens in a new tab)`}
    >
      {item.title}
    </Link>
  ) : (
    // No live URL on a demo site: show the name without a link rather than a
    // dead one. (A published entry still carries a screenshot and a label.)
    <span>{item.title}</span>
  );

  return (
    <li className={s.card}>
      <figure className={s.media}>
        {item.heroImage ? (
          <Image
            src={item.heroImage.src}
            alt={item.heroImage.alt}
            width={1200}
            height={750}
            sizes="(min-width: 960px) 33vw, (min-width: 640px) 50vw, 100vw"
            className={s.shot}
          />
        ) : (
          <span className={s.placeholder} aria-hidden="true">
            {item.title}
          </span>
        )}
        <span className={s.badge} data-variant={isClient ? "client" : "demo"}>
          {label}
        </span>
      </figure>
      <div className={s.body}>
        <Heading level={3} size="h4" className={s.title}>
          {link}
        </Heading>
        <Text variant="small" muted className={s.trade}>
          {item.industry}
        </Text>
      </div>
    </li>
  );
}
