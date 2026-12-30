import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("home page loads with no console errors and no axe violations", async ({
  page,
}) => {
  const consoleErrors: string[] = [];
  page.on("console", (msg) => {
    // Nav/footer and in-page links point to pages not built yet; Next
    // prefetches them, producing benign resource 404s. Ignore those.
    if (
      msg.type() === "error" &&
      !msg.text().includes("Failed to load resource")
    ) {
      consoleErrors.push(msg.text());
    }
  });
  page.on("pageerror", (err) => {
    consoleErrors.push(err.message);
  });

  await page.goto("/");

  const h1 = page.getByRole("heading", { level: 1 });
  await expect(h1).toHaveCount(1);
  await expect(h1).toHaveText("Find your way forward.");

  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();

  expect(results.violations).toEqual([]);
  expect(consoleErrors).toEqual([]);
});

test("the primary call to action goes to the quote page", async ({ page }) => {
  await page.goto("/");
  const cta = page.getByRole("link", { name: /^talk to us$/i }).first();
  // Canonical source href is /get-a-quote/; Next serves it slash-less (157).
  await expect(cta).toHaveAttribute("href", /^\/get-a-quote\/?$/);
});

test("the site previews load on phones and the row can be swiped", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const section = page.getByRole("region", { name: "See what we can build" });
  await section.scrollIntoViewIfNeeded();
  await expect(section.getByRole("listitem")).toHaveCount(5);

  const first = section.getByRole("img").first();
  await expect
    .poll(() => first.evaluate((img: HTMLImageElement) => img.naturalWidth))
    .toBeGreaterThan(0);

  // The row scrolls inside itself; the page never scrolls sideways.
  const list = section.getByRole("list");
  expect(
    await list.evaluate((el) => el.scrollWidth > el.clientWidth),
  ).toBe(true);
  expect(
    await page.evaluate(
      () =>
        document.documentElement.scrollWidth <=
        document.documentElement.clientWidth,
    ),
  ).toBe(true);
});

test("the compass dial is straight again after jumping back to the top", async ({
  page,
}) => {
  await page.goto("/");
  await page.mouse.move(300, 300); // loads the compass behaviour
  const dial = page.locator("[data-compass-bezel]");
  const jump = (y: number) =>
    page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), y);
  await jump(250);
  await expect(dial).toHaveAttribute("style", /rotate\(-20/);
  await jump(4000);
  await jump(0);
  await expect(dial).toHaveAttribute("style", /rotate\((-)?0(\.00)?deg\)/);
});
