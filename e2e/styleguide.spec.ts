import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { mkdir, stat } from "node:fs/promises";
import { resolve } from "node:path";

const SHOTS = resolve(process.cwd(), "test-results", "styleguide");

test("styleguide renders with no console errors and no axe violations", async ({
  page,
}) => {
  const consoleErrors: string[] = [];
  page.on("console", (msg) => {
    // The shell links to pages not built until 154.4+; Next prefetches them,
    // producing benign resource 404s. Ignore those; keep real errors.
    if (
      msg.type() === "error" &&
      !msg.text().includes("Failed to load resource")
    ) {
      consoleErrors.push(msg.text());
    }
  });
  page.on("pageerror", (err) => consoleErrors.push(err.message));

  await page.goto("/styleguide");

  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Compass Digital — style guide",
  );

  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();

  expect(results.violations).toEqual([]);
  expect(consoleErrors).toEqual([]);
});

// Capture-to-file screenshot (not a visual-diff baseline, which is OS-specific
// and would mismatch between local Windows and the ubuntu CI runner).
test("styleguide captures phone and desktop screenshots", async ({ page }) => {
  await mkdir(SHOTS, { recursive: true });
  await page.goto("/styleguide");

  await page.setViewportSize({ width: 390, height: 844 });
  const phone = resolve(SHOTS, "styleguide-390.png");
  await page.screenshot({ path: phone, fullPage: true });

  await page.setViewportSize({ width: 1440, height: 900 });
  const desktop = resolve(SHOTS, "styleguide-1440.png");
  await page.screenshot({ path: desktop, fullPage: true });

  expect((await stat(phone)).size).toBeGreaterThan(0);
  expect((await stat(desktop)).size).toBeGreaterThan(0);
});
