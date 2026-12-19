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
 * The screenshot is a plain <img> with reserved space (width/height + the CSS
 * aspect-ratio box) so the card causes no layout shift, lazy-loaded, with real
 * alt text (the schema requires non-empty alt on every published entry). We do
 * NOT use next/image here on purpose: /work is budget-checked by Lighthouse CI
 * and shipping the next/image client runtime pushes the route over the
 * script:size gate. The screenshots are pre-sized static WebP (~1200px, <80KB),
 * so the optimizer would add little. (Deviation from DESIGN.md's "next/image
 * for images" to hold the hard performance budget — flagged in NOW.md.)
 */
export function WorkCard({
  item,
  labelOverride,
}: {
  item: Work;
  /**
   * A tag for the rare non-demo, non-client case — today only our own product,
   * Acync Ravers ("Our product"). A page-level distinction (154.7 Part B), not a
   * content-type field. The card still opens the live site in a new tab.
   */
  labelOverride?: string;
}) {
  const isClient = item.isClientWork;
  const label = labelOverride ?? (isClient ? "Client project" : "Demo site");
  const variant = isClient ? "client" : labelOverride ? "product" : "demo";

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
      aria-label={
        labelOverride
          ? `Open ${item.title} (opens in a new tab)`
          : `Open the ${item.title} demo site (opens in a new tab)`
      }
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
          // next/image's client runtime would break the /work Lighthouse
          // script:size budget; these are pre-sized static WebP, so a plain
          // lazy <img> is used instead (see the component doc comment above).
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={item.heroImage.src}
            alt={item.heroImage.alt}
            width={1200}
            height={750}
            loading="lazy"
            decoding="async"
            className={s.shot}
          />
        ) : (
          <span className={s.placeholder} aria-hidden="true">
            {item.title}
          </span>
        )}
        <span className={s.badge} data-variant={variant}>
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
