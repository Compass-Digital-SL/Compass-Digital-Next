import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { E2E_PREVIEW_SECRET } from "./preview-secret";

/**
 * Work showcase (COMDIGIT-154.6; demo sites added in 154.7 Part B). Runs against
 * the production build, where the content loaders drop drafts. The 58 demo/
 * product sites are published and grouped by trade; the migrated CeylonPrivé case
 * study is still a draft, so the live /work/ shows it only through the gated Draft
 * Mode preview. These tests prove the designed page, the grouping and jump list,
 * the label rule, every demo's image + safe external link, and that drafts stay
 * off the live site but show in preview.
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

test("every published demo site shows once with an image and a safe external link", async ({
  page,
}) => {
  await page.goto("/work");

  // Demo/product cards live inside the trade-group sections.
  const demoLinks = page.locator('section[id^="trade-"] a[target="_blank"]');
  await expect(demoLinks).toHaveCount(59);

  // Each opens safely in a new tab.
  const rels = await demoLinks.evaluateAll((els) =>
    els.map((e) => e.getAttribute("rel") ?? ""),
  );
  expect(rels.every((r) => r.includes("noopener") && r.includes("noreferrer"))).toBe(
    true,
  );
  const hrefs = await demoLinks.evaluateAll((els) =>
    els.map((e) => (e as HTMLAnchorElement).getAttribute("href") ?? ""),
  );
  expect(new Set(hrefs).size).toBe(59); // each site appears exactly once
  expect(hrefs.every((h) => /^https?:\/\//.test(h))).toBe(true);

  // Every demo card carries a screenshot with non-empty alt text.
  const imgs = page.locator('section[id^="trade-"] img');
  await expect(imgs).toHaveCount(59);
  const alts = await imgs.evaluateAll((els) =>
    els.map((e) => e.getAttribute("alt") ?? ""),
  );
  expect(alts.every((a) => a.trim().length > 0)).toBe(true);

  // 58 demo sites + our one product.
  await expect(page.getByText("Demo site", { exact: true })).toHaveCount(58);
  await expect(page.getByText("Our product", { exact: true })).toHaveCount(1);
});

test("the trade-group jump list links to each group section", async ({ page }) => {
  await page.goto("/work");
  const nav = page.getByRole("navigation", { name: "Jump to a trade" });
  const links = nav.getByRole("link");
  await expect(links).toHaveCount(8); // the eight trade groups (no client work live)

  const hrefs = await links.evaluateAll((els) =>
    els.map((e) => (e as HTMLAnchorElement).getAttribute("href") ?? ""),
  );
  for (const href of hrefs) {
    expect(href.startsWith("#trade-")).toBe(true);
    await expect(page.locator(`section${href}`)).toHaveCount(1);
  }
});

test("our own product is labelled and linked as a product, not a demo", async ({
  page,
}) => {
  await page.goto("/work");
  const product = page.getByRole("link", {
    name: "Open Acync Ravers (opens in a new tab)",
  });
  await expect(product).toHaveAttribute("target", "_blank");
  await expect(product).toHaveAttribute("rel", /noopener/);
  await expect(product).toHaveAttribute("href", "https://acyncravers-lk.vercel.app");
});

test("the call to action links to the quote page and WhatsApp", async ({
  page,
}) => {
  await page.goto("/work");
  // next/link normalises the trailing slash on internal hrefs.
  await expect(
    page
      .getByRole("main")
      .getByRole("link", { name: "Talk to us", exact: true }),
  ).toHaveAttribute("href", /\/get-a-quote\/?$/);

  const whatsapp = page.getByRole("link", {
    name: "Message us on WhatsApp (opens in a new tab)",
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
