import { test, expect } from "@playwright/test";
import type { Page } from "@playwright/test";

/**
 * The whole enquiry journey, end to end (COMDIGIT-158.4).
 *
 * A visitor lands on a service page, clicks the free-call button, fills the
 * quote form and submits — and we confirm the lead reached a destination with
 * the right source page and service. The destination is mocked: the server
 * action's LEADS_E2E hook (playwright.config.ts) routes accepted leads to an
 * in-memory capture destination, read back here via /api/test/last-lead. No
 * lead is ever sent to a real inbox or sheet from this suite.
 *
 * Covered: the happy path on desktop, the same path on a 390px mobile
 * viewport, and the failure path (destination fails → the visitor sees the
 * WhatsApp / phone fallback and nothing is lost silently).
 */

// The form's time check treats a submit faster than 2.5s as a bot.
const HUMAN_PAUSE_MS = 2800;

// The action rate-limits by IP (6 submits / 10 min) and every e2e submit shares
// the localhost IP. Give each test its own forwarded IP so it gets its own
// bucket and never trips — or starves — the shared limit. A random TEST-NET-3
// (203.0.113.0/24) address keeps tests isolated even across parallel workers.
async function isolateByIp(page: Page) {
  const octet = 1 + Math.floor(Math.random() * 254);
  await page.setExtraHTTPHeaders({ "x-forwarded-for": `203.0.113.${octet}` });
}

type LeadShape = {
  name: string;
  business: string;
  phone: string;
  email?: string;
  service: string;
  message: string;
  pageUrl: string;
  submittedAt: string;
};

async function capturedLeadNamed(
  page: Page,
  name: string,
): Promise<LeadShape | null> {
  const res = await page.request.get(
    `/api/test/last-lead?name=${encodeURIComponent(name)}`,
  );
  expect(res.ok()).toBeTruthy();
  const body = (await res.json()) as { lead: LeadShape | null };
  return body.lead;
}

async function fillQuote(
  page: Page,
  overrides: Record<string, string> = {},
) {
  const v = {
    name: "Nimal Perera",
    business: "Perera Stores",
    phone: "076 365 1998",
    service: "seo",
    message: "We'd like help ranking our shop on Google.",
    ...overrides,
  };
  await page.getByLabel("Your name").fill(v.name);
  await page.getByLabel("Business name").fill(v.business);
  await page.getByLabel("Phone or WhatsApp number").fill(v.phone);
  if (overrides.email) await page.getByLabel("Email (optional)").fill(overrides.email);
  await page.getByLabel("What do you need?").selectOption(v.service);
  await page.getByLabel("Your message").fill(v.message);
  await page.getByRole("checkbox", { name: /agree/i }).check();
}

test.describe("enquiry journey — service page to delivered lead", () => {
  test("a visitor goes from a service page through the free-call button to a delivered lead", async ({
    page,
  }) => {
    await isolateByIp(page);
    // 1. Start on a service page.
    await page.goto("/services/seo/");
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);

    // 2. Click the free-call button; it takes them to the quote form.
    await page
      .getByRole("main")
      .getByRole("link", { name: /ask for a free seo review/i })
      .first()
      .click();
    await expect(page).toHaveURL(/\/get-a-quote\/?$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Tell us where you want to go.",
    );

    // 3. Fill and submit the enquiry.
    const stamp = Date.now();
    const name = `Journey Desktop ${stamp}`;
    await fillQuote(page, {
      name,
      message: `Desktop journey enquiry ${stamp}.`,
    });
    await page.waitForTimeout(HUMAN_PAUSE_MS);
    await page.getByRole("button", { name: /get my free quote/i }).click();

    // 4. The visitor sees the success message.
    const status = page.getByRole("status");
    await expect(status).toContainText(/on its way/i);
    await expect(status).toContainText(/within one working day/i);

    // 5. The lead reached the destination with the right page and service.
    const lead = await capturedLeadNamed(page, name);
    expect(lead).not.toBeNull();
    expect(lead?.pageUrl).toBe("/get-a-quote/");
    expect(lead?.service).toBe("SEO");
    expect(lead?.name).toBe(name);
    expect(lead?.business).toBe("Perera Stores");
    expect(lead?.phone).toBe("076 365 1998");
    expect(lead?.submittedAt).toBeTruthy();
  });

  test("the same journey works on a 390px mobile viewport", async ({ page }) => {
    await isolateByIp(page);
    await page.setViewportSize({ width: 390, height: 844 });

    await page.goto("/services/seo/");
    await page
      .getByRole("main")
      .getByRole("link", { name: /ask for a free seo review/i })
      .first()
      .click();
    await expect(page).toHaveURL(/\/get-a-quote\/?$/);

    const stamp = Date.now();
    const name = `Journey Mobile ${stamp}`;
    await fillQuote(page, {
      name,
      message: `Mobile journey enquiry ${stamp}.`,
    });
    await page.waitForTimeout(HUMAN_PAUSE_MS);
    await page.getByRole("button", { name: /get my free quote/i }).click();

    await expect(page.getByRole("status")).toContainText(/on its way/i);

    const lead = await capturedLeadNamed(page, name);
    expect(lead?.pageUrl).toBe("/get-a-quote/");
    expect(lead?.service).toBe("SEO");
    expect(lead?.name).toBe(name);
  });

  test("when the destination fails, the visitor sees the WhatsApp / phone fallback and nothing is lost", async ({
    page,
  }) => {
    await isolateByIp(page);
    await page.goto("/get-a-quote/");

    // The LEADS_E2E hook forces every send to fail for this email. A unique
    // name / message avoids colliding with another test's dedupe fingerprint
    // in the shared server process.
    const stamp = Date.now();
    const name = `Journey Fail ${stamp}`;
    await fillQuote(page, {
      name,
      message: `Failure-path enquiry ${stamp}.`,
      email: "fail@contact.test",
    });
    await page.waitForTimeout(HUMAN_PAUSE_MS);
    await page.getByRole("button", { name: /get my free quote/i }).click();

    // The form's own error paragraph (Next adds an empty route-announcer
    // role="alert", so scope to the message text).
    const alert = page
      .locator("p[role='alert']")
      .filter({ hasText: /something went wrong sending your message/i });
    await expect(alert).toBeVisible();
    await expect(
      alert.getByRole("link", { name: /message us on whatsapp/i }),
    ).toHaveAttribute("href", /^https:\/\/wa\.me\/94763651998\?text=/);

    // Nothing was delivered: this enquiry never reached a destination.
    const lead = await capturedLeadNamed(page, name);
    expect(lead).toBeNull();
  });
});
