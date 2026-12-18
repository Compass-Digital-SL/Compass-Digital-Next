import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import {
  checkImage,
  heroSrcToDiskPath,
  assertHeroImageWithinLimits,
  MAX_IMAGE_BYTES,
} from "./image-limits";

describe("checkImage (pure limit check)", () => {
  it("accepts jpg/jpeg/png/webp at or under 500 KB", () => {
    for (const name of ["a.jpg", "a.jpeg", "a.PNG", "a.webp"]) {
      expect(checkImage(name, MAX_IMAGE_BYTES)).toEqual({ ok: true });
    }
  });

  it("rejects a disallowed format", () => {
    const result = checkImage("logo.gif", 1000);
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.reason).toContain("JPG, PNG or WebP");
  });

  it("rejects a file with no extension", () => {
    expect(checkImage("hero", 1000).ok).toBe(false);
  });

  it("rejects an image over 500 KB", () => {
    const result = checkImage("big.jpg", MAX_IMAGE_BYTES + 1);
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.reason).toContain("500 KB");
  });
});

describe("heroSrcToDiskPath", () => {
  it("maps a /content/ public src to a path under src/", () => {
    expect(heroSrcToDiskPath("/content/insights/_hero/x.jpg", "/root")).toBe(
      path.join("/root", "src", "/content/insights/_hero/x.jpg"),
    );
  });

  it("returns null for a src it cannot locate (e.g. external)", () => {
    expect(heroSrcToDiskPath("https://example.com/x.jpg")).toBeNull();
  });
});

describe("assertHeroImageWithinLimits (on disk)", () => {
  let root: string;

  beforeAll(() => {
    root = mkdtempSync(path.join(tmpdir(), "img-limits-"));
    const heroDir = path.join(root, "src", "content", "insights", "_hero");
    mkdirSync(heroDir, { recursive: true });
    writeFileSync(path.join(heroDir, "ok.jpg"), Buffer.alloc(1024)); // 1 KB
    writeFileSync(path.join(heroDir, "big.png"), Buffer.alloc(MAX_IMAGE_BYTES + 1));
    writeFileSync(path.join(heroDir, "bad.gif"), Buffer.alloc(1024));
  });

  afterAll(() => {
    rmSync(root, { recursive: true, force: true });
  });

  it("passes a small, correctly-formatted image", () => {
    expect(() =>
      assertHeroImageWithinLimits("/content/insights/_hero/ok.jpg", root),
    ).not.toThrow();
  });

  it("throws for an over-size image", () => {
    expect(() =>
      assertHeroImageWithinLimits("/content/insights/_hero/big.png", root),
    ).toThrow(/500 KB/);
  });

  it("throws for a wrong format", () => {
    expect(() =>
      assertHeroImageWithinLimits("/content/insights/_hero/bad.gif", root),
    ).toThrow(/JPG, PNG or WebP/);
  });

  it("throws when a referenced image is missing", () => {
    expect(() =>
      assertHeroImageWithinLimits("/content/insights/_hero/missing.jpg", root),
    ).toThrow(/not found on disk/);
  });

  it("skips a src it cannot locate", () => {
    expect(() =>
      assertHeroImageWithinLimits("https://example.com/x.jpg", root),
    ).not.toThrow();
  });
});
