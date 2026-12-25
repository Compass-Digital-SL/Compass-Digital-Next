import { describe, it, expect } from "vitest";
import { breadcrumbTrail } from "./breadcrumbs";

describe("breadcrumbTrail", () => {
  it("returns no crumbs for the home page", () => {
    expect(breadcrumbTrail("/")).toEqual([]);
    expect(breadcrumbTrail("")).toEqual([]);
  });

  it("builds a trail that always starts at Home with absolute URLs", () => {
    const trail = breadcrumbTrail("/services/seo/");
    expect(trail).toEqual([
      { name: "Home", url: "https://compassdigital.space/" },
      { name: "Services", url: "https://compassdigital.space/services/" },
      { name: "SEO", url: "https://compassdigital.space/services/seo/" },
    ]);
  });

  it("maps known industry segments to readable labels", () => {
    const trail = breadcrumbTrail("/industries/restaurants-and-cafes/");
    expect(trail.map((c) => c.name)).toEqual([
      "Home",
      "Industries",
      "Restaurants & Cafés",
    ]);
  });

  it("accepts a path with no trailing slash", () => {
    const trail = breadcrumbTrail("/about");
    expect(trail.at(-1)).toEqual({
      name: "About",
      url: "https://compassdigital.space/about/",
    });
  });

  it("uses leafLabel for the last crumb and humanises unknown slugs otherwise", () => {
    const withLabel = breadcrumbTrail(
      "/work/ceylonprive-travels/",
      "CeylonPrivé Travels",
    );
    expect(withLabel.at(-1)?.name).toBe("CeylonPrivé Travels");
    expect(withLabel.at(-1)?.url).toBe(
      "https://compassdigital.space/work/ceylonprive-travels/",
    );

    const withoutLabel = breadcrumbTrail("/insights/some-new-post/");
    expect(withoutLabel.at(-1)?.name).toBe("Some New Post");
  });
});
