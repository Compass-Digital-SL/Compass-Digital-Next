import { describe, it, expect } from "vitest";
import { analyticsEnabled, shouldLoadAnalytics } from "./paths";

describe("shouldLoadAnalytics", () => {
  it("allows public marketing pages", () => {
    for (const path of ["/", "/services/", "/work", "/insights/some-post/"]) {
      expect(shouldLoadAnalytics(path)).toBe(true);
    }
  });

  it("blocks the content editor, a future admin, and the styleguide", () => {
    for (const path of ["/keystatic", "/admin", "/styleguide"]) {
      expect(shouldLoadAnalytics(path)).toBe(false);
      expect(shouldLoadAnalytics(`${path}/`)).toBe(false);
      expect(shouldLoadAnalytics(`${path}/anything/else`)).toBe(false);
    }
  });

  it("does not block a public path that merely starts with the same letters", () => {
    // "/administrators" is not "/admin" or "/admin/..."
    expect(shouldLoadAnalytics("/administrators")).toBe(true);
    expect(shouldLoadAnalytics("/styleguidelines")).toBe(true);
  });
});

describe("analyticsEnabled", () => {
  it("is on for a public page on any Vercel environment", () => {
    for (const env of ["production", "preview", "development"]) {
      expect(analyticsEnabled("/", env)).toBe(true);
      expect(analyticsEnabled("/services/", env)).toBe(true);
    }
  });

  it("is off off-Vercel (local/CI), where the env var is unset", () => {
    expect(analyticsEnabled("/", undefined)).toBe(false);
    expect(analyticsEnabled("/", "")).toBe(false);
  });

  it("is off on excluded routes even on Vercel", () => {
    for (const path of ["/keystatic", "/admin/x", "/styleguide"]) {
      expect(analyticsEnabled(path, "production")).toBe(false);
    }
  });
});
