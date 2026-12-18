import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { rm, readdir, access } from "node:fs/promises";
import path from "node:path";

const INSIGHTS_DIR = path.join("src", "content", "insights");
// Slug prefix Keystatic derives from the test title "E2E editor test …".
const TEST_SLUG_PREFIX = "e2-e-editor-test-";

// Returns the entry file path for a slug if it exists on disk, else null.
async function fileForSlug(slug: string): Promise<string | null> {
  const file = path.join(INSIGHTS_DIR, `${slug}.mdoc`);
  try {
    await access(file);
    return file;
  } catch {
    return null;
  }
}

/**
 * Content editor, driven in Keystatic local mode (`next dev`) — see
 * playwright.admin.config.ts. Proves a non-technical editor can create and edit
 * an insight, and that the editor screens are accessible.
 *
 * Local mode writes to the working tree, so every entry created here is tracked
 * and deleted afterwards.
 */

const WCAG = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

// Sweep every entry the tests created. A glob by prefix (not just the exact
// slug) also removes any file Keystatic flushes to disk just after the test
// finished asserting, so nothing is left in the working tree.
async function cleanUpTestEntries() {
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
}

test.afterEach(cleanUpTestEntries);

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

test("an editor can create an insight and then edit it", async ({ page }) => {
  await page.goto("/keystatic/collection/insights/create");

  const titleField = page.getByRole("textbox", { name: "Title", exact: true });
  // Absorb the editor route's cold `next dev` compile on first visit.
  await expect(titleField).toBeVisible({ timeout: 180_000 });

  const title = `E2E editor test ${Date.now()}`;
  await titleField.fill(title);
  await page
    .getByRole("textbox", { name: /Short summary/ })
    .fill("Created by the content-editor end-to-end test.");
  await page
    .getByRole("textbox", { name: "Publish date", exact: true })
    .fill("2026-12-18");

  await page.getByRole("button", { name: "Create" }).click();

  // On success Keystatic routes to the new entry at .../item/<slug>.
  await page.waitForURL(/\/keystatic\/collection\/insights\/item\//);
  const slug = decodeURIComponent(page.url().split("/item/")[1] ?? "");
  expect(slug.length).toBeGreaterThan(0);
  expect(slug.startsWith(TEST_SLUG_PREFIX)).toBe(true);

  // The created entry keeps the title we typed.
  await expect(
    page.getByRole("textbox", { name: "Title", exact: true }),
  ).toHaveValue(title);

  // Creating writes the entry file asynchronously; wait until it is actually on
  // disk before re-opening it, or a fresh load reads a file that isn't there yet.
  await expect
    .poll(() => fileForSlug(slug), { timeout: 20_000 })
    .not.toBeNull();

  // Re-open the entry from a fresh navigation so the editor is fully settled
  // before we edit it — the DOM right after create still re-renders and would
  // detach elements mid-interaction.
  await page.goto(`/keystatic/collection/insights/item/${slug}`);
  const summary = page.getByRole("textbox", { name: /Short summary/ });
  await expect(summary).toBeVisible({ timeout: 180_000 });
  await expect(summary).toHaveValue(
    "Created by the content-editor end-to-end test.",
  );

  // Editing: change the summary with real keystrokes so Keystatic registers the
  // change even when the field finished hydrating only after a slow cold compile
  // (a plain fill() can land before hydration and leave the entry "clean").
  await summary.click();
  await summary.press("ControlOrMeta+a");
  await summary.press("Delete");
  const editedSummary = "Edited by the content-editor end-to-end test.";
  await summary.pressSequentially(editedSummary);
  await expect(summary).toHaveValue(editedSummary);

  // The change makes the entry dirty, which reveals the Save button.
  const saveButton = page.getByRole("button", { name: "Save", exact: true });
  await expect(saveButton).toBeVisible({ timeout: 30_000 });
  await saveButton.click();

  // After a successful save there are no unsaved changes left.
  await expect(page.getByText("Unsaved", { exact: true })).toHaveCount(0);

  // Wait until Keystatic has actually flushed the entry to disk (the write is
  // async and can land after the UI settles) so afterEach can delete it.
  await expect
    .poll(
      async () => {
        try {
          return (await readdir(INSIGHTS_DIR)).some((name) =>
            name.startsWith(TEST_SLUG_PREFIX),
          );
        } catch {
          return false;
        }
      },
      { timeout: 15_000 },
    )
    .toBe(true);
});
