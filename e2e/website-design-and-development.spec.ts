import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const PATH = "/services/website-design-and-development/";

test("website design service page loads with no console errors and no axe violations", async ({
  page,
}) => {
  const consoleErrors: string[] = [];
  page.on("console", (msg) => {
    // Links point to pages not built yet; Next prefetches them, producing
    // benign resource 404s. Ignore those.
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

  await page.goto(PATH);

  const h1 = page.getByRole("heading", { level: 1 });
  await expect(h1).toHaveCount(1);
  await expect(h1).toHaveText(
    "A website you’re proud to share, fast, modern and easy to run.",
  );

  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();

  expect(results.violations).toEqual([]);
  expect(consoleErrors).toEqual([]);
});

test("the primary call to action goes to the quote page", async ({ page }) => {
  await page.goto(PATH);
  const cta = page.getByRole("link", { name: /get a free quote/i }).first();
  // Canonical source href is /get-a-quote/; Next serves it slash-less (157).
  await expect(cta).toHaveAttribute("href", /^\/get-a-quote\/?$/);
});
