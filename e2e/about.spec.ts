import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const PATH = "/about/";

test("About page loads with no console errors and no axe violations", async ({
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
  await expect(h1).toHaveText("A digital partner you can actually reach.");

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

test("the WhatsApp link opens safely in a new tab", async ({ page }) => {
  await page.goto(PATH);
  // Scope to the page body: the site footer has its own WhatsApp link.
  const whatsapp = page
    .getByRole("main")
    .getByRole("link", { name: /whatsapp/i });
  await expect(whatsapp).toHaveAttribute("href", /^https:\/\/wa\.me\/94763651998\?text=/);
  await expect(whatsapp).toHaveAttribute("target", "_blank");
  await expect(whatsapp).toHaveAttribute("rel", /noopener/);
});
