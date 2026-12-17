import { test, expect } from "@playwright/test";

/**
 * The signature immersive moment (154.5): the home hero compass.
 * It must add no layout shift and throw no errors, with motion and with
 * prefers-reduced-motion. Only transform (rotate) is animated and the slot
 * reserves the compass's square, so cumulative layout shift stays ~0.
 */

async function measure(page: import("@playwright/test").Page) {
  const errors: string[] = [];
  page.on("console", (msg) => {
    if (msg.type() === "error" && !msg.text().includes("Failed to load resource")) {
      errors.push(msg.text());
    }
  });
  page.on("pageerror", (err) => errors.push(err.message));

  // Start recording layout shifts before the page loads.
  await page.addInitScript(() => {
    (window as unknown as { __cls: number }).__cls = 0;
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries() as unknown as Array<{
        value: number;
        hadRecentInput: boolean;
      }>) {
        if (!entry.hadRecentInput) {
          (window as unknown as { __cls: number }).__cls += entry.value;
        }
      }
    }).observe({ type: "layout-shift", buffered: true });
  });

  await page.goto("/");
  // Let the compass mount, settle, and react to a little pointer movement.
  await page.mouse.move(200, 200);
  await page.mouse.move(600, 400);
  await page.waitForTimeout(1200);
  // A scroll turns the bezel; that must not shift layout either.
  await page.mouse.wheel(0, 600);
  await page.waitForTimeout(600);

  const cls = await page.evaluate(
    () => (window as unknown as { __cls: number }).__cls,
  );
  return { cls, errors };
}

test("compass: no layout shift and no errors (with motion)", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  const { cls, errors } = await measure(page);

  // The compass svg is present with its accessible label (not the logos).
  await expect(
    page.getByRole("img", { name: /its red needle points north/i }),
  ).toBeVisible();

  // The behaviour loads on interaction (static /hero-compass.js) and turns the
  // needle away from north towards the pointer — proving it wired up.
  const needle = page.locator("[data-compass-needle]");
  await expect
    .poll(async () => {
      const t = await needle.evaluate((el) => el.style.transform);
      const m = t.match(/rotate\(([-\d.]+)deg\)/);
      return m ? Math.abs(parseFloat(m[1] ?? "0")) : 0;
    })
    .toBeGreaterThan(1);

  expect(cls).toBeLessThan(0.1);
  expect(errors).toEqual([]);
});

test("compass: no layout shift and no errors (reduced motion)", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const { cls, errors } = await measure(page);

  expect(cls).toBeLessThan(0.1);
  expect(errors).toEqual([]);
});
