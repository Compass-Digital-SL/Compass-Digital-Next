import { test, expect } from "@playwright/test";

/**
 * Analytics behaviour (COMDIGIT-158.3).
 *
 * Vercel Web Analytics + Speed Insights load only on a real Vercel deployment
 * (gated by NEXT_PUBLIC_VERCEL_ENV — see `analyticsEnabled`), because the
 * `/_vercel/*` scripts only exist there. These e2e tests run off-Vercel (local
 * `pnpm build && pnpm start`, and CI), so the key guarantees to prove here are:
 *   1. no analytics scripts are injected anywhere off-Vercel, so no 404/MIME
 *      console errors appear on public pages;
 *   2. the excluded routes (editor, styleguide) never load analytics.
 * The "loads on Vercel" path is covered by the `analyticsEnabled` unit tests.
 */

const ANALYTICS = 'script[src*="/_vercel/insights/"]';
const SPEED = 'script[src*="/_vercel/speed-insights/"]';

test("a public page loads with no analytics scripts and no analytics console errors off Vercel", async ({
  page,
}) => {
  const analyticsErrors: string[] = [];
  page.on("console", (msg) => {
    if (msg.type() === "error" && /_vercel|content security policy/i.test(msg.text())) {
      analyticsErrors.push(msg.text());
    }
  });

  await page.goto("/");
  await page.waitForLoadState("networkidle");

  await expect(page.locator(ANALYTICS)).toHaveCount(0);
  await expect(page.locator(SPEED)).toHaveCount(0);
  expect(analyticsErrors).toEqual([]);
});

test("the styleguide never loads analytics scripts", async ({ page }) => {
  await page.goto("/styleguide");
  await expect(page.locator(ANALYTICS)).toHaveCount(0);
  await expect(page.locator(SPEED)).toHaveCount(0);
});

test("the /keystatic content editor never loads analytics scripts", async ({
  page,
}) => {
  await page.goto("/keystatic");
  await expect(page.locator(ANALYTICS)).toHaveCount(0);
  await expect(page.locator(SPEED)).toHaveCount(0);
});
