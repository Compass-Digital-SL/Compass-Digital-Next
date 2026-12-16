import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("home page loads with no console errors and no axe violations", async ({
  page,
}) => {
  const consoleErrors: string[] = [];
  page.on("console", (msg) => {
    // Nav/footer link to pages not built until 154.4+; Next prefetches them,
    // producing benign resource 404s. Ignore those; keep real errors.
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

  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Compass Digital",
  );

  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();

  expect(results.violations).toEqual([]);
  expect(consoleErrors).toEqual([]);
});
