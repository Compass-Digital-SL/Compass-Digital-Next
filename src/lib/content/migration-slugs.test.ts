import { describe, it, expect } from "vitest";
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

/**
 * Every migrated content slug must keep the exact URL the live site uses, as
 * recorded in docs/seo/url-map.csv (new_url column). This guards the SEO
 * decision that these URLs are kept, not changed.
 */

const root = resolve(__dirname, "../../..");
const contentDir = resolve(root, "src/content");
const urlMapPath = resolve(root, "docs/seo/url-map.csv");

/** All new_url values present in the url-map. */
function urlMapTargets(): Set<string> {
  const csv = readFileSync(urlMapPath, "utf8");
  const rows = csv.split(/\r?\n/).slice(1).filter(Boolean);
  const targets = new Set<string>();
  for (const row of rows) {
    // new_url is the 7th CSV field; fields may be quoted. A simple split is
    // enough here because new_url values contain no commas.
    const fields = parseCsvRow(row);
    const newUrl = fields[6]?.trim();
    if (newUrl) targets.add(newUrl);
  }
  return targets;
}

function parseCsvRow(row: string): string[] {
  const out: string[] = [];
  let cur = "";
  let inQuotes = false;
  for (let i = 0; i < row.length; i++) {
    const ch = row[i];
    if (ch === '"') {
      if (inQuotes && row[i + 1] === '"') {
        cur += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === "," && !inQuotes) {
      out.push(cur);
      cur = "";
    } else {
      cur += ch;
    }
  }
  out.push(cur);
  return out;
}

/** Entry slugs in a collection folder: each entry is a `<slug>.mdoc` file. */
function slugsIn(subdir: string): string[] {
  const dir = resolve(contentDir, subdir);
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isFile() && d.name.endsWith(".mdoc"))
    .map((d) => d.name.replace(/\.mdoc$/, ""));
}

describe("migrated content slugs match the url-map", () => {
  const targets = urlMapTargets();

  it("the url-map has the hub URLs we rely on", () => {
    expect(targets.has("/insights/")).toBe(true);
    expect(targets.has("/work/")).toBe(true);
  });

  it("every migrated insight slug has a kept /insights/<slug>/ URL", () => {
    const slugs = slugsIn("insights");
    expect(slugs.length).toBeGreaterThan(0);
    for (const slug of slugs) {
      expect(targets.has(`/insights/${slug}/`)).toBe(true);
    }
  });

  it("every client-work (case study) slug keeps its /work/<slug>/ URL", () => {
    // Only real client work has an internal /work/<slug>/ case-study page. The
    // 154.7 demo/product sites link out to the live sample and intentionally have
    // no internal URL (dynamicParams=false), so they are not url-map entries.
    const clientSlugs = slugsIn("work").filter((slug) => {
      const fm = readFileSync(resolve(contentDir, "work", `${slug}.mdoc`), "utf8");
      return /\nisClientWork:\s*true/.test(fm);
    });
    expect(clientSlugs.length).toBeGreaterThan(0);
    for (const slug of clientSlugs) {
      expect(targets.has(`/work/${slug}/`)).toBe(true);
    }
  });

  it("migrated the three known insights and the CeylonPrivé case study", () => {
    expect(slugsIn("insights").sort()).toEqual([
      "choosing-a-pos-system-sri-lanka",
      "get-found-on-google-sri-lanka",
      "website-cost-sri-lanka",
    ]);
    expect(slugsIn("work")).toContain("ceylonprive-travels");
  });
});
