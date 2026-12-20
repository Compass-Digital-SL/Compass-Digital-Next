import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import TravelAndTourism from "./page";

describe("Travel & tourism industry page", () => {
  it("renders exactly one H1 with the headline", () => {
    render(<TravelAndTourism />);
    const h1 = screen.getAllByRole("heading", { level: 1 });
    expect(h1).toHaveLength(1);
    expect(h1[0]).toHaveTextContent(
      "Win direct bookings from travellers before an agency takes the cut.",
    );
  });

  it("links the needs to the website and SEO services", () => {
    render(<TravelAndTourism />);
    const hrefs = screen
      .getAllByRole("link")
      .map((a) => a.getAttribute("href"));
    expect(hrefs).toContain("/services/website-design-and-development");
    expect(hrefs).toContain("/services/seo");
  });

  it("names CeylonPrivé but does not yet link to a case study that is not built", () => {
    render(<TravelAndTourism />);
    expect(screen.getByText(/CeylonPriv/)).toBeInTheDocument();
    const hrefs = screen
      .getAllByRole("link")
      .map((a) => a.getAttribute("href"));
    expect(hrefs).not.toContain("/work/ceylonprive-travels");
  });

  it("closes with a free-quote primary action and a WhatsApp link", () => {
    render(<TravelAndTourism />);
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
