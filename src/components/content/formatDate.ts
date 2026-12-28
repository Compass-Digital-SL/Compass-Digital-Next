/**
 * Format an ISO date as "17 December 2026" for display, deterministically in
 * UTC so static rendering and any client never drift (155.1). Keep the raw ISO
 * value in the <time dateTime> attribute; this is only the visible text.
 */
export function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
