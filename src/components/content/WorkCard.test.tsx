import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { WorkCard } from "./WorkCard";
import type { Work } from "@/lib/content";

// next/image needs the Next runtime; render a plain <img> for the unit test.
vi.mock("next/image", () => ({
  default: ({ src, alt }: { src: string; alt: string }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} />
  ),
}));

const base: Work = {
  title: "Compass Dental",
  slug: "compass-dental",
  summary: "A demo dental clinic site.",
  publishedAt: "2026-12-17",
  draft: false,
  heroImage: { src: "/work/compass-dental.webp", alt: "Compass Dental home page" },
  client: null,
  isClientWork: false,
  industry: "Health and clinics",
  services: ["Website design & development"],
  url: "https://compass-dental.vercel.app",
  result: null,
};

function renderInList(item: Work) {
  render(
    <ul>
      <WorkCard item={item} />
    </ul>,
  );
}

describe("WorkCard", () => {
  it("labels a demo site and opens the live sample in a new tab", () => {
    renderInList(base);

    expect(screen.getByText("Demo site")).toBeInTheDocument();
    const link = screen.getByRole("link", {
      name: "Open the Compass Dental demo site (opens in a new tab)",
    });
    expect(link).toHaveAttribute("href", "https://compass-dental.vercel.app");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("labels client work and links to its case study", () => {
    renderInList({
      ...base,
      title: "CeylonPrivé Travels",
      slug: "ceylonprive-travels",
      client: "CeylonPrivé Travels (Pvt) Ltd",
      isClientWork: true,
      industry: "Travel & tourism",
      url: "https://ceylonprive-travels.vercel.app/",
    });

    expect(screen.getByText("Client project")).toBeInTheDocument();
    const link = screen.getByRole("link", { name: "CeylonPrivé Travels" });
    // next/link normalises the trailing slash (added back at runtime by the
    // app's trailingSlash config); assert the internal case-study path.
    expect(link.getAttribute("href")).toMatch(/^\/work\/ceylonprive-travels\/?$/);
    expect(link).not.toHaveAttribute("target");
  });

  it("renders the screenshot with its alt text", () => {
    renderInList(base);
    expect(
      screen.getByRole("img", { name: "Compass Dental home page" }),
    ).toHaveAttribute("src", "/work/compass-dental.webp");
  });

  it("shows the trade", () => {
    renderInList(base);
    expect(screen.getByText("Health and clinics")).toBeInTheDocument();
  });

  it("shows a demo name without a link when it has no live URL", () => {
    renderInList({ ...base, url: null });
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
    expect(screen.getByText("Compass Dental")).toBeInTheDocument();
  });
});
