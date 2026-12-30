import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import Home from "./page";

describe("Home page", () => {
  it("renders exactly one H1 with the kept headline", () => {
    render(<Home />);
    const headings = screen.getAllByRole("heading", { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent("Find your way forward.");
  });

  // Source hrefs are canonical (trailing slash); Next serves them slash-less
  // (no trailingSlash in next.config — made canonical in 157). Compare without
  // the trailing slash so the test tracks real routes, not that formatting.
  const noSlash = (href: string | null) => href?.replace(/\/$/, "");

  it("links the primary call to action to the quote page", () => {
    render(<Home />);
    const quoteLinks = screen
      .getAllByRole("link", { name: /^talk to us$/i })
      .map((el) => noSlash(el.getAttribute("href")));
    expect(quoteLinks).toContain("/get-a-quote");
  });

  it("lists all six services with their service-page links", () => {
    render(<Home />);
    const expected = [
      "/services/website-design-and-development",
      "/services/seo",
      "/services/pos-systems",
      "/services/mobile-app-development",
      "/services/ecommerce-websites",
      "/services/custom-software",
    ];
    const hrefs = screen
      .getAllByRole("link")
      .map((el) => noSlash(el.getAttribute("href")));
    for (const href of expected) {
      expect(hrefs).toContain(href);
    }
  });

  it("shows the hero-foot 'short version' trio (154.5)", () => {
    render(<Home />);
    const strip = screen.getByRole("list", { name: /the short version/i });
    const items = screen.getAllByRole("listitem").filter((li) => strip.contains(li));
    expect(items).toHaveLength(3);
    expect(strip).toHaveTextContent(/plain words/i);
    expect(strip).toHaveTextContent(/one team/i);
    expect(strip).toHaveTextContent(/a real person/i);
  });

  it("opens the WhatsApp link safely in a new tab", () => {
    render(<Home />);
    const [whatsapp] = screen.getAllByRole("link", {
      name: /whatsapp/i,
    });
    expect(whatsapp).toHaveAttribute("href", expect.stringMatching(/^https:\/\/wa\.me\/94763651998\?text=/));
    expect(whatsapp).toHaveAttribute("target", "_blank");
    expect(whatsapp).toHaveAttribute("rel", expect.stringContaining("noopener"));
  });

  it("shows five sites, each on a desktop and a phone screen", () => {
    const { container } = render(<Home />);
    const shots = [...container.querySelectorAll("img[src^='/images/work/']")];
    expect(shots).toHaveLength(10);
    for (const img of shots) {
      const src = img.getAttribute("src")!;
      expect(existsSync(path.join(process.cwd(), "public", src)), src).toBe(true);
      expect(img.getAttribute("alt")).toBeTruthy();
    }
  });

  it("links each preview to the live site recorded in the work content", () => {
    const { container } = render(<Home />);
    const cards = [...container.querySelectorAll("li:has(> div > img)")];
    expect(cards).toHaveLength(5);
    for (const card of cards) {
      const slug = path.basename(
        card.querySelector("img")!.getAttribute("src")!,
        ".webp",
      );
      const entry = readFileSync(
        path.join(process.cwd(), "src/content/work", `${slug}.mdoc`),
        "utf8",
      );
      expect(entry).toContain(card.querySelector("a")!.getAttribute("href")!);
      expect(entry).toMatch(/isClientWork: false/);
    }
  });

  it("says the previews are our own showcase and claims no client", () => {
    const { container } = render(<Home />);
    expect(container).toHaveTextContent(
      "We designed and built these sites to show what’s possible",
    );
    expect(container).not.toHaveTextContent(/real client|demo site/i);
  });

  it("shows the phone number as a tap-to-call link", () => {
    render(<Home />);
    for (const link of screen.getAllByRole("link", { name: "+94 76 365 1998" })) {
      expect(link).toHaveAttribute("href", "tel:+94763651998");
    }
  });
});
