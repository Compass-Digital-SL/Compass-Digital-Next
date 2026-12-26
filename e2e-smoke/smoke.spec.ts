import { test, expect } from "@playwright/test";

// Fast, stable checks that prove a deployment is alive and safe. Run against a
// deployed url (preview or production) after Vercel reports it ready, and also
// locally: `SMOKE_BASE_URL=http://localhost:3000 pnpm test:e2e:smoke` against
// `pnpm start`. Keep this short — depth is covered by the full e2e suite, which
// runs on the built app before anything merges to main. (COMDIGIT-153.5)

test("home page loads with its heading and no console errors", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  const res = await page.goto("/");
  expect(res?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  expect(errors, `console errors: ${errors.join(" | ")}`).toEqual([]);
});

test("primary nav and the Talk to us action are present", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Primary" });
  await expect(nav.getByRole("link", { name: "Services" })).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Talk to us" }).first(),
  ).toHaveAttribute("href", /^\/get-a-quote\/?$/);
});

test("the enquiry page loads", async ({ page }) => {
  const res = await page.goto("/get-a-quote/");
  expect(res?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("key security headers are present on the deployment", async ({
  request,
}) => {
  const res = await request.get("/");
  expect(res.status()).toBe(200);
  const h = res.headers();
  expect(h["content-security-policy"] ?? "").toContain("default-src 'self'");
  expect(h["strict-transport-security"] ?? "").toContain("max-age=");
  expect(h["x-content-type-options"]).toBe("nosniff");
  expect(h["x-frame-options"]).toBe("DENY");
  expect(h["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  // Next's fingerprint header must stay off.
  expect(h["x-powered-by"]).toBeUndefined();
});
