import { rm, readdir } from "node:fs/promises";
import path from "node:path";
import { SEED_SLUG } from "./seed.setup";

const INSIGHTS_DIR = path.join("src", "content", "insights");

/**
 * Playwright global teardown for the content-editor e2e. Removes the seed entry
 * and any insights the tests created, so the working tree is left clean.
 */
export default async function globalTeardown() {
  let entries: string[] = [];
  try {
    entries = await readdir(INSIGHTS_DIR);
  } catch {
    return;
  }
  await Promise.all(
    entries
      .filter(
        (name) =>
          name === `${SEED_SLUG}.mdoc` ||
          name.startsWith("e2-e-editor-test-"),
      )
      .map((name) => rm(path.join(INSIGHTS_DIR, name), { force: true })),
  );
}
