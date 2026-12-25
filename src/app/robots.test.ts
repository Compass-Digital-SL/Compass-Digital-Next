import { describe, it, expect, afterEach } from "vitest";
import robots from "./robots";

const originalEnv = process.env.NEXT_PUBLIC_VERCEL_ENV;

afterEach(() => {
  if (originalEnv === undefined) delete process.env.NEXT_PUBLIC_VERCEL_ENV;
  else process.env.NEXT_PUBLIC_VERCEL_ENV = originalEnv;
});

describe("robots", () => {
  it("in production allows the site, blocks the editor, and links the sitemap", () => {
    delete process.env.NEXT_PUBLIC_VERCEL_ENV;
    const result = robots();
    const rules = result.rules as {
      userAgent: string;
      allow?: string;
      disallow?: string[];
    };
    expect(rules.allow).toBe("/");
    expect(rules.disallow).toEqual(
      expect.arrayContaining(["/keystatic", "/api/", "/admin", "/styleguide"]),
    );
    expect(result.sitemap).toBe("https://compassdigital.space/sitemap.xml");
    expect(result.host).toBe("https://compassdigital.space");
  });

  it("on a preview deployment disallows everything and has no sitemap", () => {
    process.env.NEXT_PUBLIC_VERCEL_ENV = "preview";
    const result = robots();
    const rules = result.rules as { userAgent: string; disallow?: string };
    expect(rules.disallow).toBe("/");
    expect(result.sitemap).toBeUndefined();
  });
});
