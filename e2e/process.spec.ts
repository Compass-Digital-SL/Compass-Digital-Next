import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const PATH = "/process/";

test("Process page loads with no console errors and no axe violations", async ({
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

  await page.goto(PATH);

  const h1 = page.getByRole("heading", { level: 1 });
  await expect(h1).toHaveCount(1);
  await expect(h1).toHaveText(
    "A clear path from first chat to launch, and after.",
  );

  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();

  expect(results.violations).toEqual([]);
  expect(consoleErrors).toEqual([]);
});

test("the primary call to action links to the free quote page", async ({
  page,
}) => {
  await page.goto(PATH);
  const quote = page
    .getByRole("main")
    .getByRole("link", { name: /get a free quote/i });
  await expect(quote).toHaveAttribute("href", "/get-a-quote/");
});
