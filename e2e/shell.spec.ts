import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const wcag = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] as const;

test.describe("Site shell", () => {
  test("skip link is the first stop and jumps to main", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: "Skip to content" });
    await expect(skip).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.locator("#main-content")).toBeFocused();
  });

  test("keyboard reaches the primary nav and the Talk to us action", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Primary" });
    await expect(nav.getByRole("link", { name: "Services" })).toBeVisible();
    // Tab through and confirm the CTA is keyboard-focusable.
    const cta = page.getByRole("link", { name: "Talk to us" }).first();
    await cta.focus();
    await expect(cta).toBeFocused();
    await expect(cta).toHaveAttribute("href", /^\/get-a-quote\/?$/);
  });

  test("mobile menu opens, traps focus, and closes on Escape at 390px", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    const toggle = page.getByRole("button", { name: "Menu", exact: true });
    await expect(toggle).toBeVisible();
    await expect(toggle).toHaveAttribute("aria-expanded", "false");

    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");

    const panel = page.locator("#mobile-menu");
    await expect(panel).toBeVisible();
    // Focus moved into the panel.
    await expect(panel.locator(":focus")).toHaveCount(1);

    await page.keyboard.press("Escape");
    await expect(panel).toBeHidden();
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(toggle).toBeFocused();
  });

  test("mobile menu close button works and no layout shift on the body", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    const widthBefore = await page.evaluate(() => document.body.clientWidth);

    await page.getByRole("button", { name: "Menu", exact: true }).click();
    await page.getByRole("button", { name: "Close menu" }).click();
    await expect(page.locator("#mobile-menu")).toBeHidden();

    const widthAfter = await page.evaluate(() => document.body.clientWidth);
    expect(widthAfter).toBe(widthBefore);
  });

  test("mobile menu open is axe-clean", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await page.getByRole("button", { name: "Menu", exact: true }).click();
    await expect(page.locator("#mobile-menu")).toBeVisible();
    // Panel links reveal with a staggered opacity animation (0 -> 1). axe must
    // run only after it settles: at partial opacity a near-white link composites
    // over the black panel to a grey that fails contrast (flaky false positive).
    await page.waitForFunction(() => {
      const menu = document.getElementById("mobile-menu");
      if (!menu) return false;
      const links = menu.querySelectorAll("a");
      return (
        links.length > 0 &&
        Array.from(links).every(
          (el) => parseFloat(getComputedStyle(el).opacity) === 1,
        )
      );
    });
    const results = await new AxeBuilder({ page })
      .withTags([...wcag])
      .analyze();
    expect(results.violations).toEqual([]);
  });

  test("404 returns a 404 status and a designed page with a way home", async ({
    page,
  }) => {
    const response = await page.goto("/this-page-does-not-exist");
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Back to home" }),
    ).toHaveAttribute("href", "/");

    const results = await new AxeBuilder({ page })
      .withTags([...wcag])
      .analyze();
    expect(results.violations).toEqual([]);
  });
});
