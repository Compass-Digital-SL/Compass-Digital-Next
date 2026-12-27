import { test, expect, type APIRequestContext } from "@playwright/test";
import oldUrls from "../docs/seo/redirects.json" with { type: "json" };

/**
 * Old WordPress URLs (COMDIGIT-157.3): each moves with one 301 to a page that
 * loads, or answers 410 when nothing replaces it. Runs on the production build.
 */

async function expectOneHop(
  request: APIRequestContext,
  from: string,
  to: string,
): Promise<void> {
  const res = await request.get(from, { maxRedirects: 0 });
  expect(res.status(), `${from} status`).toBe(301);
  const target = new URL(res.headers()["location"] ?? "", "http://localhost:3000");
  expect(target.pathname, `${from} target`).toBe(to);
  const landed = await request.get(target.pathname + target.search, {
    maxRedirects: 0,
  });
  expect(landed.status(), `${to} loads without another hop`).toBe(200);
}

for (const { source, destination } of oldUrls) {
  test(`${source} moves to ${destination} in one hop`, async ({ request }) => {
    await expectOneHop(request, source, destination);
    // Same single hop when the old link is missing its trailing slash.
    await expectOneHop(request, source.replace(/\/$/, ""), destination);
  });
}

const PATTERNS: [string, string][] = [
  ["/insights/category/anything/page/2/", "/insights/"],
  ["/insights/tag/anything/", "/insights/"],
  ["/insights/industry/unknown/", "/industries/"],
  ["/insights/service/unknown/", "/services/"],
  ["/category/news/", "/insights/"],
  ["/tag/news/", "/insights/"],
  ["/author/admin/", "/insights/"],
  ["/feed/atom/", "/insights/"],
  ["/insights/some-post/feed/", "/insights/"],
  ["/?p=123", "/insights/"],
  ["/?cat=4", "/insights/"],
  ["/index.php", "/"],
  ["/wp-sitemap.xml", "/sitemap.xml"],
  ["/wp-sitemap-posts-page-1.xml", "/sitemap.xml"],
  ["/services", "/services/"],
  ["/services/seo?utm_source=x", "/services/seo/"],
];

test("other WordPress leftovers and missing slashes move in one hop", async ({
  request,
}) => {
  for (const [from, to] of PATTERNS) await expectOneHop(request, from, to);
});

test("URLs with no replacement answer 410 Gone", async ({ request }) => {
  for (const url of [
    "/wp-admin",
    "/wp-admin/",
    "/wp-admin/options.php",
    "/wp-login.php",
    "/search/",
    "/search/pos/",
    "/comments/feed/",
  ]) {
    const res = await request.get(url, { maxRedirects: 0 });
    expect(res.status(), url).toBe(410);
    expect(res.headers()["x-robots-tag"], url).toContain("noindex");
  }
});

test("an unknown insight or case study is a 404 on the first visit", async ({
  request,
}) => {
  // A fresh slug each run: the old bug only showed on the first request.
  const slug = `missing-${Date.now()}`;
  for (const url of [
    `/work/${slug}/`,
    `/insights/${slug}/`,
    "/work/ceylon-trails/", // a demo site: listed on /work, no page of its own
  ]) {
    const res = await request.get(url, { maxRedirects: 0 });
    expect(res.status(), url).toBe(404);
  }
});

test("links on the main pages never point at a redirect", async ({ page }) => {
  for (const url of ["/", "/services/", "/industries/", "/work/", "/faq/"]) {
    await page.goto(url);
    const hrefs = await page
      .locator('a[href^="/"]')
      .evaluateAll((els) => els.map((el) => el.getAttribute("href") ?? ""));
    expect(hrefs.length, url).toBeGreaterThan(0);
    for (const href of hrefs) {
      expect(new URL(href, "http://localhost:3000").pathname, url).toMatch(/\/$/);
    }
  }
});

test("the 404 page has one title that names the brand once", async ({ page }) => {
  await page.goto("/no-such-page/");
  await expect(page).toHaveTitle("Page not found | Compass Digital");
});
