import { writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

/**
 * Playwright global setup for the content-editor e2e. Writes a seed insight to
 * disk BEFORE `next dev` starts, so Keystatic's local-mode server scans it at
 * startup and the editor can open it reliably. (Entries created after the dev
 * server has started are not always picked up by its in-memory tree, so the
 * edit test uses this pre-seeded entry rather than a just-created one.)
 *
 * The file matches a gitignored name, so it never lands in version control.
 */
export const SEED_SLUG = "e2e-seed-insight";

const SEED_FILE = path.join(
  "src",
  "content",
  "insights",
  `${SEED_SLUG}.mdoc`,
);

const SEED_CONTENT = `---
title: E2E seed insight
summary: Seed summary before editing.
category: general
publishedAt: 2026-12-18
draft: true
---

Seed body paragraph for the editor end-to-end test.
`;

export default async function globalSetup() {
  await mkdir(path.dirname(SEED_FILE), { recursive: true });
  await writeFile(SEED_FILE, SEED_CONTENT, "utf8");
}
