import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Industries from "./page";

describe("Industries hub", () => {
  it("renders exactly one H1 with the headline", () => {
    render(<Industries />);
    const headings = screen.getAllByRole("heading", { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent(
      "Built for your line of work, not a one-size-fits-all template.",
    );
  });

  it("links to all five industry pages", () => {
    render(<Industries />);
    const hrefs = screen
      .getAllByRole("link")
      .map((a) => a.getAttribute("href"));
    for (const expected of [
      "/industries/retail-shops",
      "/industries/restaurants-and-cafes",
      "/industries/travel-and-tourism",
      "/industries/ecommerce-brands",
      "/industries/corporates-and-smes",
    ]) {
      expect(hrefs).toContain(expected);
    }
  });

  it("closes with a free-quote primary action and a WhatsApp link", () => {
    render(<Industries />);
    expect(
      screen.getByRole("link", { name: /get a free quote/i }),
    ).toHaveAttribute("href", "/get-a-quote");
    expect(
      screen.getByRole("link", { name: /whatsapp/i }),
    ).toHaveAttribute("href", expect.stringMatching(/^https:\/\/wa\.me\/94763651998\?text=/));
  });
});
