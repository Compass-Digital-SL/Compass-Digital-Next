import { test, expect } from "@playwright/test";

// 158.2: every public page offers a way to talk to us. The header "Talk to us"
// button and the footer contact links are on every page; pages with a closing
// section also show the free-call and WhatsApp buttons.
const pages = [
  "/",
  "/services/",
  "/services/website-design-and-development/",
  "/services/seo/",
  "/services/pos-systems/",
  "/services/mobile-app-development/",
  "/services/ecommerce-websites/",
  "/services/custom-software/",
  "/industries/",
  "/industries/retail-shops/",
  "/industries/restaurants-and-cafes/",
  "/industries/travel-and-tourism/",
  "/industries/ecommerce-brands/",
  "/industries/corporates-and-smes/",
  "/work/",
  "/about/",
  "/process/",
  "/faq/",
  "/insights/",
  "/contact/",
  "/get-a-quote/",
];

const WA = /^https:\/\/wa\.me\/94763651998\?text=/;

for (const path of pages) {
  test(`contact actions on ${path}`, async ({ page }) => {
    await page.goto(path);

    const header = page.locator("header").first();
    await expect(
      header.getByRole("link", { name: "Talk to us" }).first(),
    ).toHaveAttribute("href", /^\/get-a-quote\/?$/);

    const touch = page.getByRole("navigation", { name: "Get in touch" });
    await expect(
      touch.getByRole("link", { name: "+94 76 365 1998" }),
    ).toHaveAttribute("href", "tel:+94763651998");
    await expect(touch.getByRole("link", { name: "WhatsApp" })).toHaveAttribute(
      "href",
      WA,
    );
    await expect(
      touch.getByRole("link", { name: "info@compassdigital.space" }),
    ).toHaveAttribute("href", "mailto:info@compassdigital.space");

    // Every WhatsApp link on the page is pre-filled and opens safely.
    const whatsapps = page.locator('a[href^="https://wa.me/"]');
    const count = await whatsapps.count();
    expect(count).toBeGreaterThan(0);
    for (let i = 0; i < count; i++) {
      await expect(whatsapps.nth(i)).toHaveAttribute("href", WA);
      await expect(whatsapps.nth(i)).toHaveAttribute("rel", /noopener/);
    }
  });
}

test("closing WhatsApp button names the page it came from", async ({
  page,
}) => {
  await page.goto("/industries/retail-shops/");
  const wa = page
    .getByRole("main")
    .getByRole("link", { name: "Talk to us on WhatsApp (opens in a new tab)" })
    .last();
  const href = await wa.getAttribute("href");
  expect(new URL(href!).searchParams.get("text")).toContain('"Retail shops"');
});
