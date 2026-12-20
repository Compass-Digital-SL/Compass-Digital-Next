import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Contact from "./page";

describe("Contact page", () => {
  it("renders exactly one H1 with the headline", () => {
    render(<Contact />);
    const headings = screen.getAllByRole("heading", { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent(/talk about your project\./i);
  });

  it("shows the confirmed contact details", () => {
    render(<Contact />);
    expect(
      screen.getByRole("link", { name: /call \+94 76 365 1998/i }),
    ).toHaveAttribute("href", "tel:+94763651998");
    expect(
      screen.getByRole("link", { name: /email info@compassdigital\.space/i }),
    ).toHaveAttribute("href", "mailto:info@compassdigital.space");
  });

  it("renders the wired contact form with its labelled fields (158.1)", () => {
    render(<Contact />);
    expect(screen.getByLabelText(/your name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/business name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/phone or whatsapp/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email \(optional\)/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/what do you need/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/your message/i)).toBeInTheDocument();
    expect(screen.getByRole("checkbox", { name: /agree/i })).toBeInTheDocument();
    // Wired now: a real submit button that posts to the lead hand-off action.
    expect(
      screen.getByRole("button", { name: /send message/i }),
    ).toHaveAttribute("type", "submit");
  });

  it("closes with a free-quote primary action and a WhatsApp link", () => {
    render(<Contact />);
    expect(
      screen.getByRole("link", { name: /get a free quote/i }),
    ).toHaveAttribute("href", "/get-a-quote");
    const whatsapp = screen.getByRole("link", {
      name: /message us on whatsapp/i,
    });
    expect(whatsapp).toHaveAttribute("href", expect.stringMatching(/^https:\/\/wa\.me\/94763651998\?text=/));
    expect(whatsapp).toHaveAttribute("target", "_blank");
    expect(whatsapp).toHaveAttribute(
      "rel",
      expect.stringContaining("noopener"),
    );
  });
});
