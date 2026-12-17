import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

type Page = { path: string; h1: string };

const HUB: Page = {
  path: "/industries/",
  h1: "Built for your line of work, not a one-size-fits-all template.",
};

const INDUSTRY_PAGES: Page[] = [
  {
    path: "/industries/retail-shops/",
    h1: "Sell faster at the counter, and get found before customers leave home.",
  },
  {
    path: "/industries/restaurants-and-cafes/",
    h1: "Turn tables faster, take orders online, and fill more seats.",
  },
  {
    path: "/industries/travel-and-tourism/",
    h1: "Win direct bookings from travellers before an agency takes the cut.",
  },
  {
    path: "/industries/ecommerce-brands/",
    h1: "An online store built to sell, fast, findable, and yours to grow.",
  },
  {
    path: "/industries/corporates-and-smes/",
    h1: "A professional website and software your business can rely on.",
  },
];

for (const p of [HUB, ...INDUSTRY_PAGES]) {
  test(`${p.path} loads with one H1, no console errors and no axe violations`, async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    page.on("console", (msg) => {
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

    await page.goto(p.path);

    const h1 = page.getByRole("heading", { level: 1 });
    await expect(h1).toHaveCount(1);
    await expect(h1).toHaveText(p.h1);

    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();

    expect(results.violations).toEqual([]);
    expect(consoleErrors).toEqual([]);

    const quote = page
      .getByRole("main")
      .getByRole("link", { name: /get a free quote/i })
      .first();
    await expect(quote).toHaveAttribute("href", "/get-a-quote");
  });
}

test("the hub links to each of the five industry pages", async ({ page }) => {
  await page.goto(HUB.path);
  const main = page.getByRole("main");
  for (const p of INDUSTRY_PAGES) {
    const href = p.path.replace(/\/$/, "");
    await expect(main.locator(`a[href="${href}"]`)).toHaveCount(1);
  }
});
