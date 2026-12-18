import { test, expect } from "@playwright/test";

/**
 * The content editor is locked down (COMDIGIT-161.3). These tests run against
 * the production build, where Keystatic is in GitHub mode: a visitor who is not
 * signed in (and a repo collaborator) must not be able to see or use the editor.
 */

test("the /keystatic editor is not indexable", async ({ page }) => {
  const response = await page.goto("/keystatic");
  expect(response, "a response for /keystatic").not.toBeNull();
  // noindex is enforced by an HTTP header regardless of what the page renders.
  expect(response!.headers()["x-robots-tag"]).toContain("noindex");
});

test("a signed-out visitor cannot see the content collections", async ({
  page,
}) => {
  await page.goto("/keystatic");
  // The editor's collection navigation only appears once a GitHub-authenticated
  // collaborator is signed in. Signed out, these must not be reachable.
  await expect(
    page.getByRole("link", { name: "Insights (blog)" }),
  ).toHaveCount(0);
  await expect(
    page.getByRole("link", { name: /Our work/i }),
  ).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Testimonials" })).toHaveCount(0);
});

test("the editor API is not an open door", async ({ request }) => {
  // Without a GitHub session cookie no editor API call should return repo data.
  const res = await request.get("/api/keystatic/github/created", {
    maxRedirects: 0,
  });
  expect(res.status(), "no unauthenticated 200 from the editor API").not.toBe(
    200,
  );
});
