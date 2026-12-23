import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import CorporatesAndSmes from "./page";

describe("Corporates & SMEs industry page", () => {
  it("renders exactly one H1 with the headline", () => {
    render(<CorporatesAndSmes />);
    const h1 = screen.getAllByRole("heading", { level: 1 });
    expect(h1).toHaveLength(1);
    expect(h1[0]).toHaveTextContent(
      "A professional website and software your business can rely on.",
    );
  });

  it("links the needs to the website, software and app services", () => {
    render(<CorporatesAndSmes />);
    const hrefs = screen
      .getAllByRole("link")
      .map((a) => a.getAttribute("href"));
    expect(hrefs).toContain("/services/website-design-and-development");
    expect(hrefs).toContain("/services/custom-software");
    expect(hrefs).toContain("/services/mobile-app-development");
  });

  it("closes with a free-quote primary action and a WhatsApp link", () => {
    render(<CorporatesAndSmes />);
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
