import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { E2E_PREVIEW_SECRET } from "./preview-secret";

/**
 * Publish flow (COMDIGIT-161.4). Runs against the production build, where the
 * content loaders exclude drafts. Every migrated entry is still a draft, so the
 * live site shows none of them; an editor reaches a draft only through the
 * gated preview route (Next.js Draft Mode). These tests prove both sides:
 * drafts are invisible on the live site, and visible in preview.
 */

const DRAFT_PATH = "/insights/website-cost-sri-lanka";
const DRAFT_TITLE = "How much does a website cost in Sri Lanka?";

function previewLink(path: string, secret = E2E_PREVIEW_SECRET): string {
  return `/api/preview?secret=${encodeURIComponent(secret)}&path=${encodeURIComponent(path)}`;
}

async function expectNoAxeViolations(page: Page): Promise<void> {
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(results.violations).toEqual([]);
}

test("an unpublished draft is not on the live site (404)", async ({ page }) => {
  const res = await page.goto(DRAFT_PATH);
  expect(res?.status()).toBe(404);
});

test("the insights hub shows the empty state and is accessible", async ({
  page,
}) => {
  await page.goto("/insights");
  const h1 = page.getByRole("heading", { level: 1 });
  await expect(h1).toHaveCount(1);
  await expect(h1).toHaveText("Plain advice on getting your business online.");
  await expect(page.getByText("No articles yet")).toBeVisible();
  await expectNoAxeViolations(page);
});

test("an editor can preview a draft at its real URL, then leave preview", async ({
  page,
}) => {
  // Turn preview on — the route sets the Draft Mode cookie and redirects.
  await page.goto(previewLink(DRAFT_PATH));
  await expect(page).toHaveURL(new RegExp(`${DRAFT_PATH}/?$`));

  // The draft now renders, with a clear preview banner.
  const h1 = page.getByRole("heading", { level: 1 });
  await expect(h1).toHaveText(DRAFT_TITLE);
  await expect(page.getByRole("status")).toContainText("Preview mode");
  await expectNoAxeViolations(page);

  // Leave preview, then confirm the draft is hidden again on the live site.
  await page.goto("/api/preview?disable=1");
  const res = await page.goto(DRAFT_PATH);
  expect(res?.status()).toBe(404);
});

test("a wrong preview secret is rejected and never reveals the draft", async ({
  page,
}) => {
  const res = await page.goto(previewLink(DRAFT_PATH, "not-the-secret"));
  expect(res?.status()).toBe(404);
  // No Draft Mode cookie was set, so the draft stays hidden.
  const again = await page.goto(DRAFT_PATH);
  expect(again?.status()).toBe(404);
});
