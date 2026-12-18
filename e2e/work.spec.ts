import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { E2E_PREVIEW_SECRET } from "./preview-secret";

/**
 * Work showcase (COMDIGIT-154.6). Runs against the production build, where the
 * content loaders drop drafts. Every migrated work entry is still a draft, so
 * the live /work/ shows none of them; an editor reaches one through the gated
 * Draft Mode preview. These tests prove the designed page, the label rule, the
 * safe external link and that drafts stay off the live site but show in preview.
 */

const CASE_STUDY_PATH = "/work/ceylonprive-travels";

function previewLink(path: string, secret = E2E_PREVIEW_SECRET): string {
  return `/api/preview?secret=${encodeURIComponent(secret)}&path=${encodeURIComponent(path)}`;
}

async function expectNoAxeViolations(page: Page): Promise<void> {
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(results.violations).toEqual([]);
}

test("the showcase loads with one H1 and is accessible", async ({ page }) => {
  await page.goto("/work");
  const h1 = page.getByRole("heading", { level: 1 });
  await expect(h1).toHaveCount(1);
  await expect(h1).toHaveText("Real businesses, real results.");
  await expect(page).toHaveTitle(/Our Work \| Compass Digital/);
  await expectNoAxeViolations(page);
});

test("no console errors on the showcase", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await page.goto("/work");
  expect(errors).toEqual([]);
});

test("the call to action links to the quote page and WhatsApp", async ({
  page,
}) => {
  await page.goto("/work");
  // next/link normalises the trailing slash on internal hrefs.
  await expect(
    page.getByRole("link", { name: "Get a free quote" }),
  ).toHaveAttribute("href", /\/get-a-quote\/?$/);

  const whatsapp = page.getByRole("link", {
    name: "Talk to us on WhatsApp (opens in a new tab)",
  });
  await expect(whatsapp).toHaveAttribute("href", /wa\.me/);
  await expect(whatsapp).toHaveAttribute("rel", /noopener/);
  await expect(whatsapp).toHaveAttribute("target", "_blank");
});

test("a draft work item is not on the live showcase or its own URL", async ({
  page,
}) => {
  await page.goto("/work");
  // No card links to the draft case study on the live site.
  await expect(
    page.locator(`a[href*="/work/ceylonprive-travels"]`),
  ).toHaveCount(0);

  // And its own URL 404s while it is a draft.
  const res = await page.goto(CASE_STUDY_PATH);
  expect(res?.status()).toBe(404);
});

test("an editor previewing sees the draft client work featured and labelled", async ({
  page,
}) => {
  await page.goto(previewLink("/work"));
  await expect(page).toHaveURL(/\/work\/?$/);

  // The draft client case study now shows, labelled and linking to its page.
  await expect(page.getByText("Client project")).toBeVisible();
  const link = page.getByRole("link", { name: /CeylonPriv/ });
  await expect(link.first()).toHaveAttribute(
    "href",
    new RegExp(`${CASE_STUDY_PATH}/?$`),
  );
  await expect(page.getByRole("status")).toContainText("Preview mode");
  await expectNoAxeViolations(page);

  // Leaving preview hides the draft again.
  await page.goto("/api/preview?disable=1");
  await page.goto("/work");
  await expect(
    page.locator(`a[href*="/work/ceylonprive-travels"]`),
  ).toHaveCount(0);
});
