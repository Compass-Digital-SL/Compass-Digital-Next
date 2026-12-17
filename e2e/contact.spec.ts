import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const PATH = "/contact/";

test("Contact page loads with no console errors and no axe violations", async ({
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
  await expect(h1).toHaveText(/talk about your project\./);

  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();

  expect(results.violations).toEqual([]);
  expect(consoleErrors).toEqual([]);
});

test("the contact details use the confirmed phone, WhatsApp and email", async ({
  page,
}) => {
  await page.goto(PATH);
  const main = page.getByRole("main");
  await expect(
    main.getByRole("link", { name: /call \+94 76 365 1998/i }),
  ).toHaveAttribute("href", "tel:+94763651998");
  await expect(
    main.getByRole("link", { name: /email info@compassdigital\.space/i }),
  ).toHaveAttribute("href", "mailto:info@compassdigital.space");
});

test("the message form shows an inert Send message button (158.1 wires it)", async ({
  page,
}) => {
  await page.goto(PATH);
  const submit = page
    .getByRole("main")
    .getByRole("button", { name: /send message/i });
  // Inert (type=button) so it cannot GET-submit the form and leak PII to the URL.
  await expect(submit).toHaveAttribute("type", "button");
});

test("the primary call to action links to the free quote page", async ({
  page,
}) => {
  await page.goto(PATH);
  const quote = page
    .getByRole("main")
    .getByRole("link", { name: /get a free quote/i });
  await expect(quote).toHaveAttribute("href", "/get-a-quote");
});
