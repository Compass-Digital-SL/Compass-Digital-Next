import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import PosSystems from "./page";

describe("POS systems service page", () => {
  it("renders exactly one H1 with the kept headline", () => {
    render(<PosSystems />);
    const headings = screen.getAllByRole("heading", { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent(
      "Bill in seconds, know your stock, and keep selling even when the internet drops.",
    );
  });

  // Source hrefs are canonical (trailing slash); Next serves them slash-less
  // until 157. Compare without the trailing slash so the test tracks routes.
  const noSlash = (href: string | null) => href?.replace(/\/$/, "");

  it("links the primary call to action to the quote page", () => {
    render(<PosSystems />);
    const quoteLinks = screen
      .getAllByRole("link", { name: /^talk to us$/i })
      .map((el) => noSlash(el.getAttribute("href")));
    expect(quoteLinks).toContain("/get-a-quote");
  });

  it("links to the retail and restaurant industry pages", () => {
    render(<PosSystems />);
    const hrefs = screen
      .getAllByRole("link")
      .map((el) => noSlash(el.getAttribute("href")));
    expect(hrefs).toContain("/industries/retail-shops");
    expect(hrefs).toContain("/industries/restaurants-and-cafes");
  });

  it("opens the WhatsApp link safely in a new tab", () => {
    render(<PosSystems />);
    const [whatsapp] = screen.getAllByRole("link", { name: /whatsapp/i });
    expect(whatsapp).toHaveAttribute("href", expect.stringMatching(/^https:\/\/wa\.me\/94763651998\?text=/));
    expect(whatsapp).toHaveAttribute("target", "_blank");
    expect(whatsapp).toHaveAttribute("rel", expect.stringContaining("noopener"));
  });
});
