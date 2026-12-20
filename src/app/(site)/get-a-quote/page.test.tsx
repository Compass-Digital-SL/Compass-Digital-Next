import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import GetAQuote from "./page";

describe("Get a quote page", () => {
  it("renders exactly one H1 with the kept headline", () => {
    render(<GetAQuote />);
    const headings = screen.getAllByRole("heading", { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent("Tell us where you want to go.");
  });

  it("has the wired quote form with its labelled fields and submit button (158.1)", () => {
    render(<GetAQuote />);
    expect(screen.getByLabelText(/your name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/business name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/phone or whatsapp/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email \(optional\)/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/what do you need/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/your message/i)).toBeInTheDocument();
    const submit = screen.getByRole("button", { name: /get my free quote/i });
    expect(submit).toHaveAttribute("type", "submit");
  });

  it("offers a quick-contact path by WhatsApp, phone and email", () => {
    render(<GetAQuote />);
    const whatsapp = screen.getByRole("link", { name: /whatsapp/i });
    expect(whatsapp).toHaveAttribute("href", expect.stringMatching(/^https:\/\/wa\.me\/94763651998\?text=/));
    expect(whatsapp).toHaveAttribute("target", "_blank");
    expect(whatsapp).toHaveAttribute("rel", expect.stringContaining("noopener"));
    expect(screen.getByRole("link", { name: /call \+94 76 365 1998/i })).toHaveAttribute(
      "href",
      "tel:+94763651998",
    );
    expect(
      screen.getByRole("link", { name: /info@compassdigital\.space/i }),
    ).toHaveAttribute("href", "mailto:info@compassdigital.space");
  });

  it("lists the three steps of what happens next", () => {
    render(<GetAQuote />);
    expect(screen.getByText(/you tell us what you need\./i)).toBeInTheDocument();
    expect(screen.getByText(/we talk it through\./i)).toBeInTheDocument();
    expect(screen.getByText(/you get a fixed quote\./i)).toBeInTheDocument();
  });
});
