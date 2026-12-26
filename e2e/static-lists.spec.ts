import { test, expect } from "@playwright/test";
import { E2E_PREVIEW_SECRET } from "./preview-secret";

/**
 * List pages without JavaScript (COMDIGIT-157.3a). Search engines and visitors
 * must get the published items in the first HTML, not a "Loading" fallback.
 * Drafts stay out of the public HTML and still show in the gated preview.
 *
 * Every insight and case study is a draft for now, so the article bodies can
 * only be checked through preview; update the empty-state test when the first
 * insight is published.
 */

test.use({ javaScriptEnabled: false });

const DRAFT_INSIGHT = "website-cost-sri-lanka";
const DRAFT_WORK = "ceylonprive-travels";

function previewLink(path: string): string {
  return `/api/preview?secret=${encodeURIComponent(E2E_PREVIEW_SECRET)}&path=${encodeURIComponent(path)}`;
}

test("the work list is in the first HTML", async ({ page, request }) => {
  const html = await (await request.get("/work/")).text();
  expect(html).not.toContain("Loading");
  expect(html).not.toContain(DRAFT_WORK);

  await page.goto("/work/");
  const cards = page.locator('section[id^="trade-"] a[target="_blank"]');
  await expect(cards).toHaveCount(59);
  await expect(cards.first()).toBeVisible();
});

test("the insights list is in the first HTML", async ({ page, request }) => {
  const html = await (await request.get("/insights/")).text();
  expect(html).not.toContain("Loading");
  expect(html).not.toContain(DRAFT_INSIGHT);

  await page.goto("/insights/");
  await expect(page.getByText("No articles yet")).toBeVisible();
});

test("both list pages are served as static pages", async ({ request }) => {
  for (const path of ["/work/", "/insights/"]) {
    const res = await request.get(path);
    expect(res.headers()["x-nextjs-cache"], path).toBe("HIT");
  }
});

test("a draft shows in the preview lists, never on the public ones", async ({
  page,
}) => {
  const lists = [
    { path: "/insights/", href: `/insights/${DRAFT_INSIGHT}` },
    { path: "/work/", href: `/work/${DRAFT_WORK}` },
  ];
  for (const { path, href } of lists) {
    const draftLink = page.locator(`main a[href*="${href}"]`).first();

    await page.goto(previewLink(path));
    await expect(page.getByRole("status")).toContainText("Preview mode");
    await expect(draftLink).toBeVisible();

    await page.goto("/api/preview?disable=1");
    await page.goto(path);
    await expect(draftLink).toHaveCount(0);
  }
});

test("article and case-study text is in the HTML, not streamed in later", async ({
  page,
}) => {
  const bodies = [
    {
      path: `/insights/${DRAFT_INSIGHT}/`,
      heading: "What you are actually paying for",
    },
    { path: `/work/${DRAFT_WORK}/`, heading: "The story" },
  ];
  for (const { path, heading } of bodies) {
    await page.goto(previewLink(path));
    await expect(page.getByRole("heading", { name: heading })).toBeVisible();
  }
});
