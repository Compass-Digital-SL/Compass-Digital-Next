import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import RetailShops from "./page";

describe("Retail shops industry page", () => {
  it("renders exactly one H1 with the headline", () => {
    render(<RetailShops />);
    const h1 = screen.getAllByRole("heading", { level: 1 });
    expect(h1).toHaveLength(1);
    expect(h1[0]).toHaveTextContent(
      "Sell faster at the counter, and get found before customers leave home.",
    );
  });

  it("links the needs to the relevant service pages", () => {
    render(<RetailShops />);
    const hrefs = screen
      .getAllByRole("link")
      .map((a) => a.getAttribute("href"));
    expect(hrefs).toContain("/services/pos-systems");
    expect(hrefs).toContain("/services/website-design-and-development");
    expect(hrefs).toContain("/services/ecommerce-websites");
  });

  it("closes with a free-quote primary action and a WhatsApp link", () => {
    render(<RetailShops />);
    const quotes = screen.getAllByRole("link", { name: /get a free quote/i });
    expect(quotes.length).toBeGreaterThan(0);
    for (const q of quotes) {
      expect(q).toHaveAttribute("href", "/get-a-quote");
    }
    const whatsapp = screen.getByRole("link", { name: /whatsapp/i });
    expect(whatsapp).toHaveAttribute("href", expect.stringMatching(/^https:\/\/wa\.me\/94763651998\?text=/));
    expect(whatsapp).toHaveAttribute("target", "_blank");
    expect(whatsapp).toHaveAttribute(
      "rel",
      expect.stringContaining("noopener"),
    );
  });
});
