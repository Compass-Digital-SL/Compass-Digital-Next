import { test, expect, type APIResponse } from "@playwright/test";

/** Headers that must appear on every response. */
function expectBaseSecurityHeaders(res: APIResponse) {
  const h = res.headers();

  const csp = h["content-security-policy"] ?? "";
  expect(csp).toContain("default-src 'self'");
  expect(csp).toContain("object-src 'none'");
  expect(csp).toContain("frame-ancestors 'none'");
  expect(csp).toContain("base-uri 'self'");
  expect(csp).toContain("form-action 'self'");
  // No nonce => pages stay static (see docs/security.md).
  expect(csp).not.toContain("nonce-");

  expect(h["strict-transport-security"]).toBe(
    "max-age=63072000; includeSubDomains; preload",
  );
  expect(h["x-content-type-options"]).toBe("nosniff");
  expect(h["x-frame-options"]).toBe("DENY");
  expect(h["referrer-policy"]).toBe("strict-origin-when-cross-origin");

  const pp = h["permissions-policy"] ?? "";
  expect(pp).toContain("camera=()");
  expect(pp).toContain("microphone=()");
  expect(pp).toContain("geolocation=()");

  // Next's fingerprint header must stay off.
  expect(h["x-powered-by"]).toBeUndefined();
}

test("home page sends all security headers", async ({ request }) => {
  const res = await request.get("/");
  expect(res.status()).toBe(200);
  expectBaseSecurityHeaders(res);
});

test("a 404 page sends all security headers", async ({ request }) => {
  const res = await request.get("/this-route-does-not-exist-404");
  expect(res.status()).toBe(404);
  expectBaseSecurityHeaders(res);
});

test("admin area is private: noindex and never cached", async ({ request }) => {
  const res = await request.get("/admin");
  // Route is built later (COMDIGIT-161); the privacy headers apply regardless.
  expectBaseSecurityHeaders(res);
  expect(res.headers()["x-robots-tag"]).toContain("noindex");
  expect(res.headers()["cache-control"]).toContain("no-store");
});
