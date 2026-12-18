import { Text } from "@/components/ui";
import s from "./content.module.css";

/**
 * Shown at the top of a page only when Next.js Draft Mode is on, so an editor
 * always knows they are looking at an unpublished preview and can leave it.
 * Rendered server-side; carries no client JavaScript.
 */
export function DraftBanner() {
  return (
    <div className={s.banner} role="status">
      <Text as="span">
        Preview mode — you are seeing drafts that are not on the live site.
      </Text>
      <a href="/api/preview?disable=1">Exit preview</a>
    </div>
  );
}
