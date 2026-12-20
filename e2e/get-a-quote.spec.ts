import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const PATH = "/get-a-quote/";

test("Get a quote page loads with no console errors and no axe violations", async ({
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
  await expect(h1).toHaveText("Tell us where you want to go.");

  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();

  expect(results.violations).toEqual([]);
  expect(consoleErrors).toEqual([]);
});

test("the quote form exposes its labelled fields and submit button", async ({
  page,
}) => {
  await page.goto(PATH);
  await expect(page.getByLabel("Your name")).toBeVisible();
  await expect(page.getByLabel("Business name")).toBeVisible();
  await expect(page.getByLabel("Phone or WhatsApp number")).toBeVisible();
  await expect(page.getByLabel("What do you need?")).toBeVisible();
  await expect(page.getByLabel("Your message")).toBeVisible();
  await expect(
    page.getByRole("button", { name: /get my free quote/i }),
  ).toBeVisible();
});

test("a ?service= link pre-selects that service in the form", async ({
  page,
}) => {
  await page.goto(`${PATH}?service=seo`);
  await expect(page.getByLabel("What do you need?")).toHaveValue("seo");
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
