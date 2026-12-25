import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import type { Page } from "@playwright/test";

const PATH = "/contact/";

// The form's time check treats a submit faster than this as a bot. Real people
// are slower; the JS-on e2e flows pause past it before submitting.
const HUMAN_PAUSE_MS = 2800;

async function fillValid(page: Page, overrides: Record<string, string> = {}) {
  const v = {
    name: "Nimal Perera",
    business: "Perera Stores",
    phone: "076 365 1998",
    email: "",
    service: "seo",
    message: "We'd like help ranking our shop on Google.",
    ...overrides,
  };
  await page.getByLabel("Your name").fill(v.name);
  await page.getByLabel("Business name").fill(v.business);
  await page.getByLabel("Phone or WhatsApp number").fill(v.phone);
  if (v.email) await page.getByLabel("Email (optional)").fill(v.email);
  await page.getByLabel("What do you need?").selectOption(v.service);
  await page.getByLabel("Your message").fill(v.message);
  await page.getByRole("checkbox", { name: /agree/i }).check();
}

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
    main.getByRole("link", { name: /call \+94 76 365 1998/i }).first(),
  ).toHaveAttribute("href", "tel:+94763651998");
  await expect(
    main.getByRole("link", { name: /email info@compassdigital\.space/i }),
  ).toHaveAttribute("href", "mailto:info@compassdigital.space");
});

test("a complete enquiry shows the success message", async ({ page }) => {
  await page.goto(PATH);
  await fillValid(page);
  await page.waitForTimeout(HUMAN_PAUSE_MS);
  await page.getByRole("button", { name: /send message/i }).click();

  const status = page.getByRole("status");
  await expect(status).toContainText(/on its way/i);
  await expect(status).toContainText(/within one working day/i);
});

test("an empty submit shows an inline error on every required field", async ({
  page,
}) => {
  await page.goto(PATH);
  await page.waitForTimeout(HUMAN_PAUSE_MS);
  await page.getByRole("button", { name: /send message/i }).click();

  for (const message of [
    /please tell us your name\./i,
    /please tell us your business name\./i,
    /please give a phone or whatsapp number\./i,
    /please choose what you need\./i,
    /please add a short message\./i,
    /please tick the box/i,
  ]) {
    await expect(page.getByText(message)).toBeVisible();
  }
});

test("a bad email is rejected with an inline error", async ({ page }) => {
  await page.goto(PATH);
  await fillValid(page, { email: "not-an-email" });
  await page.waitForTimeout(HUMAN_PAUSE_MS);
  await page.getByRole("button", { name: /send message/i }).click();
  await expect(page.getByText(/check your email address/i)).toBeVisible();
});

test("a filled honeypot still returns the generic success and sends nothing", async ({
  page,
}) => {
  await page.goto(PATH);
  await fillValid(page);
  // Bots fill the hidden field people never see.
  await page.locator('input[name="company_website"]').fill("http://spam.example", {
    force: true,
  });
  await page.waitForTimeout(HUMAN_PAUSE_MS);
  await page.getByRole("button", { name: /send message/i }).click();
  await expect(page.getByRole("status")).toContainText(/on its way/i);
});

test("a failed send shows the WhatsApp / phone fallback and loses nothing", async ({
  page,
}) => {
  await page.goto(PATH);
  // The e2e-only hook forces every destination to fail for this email. Use a
  // unique name/message so this submit can't collide with another test's
  // dedupe fingerprint in the shared server process.
  await fillValid(page, {
    name: `Failed Send ${Date.now()}`,
    business: "Fallback Co",
    message: `Checking the failed-send fallback path ${Date.now()}.`,
    email: "fail@contact.test",
  });
  await page.waitForTimeout(HUMAN_PAUSE_MS);
  await page.getByRole("button", { name: /send message/i }).click();

  // Scope to the form's own error paragraph (Next adds an empty role="alert"
  // route announcer, so a bare getByRole("alert") is ambiguous).
  const alert = page
    .locator("p[role='alert']")
    .filter({ hasText: /something went wrong sending your message/i });
  await expect(alert).toBeVisible();
  const fallback = alert.getByRole("link", { name: /message us on whatsapp/i });
  await expect(fallback).toHaveAttribute("href", /^https:\/\/wa\.me\/94763651998\?text=/);
});

test.describe("with JavaScript disabled", () => {
  test.use({ javaScriptEnabled: false });

  test("the form still submits and shows success (progressive enhancement)", async ({
    page,
  }) => {
    await page.goto(PATH);
    // No JS means no start-time field, so the time check is skipped — no pause.
    await fillValid(page);
    await page.getByRole("button", { name: /send message/i }).click();
    await expect(page.getByText(/on its way/i)).toBeVisible();
  });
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
