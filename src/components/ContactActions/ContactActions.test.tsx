import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { ContactActions } from "./ContactActions";

describe("ContactActions", () => {
  it("shows the free call and WhatsApp buttons by default", () => {
    render(<ContactActions page="SEO" />);
    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(2);

    const quote = screen.getByRole("link", { name: "Talk to us" });
    expect(quote.getAttribute("href")).toMatch(/^\/get-a-quote\/?$/);
    expect(quote).toHaveAttribute("data-track", "free_call_click");
    expect(quote).toHaveAttribute("data-track-page", "SEO");

    const whatsapp = screen.getByRole("link", {
      name: "Message us on WhatsApp (opens in a new tab)",
    });
    expect(whatsapp).toHaveAttribute("target", "_blank");
    expect(whatsapp).toHaveAttribute("rel", "noopener noreferrer");
    expect(whatsapp).toHaveAttribute("data-track", "whatsapp_click");
    expect(
      new URL(whatsapp.getAttribute("href")!).searchParams.get("text"),
    ).toContain('"SEO"');
  });

  it("keeps a page's own button labels", () => {
    render(
      <ContactActions
        page="SEO"
        freeCallLabel="Book the call"
        whatsappLabel="Chat on WhatsApp"
      />,
    );
    expect(
      screen.getByRole("link", { name: "Book the call" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", {
        name: "Chat on WhatsApp (opens in a new tab)",
      }),
    ).toBeInTheDocument();
  });

  it("renders call and email buttons with accessible names", () => {
    render(<ContactActions page="Contact" actions={["call", "email"]} />);
    const call = screen.getByRole("link", {
      name: "Call us on +94 76 365 1998",
    });
    expect(call).toHaveAttribute("href", "tel:+94763651998");
    expect(call).toHaveAttribute("data-track", "call_click");
    const email = screen.getByRole("link", {
      name: "Email us at info@compassdigital.space",
    });
    expect(email).toHaveAttribute("href", "mailto:info@compassdigital.space");
    expect(email).toHaveAttribute("data-track", "email_click");
  });

  it("shows only the actions asked for, in order", () => {
    render(<ContactActions page="Home" actions={["whatsapp", "freeCall"]} />);
    const links = screen.getAllByRole("link");
    expect(links[0]).toHaveAttribute("data-track", "whatsapp_click");
    expect(links[1]).toHaveAttribute("data-track", "free_call_click");
  });

  it("keeps the WhatsApp message natural on the home page", () => {
    render(<ContactActions page="Home" actions={["whatsapp"]} />);
    const text = new URL(
      screen.getByRole("link").getAttribute("href")!,
    ).searchParams.get("text");
    expect(text).toBe("Hi Compass Digital, I'd like to talk about my project.");
  });
});
