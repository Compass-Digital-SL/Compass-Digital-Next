import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Faq from "./page";

describe("FAQ page", () => {
  it("renders exactly one H1 with the headline", () => {
    render(<Faq />);
    const headings = screen.getAllByRole("heading", { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent(
      "The questions owners actually ask.",
    );
  });

  it("shows the key questions", () => {
    render(<Faq />);
    expect(screen.getByText("How much will it cost?")).toBeInTheDocument();
    expect(
      screen.getByText("Do I own the website when it's done?"),
    ).toBeInTheDocument();
    expect(screen.getByText("How do I start?")).toBeInTheDocument();
  });

  it("links the SEO and POS answers to their service pages", () => {
    render(<Faq />);
    expect(
      screen.getByRole("link", { name: /seo service/i }),
    ).toHaveAttribute("href", "/services/seo");
    expect(
      screen.getByRole("link", { name: /pos system/i }),
    ).toHaveAttribute("href", "/services/pos-systems");
  });

  it("closes with a free-quote primary action and a WhatsApp link", () => {
    render(<Faq />);
    expect(
      screen.getByRole("link", { name: /get a free quote/i }),
    ).toHaveAttribute("href", "/get-a-quote");
    expect(
      screen.getByRole("link", { name: /whatsapp/i }),
    ).toHaveAttribute("href", expect.stringMatching(/^https:\/\/wa\.me\/94763651998\?text=/));
  });
});
