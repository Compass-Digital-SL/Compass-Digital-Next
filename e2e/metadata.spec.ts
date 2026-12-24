import { test, expect, type Page } from "@playwright/test";

/**
 * COMDIGIT-157.1 — every indexable page carries exactly one title, one meta
 * description, one canonical link and an Open Graph / Twitter image (drawn by
 * /og). Content entries (insights, case studies) get the same automatically
 * through the shared metadata helper, so one sample entry is checked too.
 */

const PUBLIC_PATHS = [
  "/",
  "/about/",
  "/contact/",
  "/faq/",
  "/get-a-quote/",
  "/process/",
  "/services/",
  "/services/seo/",
  "/services/website-design-and-development/",
  "/services/ecommerce-websites/",
  "/services/pos-systems/",
  "/services/mobile-app-development/",
  "/services/custom-software/",
  "/industries/",
  "/industries/retail-shops/",
  "/industries/restaurants-and-cafes/",
  "/industries/travel-and-tourism/",
  "/industries/ecommerce-brands/",
  "/industries/corporates-and-smes/",
  "/insights/",
  "/work/",
];

async function assertCoreMetadata(page: Page) {
  // Exactly one <title>, non-empty, ending in the brand.
  await expect(page.locator("head title")).toHaveCount(1);
  await expect(page).toHaveTitle(/Compass Digital/);

  // Exactly one meta description with content.
  const desc = page.locator('head meta[name="description"]');
  await expect(desc).toHaveCount(1);
  await expect(desc).toHaveAttribute("content", /.{20,}/);

  // Exactly one canonical link.
  const canonical = page.locator('head link[rel="canonical"]');
  await expect(canonical).toHaveCount(1);
  await expect(canonical).toHaveAttribute("href", /^https?:\/\/.+/);

  // Open Graph + Twitter image, both pointing at the branded /og route.
  await expect(page.locator('head meta[property="og:image"]')).toHaveAttribute(
    "content",
    /\/og\?title=/,
  );
  await expect(page.locator('head meta[property="og:title"]')).toHaveAttribute(
    "content",
    /.+/,
  );
  await expect(
    page.locator('head meta[name="twitter:card"]'),
  ).toHaveAttribute("content", "summary_large_image");
  await expect(
    page.locator('head meta[name="twitter:image"]'),
  ).toHaveAttribute("content", /\/og\?title=/);
}

for (const path of PUBLIC_PATHS) {
  test(`core metadata on ${path}`, async ({ page }) => {
    await page.goto(path);
    await assertCoreMetadata(page);
  });
}

test("a published insight gets article metadata and an OG image", async ({
  page,
}) => {
  await page.goto("/insights/");
  const href = await page
    .locator('a[href^="/insights/"]')
    .evaluateAll((els) =>
      els
        .map((e) => e.getAttribute("href"))
        .find((h): h is string => !!h && /^\/insights\/[^/]+\/?$/.test(h)),
    );
  // Pre-launch all entries are drafts, so the public list can be empty. The
  // helper is proven on an article in the unit test; skip here until an insight
  // is published, when this starts asserting the live page automatically.
  test.skip(!href, "no published insight to sample yet (all drafts pre-launch)");
  await page.goto(href as string);
  await expect(page).toHaveURL(/\/insights\/.+/);

  await assertCoreMetadata(page);
  await expect(page.locator('head meta[property="og:type"]')).toHaveAttribute(
    "content",
    "article",
  );
});
