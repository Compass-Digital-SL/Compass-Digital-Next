import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { rm, readdir, readFile, access } from "node:fs/promises";
import path from "node:path";
import { SEED_SLUG } from "./seed.setup";

/**
 * Content editor, driven in Keystatic local mode (`next dev`) — see
 * playwright.admin.config.ts. Proves a non-technical editor can create and edit
 * an insight, and that the editor screens are accessible.
 *
 * Verification is against the files on disk (the content store is the ground
 * truth) rather than Keystatic's in-memory view: in local dev the server does
 * not reliably re-read an entry created after it started, so the create test
 * checks the written file, and the edit test uses a seed entry that exists
 * before the server starts (written by seed.setup.ts).
 */

const WCAG = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

const INSIGHTS_DIR = path.join("src", "content", "insights");
// Slug prefix Keystatic derives from the create test's title "E2E editor test …".
const TEST_SLUG_PREFIX = "e2-e-editor-test-";

async function fileForSlug(slug: string): Promise<string | null> {
  const file = path.join(INSIGHTS_DIR, `${slug}.mdoc`);
  try {
    await access(file);
    return file;
  } catch {
    return null;
  }
}

// Remove any entries the create test produced (the seed entry is handled by
// global teardown).
test.afterEach(async () => {
  let entries: string[] = [];
  try {
    entries = await readdir(INSIGHTS_DIR);
  } catch {
    return;
  }
  await Promise.all(
    entries
      .filter((name) => name.startsWith(TEST_SLUG_PREFIX))
      .map((name) => rm(path.join(INSIGHTS_DIR, name), { force: true })),
  );
});

test("the editor dashboard lists the content collections and is accessible", async ({
  page,
}) => {
  await page.goto("/keystatic");

  await expect(
    page.getByRole("link", { name: "Insights (blog)" }).first(),
  ).toBeVisible({ timeout: 180_000 }); // absorb the cold `next dev` compile
  await expect(
    page.getByRole("link", { name: /Our work/i }).first(),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Testimonials" }).first(),
  ).toBeVisible();

  // Accessibility of the editor. `color-contrast` is disabled because the only
  // failure is inside Keystatic's own chrome (its "Collections" sidebar label,
  // #8e8e8e on #fafafa) — third-party styles we cannot restyle from here. Every
  // other WCAG rule (roles, labels, names, structure) is still enforced.
  const results = await new AxeBuilder({ page })
    .withTags(WCAG)
    .disableRules(["color-contrast"])
    .analyze();
  expect(results.violations).toEqual([]);
});

test("an editor can create an insight", async ({ page }) => {
  await page.goto("/keystatic/collection/insights/create");

  const titleField = page.getByRole("textbox", { name: "Title", exact: true });
  await expect(titleField).toBeVisible({ timeout: 180_000 });

  const title = `E2E editor test ${Date.now()}`;
  const summary = "Created by the content-editor end-to-end test.";
  await titleField.fill(title);
  await page.getByRole("textbox", { name: /Short summary/ }).fill(summary);
  await page
    .getByRole("textbox", { name: "Publish date", exact: true })
    .fill("2026-12-18");

  await page.getByRole("button", { name: "Create" }).click();

  // On success Keystatic routes to the new entry at .../item/<slug>.
  await page.waitForURL(/\/keystatic\/collection\/insights\/item\//);
  const slug = decodeURIComponent(page.url().split("/item/")[1] ?? "");
  expect(slug.startsWith(TEST_SLUG_PREFIX)).toBe(true);

  // The create actually wrote the entry to the content store with our values.
  await expect.poll(() => fileForSlug(slug), { timeout: 20_000 }).not.toBeNull();
  const written = await readFile(
    path.join(INSIGHTS_DIR, `${slug}.mdoc`),
    "utf8",
  );
  expect(written).toContain(`title: ${title}`);
  expect(written).toContain(summary);
  expect(written).toContain("draft: true");
});

test("an editor can edit an existing insight and save it", async ({ page }) => {
  const seedFile = path.join(INSIGHTS_DIR, `${SEED_SLUG}.mdoc`);
  await page.goto(`/keystatic/collection/insights/item/${SEED_SLUG}`);

  const summary = page.getByRole("textbox", { name: /Short summary/ });
  await expect(summary).toBeVisible({ timeout: 180_000 });
  await expect(summary).toHaveValue("Seed summary before editing.");

  // Change the summary with real keystrokes so Keystatic registers the change
  // (a plain fill() can land before hydration and leave the entry "clean").
  const edited = "Edited by the content-editor end-to-end test.";
  await summary.click();
  await summary.press("ControlOrMeta+a");
  await summary.press("Delete");
  await summary.pressSequentially(edited);
  await expect(summary).toHaveValue(edited);

  // The change makes the entry dirty, which reveals the Save button.
  const saveButton = page.getByRole("button", { name: "Save", exact: true });
  await expect(saveButton).toBeVisible({ timeout: 30_000 });
  await saveButton.click();

  // Saved: no unsaved changes left, and the edit reached the file on disk.
  await expect(page.getByText("Unsaved", { exact: true })).toHaveCount(0);
  await expect
    .poll(async () => readFile(seedFile, "utf8"), { timeout: 20_000 })
    .toContain(edited);
});
