import { test, expect, type Page } from "@playwright/test";

/**
 * COMDIGIT-157.2 — robots.txt, sitemap.xml and JSON-LD.
 *
 * Checks that the sitemap lists the public pages (and no private routes), that
 * robots.txt keeps the editor out and points at the sitemap, and that the
 * JSON-LD on key pages parses and carries the expected schema types.
 */

/** Parse every JSON-LD block on the page and return the objects' @type values. */
async function jsonLdTypes(page: Page): Promise<string[]> {
  const blocks = await page
    .locator('script[type="application/ld+json"]')
    .allTextContents();
  const types: string[] = [];
  for (const raw of blocks) {
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const type = parsed["@type"];
    if (typeof type === "string") types.push(type);
  }
  return types;
}

test("robots.txt allows the site, blocks the editor and links the sitemap", async ({
  request,
}) => {
  const res = await request.get("/robots.txt");
  expect(res.ok()).toBeTruthy();
  const body = await res.text();
  // Host-agnostic: the configured site origin (NEXT_PUBLIC_SITE_URL) can differ
  // from the test baseURL, so assert structure, not an exact origin.
  expect(body).toMatch(/Disallow:\s*\/keystatic/);
  expect(body).toMatch(/Sitemap:\s*https?:\/\/\S+\/sitemap\.xml/);
});

test("sitemap.xml lists public pages and excludes private routes", async ({
  request,
}) => {
  const res = await request.get("/sitemap.xml");
  expect(res.ok()).toBeTruthy();
  const xml = await res.text();

  // Compare by pathname so the test does not depend on the configured origin.
  const paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/gu)]
    .map((m) => m[1])
    .filter((loc): loc is string => Boolean(loc))
    .map((loc) => new URL(loc).pathname);

  expect(paths).toContain("/");
  expect(paths).toContain("/services/seo/");
  expect(paths).toContain("/get-a-quote/");

  expect(paths.some((p) => p.includes("/keystatic"))).toBe(false);
  expect(paths.some((p) => p.includes("/styleguide"))).toBe(false);
  expect(paths.some((p) => p.includes("/thank-you"))).toBe(false);
});

test("the home page carries Organization and WebSite JSON-LD that parses", async ({
  page,
}) => {
  await page.goto("/");
  const types = await jsonLdTypes(page);
  expect(types).toContain("Organization");
  expect(types).toContain("WebSite");
});

test("a service page carries Service and BreadcrumbList JSON-LD", async ({
  page,
}) => {
  await page.goto("/services/seo/");
  const types = await jsonLdTypes(page);
  expect(types).toContain("Service");
  expect(types).toContain("BreadcrumbList");
});

test("the FAQ page carries FAQPage JSON-LD with real questions", async ({
  page,
}) => {
  await page.goto("/faq/");
  const faq = await page
    .locator('script[type="application/ld+json"]')
    .evaluateAll((els) =>
      els
        .map((el) => JSON.parse(el.textContent ?? "{}"))
        .find((obj) => obj["@type"] === "FAQPage"),
    );
  expect(faq).toBeTruthy();
  expect(Array.isArray(faq.mainEntity)).toBe(true);
  expect(faq.mainEntity.length).toBeGreaterThan(0);
  expect(faq.mainEntity[0].acceptedAnswer.text).toMatch(/.{5,}/);
});
