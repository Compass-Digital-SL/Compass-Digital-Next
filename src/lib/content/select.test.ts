import { describe, it, expect } from "vitest";
import {
  filterDrafts,
  sortByPublishedDesc,
  selectVisible,
  includeDraftsForEnv,
} from "./select";

const entries = [
  { slug: "older", draft: false, publishedAt: "2026-01-01" },
  { slug: "newest", draft: false, publishedAt: "2026-03-01" },
  { slug: "a-draft", draft: true, publishedAt: "2026-02-15" },
  { slug: "middle", draft: false, publishedAt: "2026-02-01" },
];

describe("includeDraftsForEnv", () => {
  it("excludes drafts in production", () => {
    expect(includeDraftsForEnv("production")).toBe(false);
  });

  it("includes drafts in development and test", () => {
    expect(includeDraftsForEnv("development")).toBe(true);
    expect(includeDraftsForEnv("test")).toBe(true);
    expect(includeDraftsForEnv(undefined)).toBe(true);
  });
});

describe("filterDrafts", () => {
  it("drops drafts when they are not included", () => {
    const result = filterDrafts(entries, false);
    expect(result.map((e) => e.slug)).not.toContain("a-draft");
    expect(result).toHaveLength(3);
  });

  it("keeps drafts when included", () => {
    expect(filterDrafts(entries, true)).toHaveLength(4);
  });
});

describe("sortByPublishedDesc", () => {
  it("orders newest first", () => {
    const result = sortByPublishedDesc(entries);
    expect(result.map((e) => e.slug)).toEqual([
      "newest",
      "a-draft",
      "middle",
      "older",
    ]);
  });

  it("breaks date ties by slug and does not mutate the input", () => {
    const tied = [
      { slug: "b", draft: false, publishedAt: "2026-01-01" },
      { slug: "a", draft: false, publishedAt: "2026-01-01" },
    ];
    const snapshot = [...tied];
    expect(sortByPublishedDesc(tied).map((e) => e.slug)).toEqual(["a", "b"]);
    expect(tied).toEqual(snapshot);
  });
});

describe("selectVisible", () => {
  it("excludes drafts then sorts newest first (production view)", () => {
    expect(selectVisible(entries, false).map((e) => e.slug)).toEqual([
      "newest",
      "middle",
      "older",
    ]);
  });

  it("includes drafts in a preview view, still sorted", () => {
    expect(selectVisible(entries, true).map((e) => e.slug)).toEqual([
      "newest",
      "a-draft",
      "middle",
      "older",
    ]);
  });
});
