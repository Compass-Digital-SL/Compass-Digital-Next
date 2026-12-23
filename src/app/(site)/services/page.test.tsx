import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Services from "./page";

describe("Services overview page", () => {
  it("renders exactly one H1 with the kept headline", () => {
    render(<Services />);
    const headings = screen.getAllByRole("heading", { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent(
      "Everything your business needs online, from one team.",
    );
  });

  // Source hrefs are canonical (trailing slash); Next serves them slash-less
  // until 157. Compare without the trailing slash so the test tracks routes.
  const noSlash = (href: string | null) => href?.replace(/\/$/, "");

  it("lists all six services with their service-page links", () => {
    render(<Services />);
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

  it("links the primary call to action to the quote page", () => {
    render(<Services />);
    const quoteLinks = screen
      .getAllByRole("link", { name: /get a free quote/i })
      .map((el) => noSlash(el.getAttribute("href")));
    expect(quoteLinks).toContain("/get-a-quote");
  });

  it("opens the WhatsApp link safely in a new tab", () => {
    render(<Services />);
    const [whatsapp] = screen.getAllByRole("link", { name: /whatsapp/i });
    expect(whatsapp).toHaveAttribute("href", expect.stringMatching(/^https:\/\/wa\.me\/94763651998\?text=/));
    expect(whatsapp).toHaveAttribute("target", "_blank");
    expect(whatsapp).toHaveAttribute("rel", expect.stringContaining("noopener"));
  });
});
