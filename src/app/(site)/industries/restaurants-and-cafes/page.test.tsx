import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import RestaurantsAndCafes from "./page";

describe("Restaurants & cafés industry page", () => {
  it("renders exactly one H1 with the headline", () => {
    render(<RestaurantsAndCafes />);
    const h1 = screen.getAllByRole("heading", { level: 1 });
    expect(h1).toHaveLength(1);
    expect(h1[0]).toHaveTextContent(
      "Turn tables faster, take orders online, and fill more seats.",
    );
  });

  it("links the needs to the relevant service pages", () => {
    render(<RestaurantsAndCafes />);
    const hrefs = screen
      .getAllByRole("link")
      .map((a) => a.getAttribute("href"));
    expect(hrefs).toContain("/services/pos-systems");
    expect(hrefs).toContain("/services/website-design-and-development");
    expect(hrefs).toContain("/services/ecommerce-websites");
  });

  it("closes with a free-quote primary action and a WhatsApp link", () => {
    render(<RestaurantsAndCafes />);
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
