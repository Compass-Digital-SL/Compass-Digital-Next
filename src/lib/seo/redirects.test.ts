import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import oldUrls from "../../../docs/seo/redirects.json";
import { pageSlugs, siteRedirects, siteRewrites } from "./redirects";

const bare = (url: string) => url.replace(/\/$/u, "");

describe("docs/seo/redirects.json", () => {
  it("uses site paths that start and end with a slash", () => {
    for (const { source, destination } of oldUrls) {
      expect(source).toMatch(/^\/.+\/$/u);
      expect(destination).toMatch(/^\/(?:.+\/)?$/u);
    }
  });

  it("has no duplicate sources and no chains", () => {
    const sources = oldUrls.map((r) => bare(r.source));
    expect(new Set(sources).size).toBe(sources.length);
    for (const { destination } of oldUrls) {
      expect(sources).not.toContain(bare(destination));
    }
  });
});

describe("siteRedirects", () => {
  it("sends 301 for every rule", () => {
    for (const rule of siteRedirects()) {
      expect(rule).toMatchObject({ statusCode: 301 });
    }
  });

  it("runs the exact rows first and the trailing-slash rule last", () => {
    const rules = siteRedirects();
    expect(rules.slice(0, oldUrls.length).map((r) => r.source)).toEqual(
      oldUrls.map((r) => bare(r.source)),
    );
    expect(rules.at(-1)?.destination).toBe("/:path/");
  });
});

describe("pageSlugs", () => {
  let root: string | undefined;
  afterEach(() => {
    if (root) rmSync(root, { recursive: true });
    root = undefined;
  });

  it("keeps every insight, but only client work", () => {
    root = mkdtempSync(path.join(tmpdir(), "slugs-"));
    for (const dir of ["insights", "work"]) mkdirSync(path.join(root, dir));
    writeFileSync(path.join(root, "insights/a-post.mdoc"), "draft: true\n");
    writeFileSync(path.join(root, "work/client.mdoc"), "isClientWork: true\n");
    writeFileSync(path.join(root, "work/demo.mdoc"), "isClientWork: false\n");

    expect(pageSlugs("insights", root)).toEqual(["a-post"]);
    expect(pageSlugs("work", root)).toEqual(["client"]);
  });
});

describe("siteRewrites", () => {
  afterEach(() => vi.unstubAllEnvs());

  it("answers 410 for the WordPress login URLs", () => {
    const gone = siteRewrites().filter((r) => r.destination === "/gone/");
    expect(gone.map((r) => r.source)).toEqual(
      expect.arrayContaining(["/wp-admin/:path*", "/wp-login.php"]),
    );
  });

  it("only hides unknown slugs in production, so the dev editor can add entries", () => {
    const unknown = () =>
      siteRewrites().filter((r) => r.destination === "/page-not-found/");
    vi.stubEnv("NODE_ENV", "development");
    expect(unknown()).toHaveLength(0);
    vi.stubEnv("NODE_ENV", "production");
    expect(unknown()).toHaveLength(2);
  });
});
