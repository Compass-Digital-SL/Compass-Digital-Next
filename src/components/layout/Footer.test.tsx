import { render, screen, within } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Footer } from "./Footer";
import { site } from "@/config/site";

describe("Footer", () => {
  it("shows the confirmed contact details from facts.md", () => {
    render(<Footer />);
    const contact = screen.getByRole("navigation", { name: "Get in touch" });
    expect(within(contact).getByRole("link", { name: site.contact.phoneDisplay })).toHaveAttribute(
      "href",
      site.contact.phoneHref,
    );
    expect(within(contact).getByRole("link", { name: site.contact.email })).toHaveAttribute(
      "href",
      `mailto:${site.contact.email}`,
    );
    const whatsapp = within(contact).getByRole("link", { name: "WhatsApp" });
    expect(whatsapp).toHaveAttribute("href", expect.stringMatching(/^https:\/\/wa\.me\/94763651998\?text=/));
    expect(whatsapp).toHaveAttribute("rel", expect.stringContaining("noopener"));
  });

  it("lists the six services and the legal links", () => {
    render(<Footer />);
    const services = screen.getByRole("navigation", { name: "Services" });
    expect(within(services).getAllByRole("link")).toHaveLength(6);

    const legal = screen.getByRole("list", { name: "Legal" });
    for (const label of ["Privacy", "Terms", "Cookie policy"]) {
      expect(within(legal).getByRole("link", { name: label })).toBeInTheDocument();
    }
  });

  it("shows the current year in the copyright line", () => {
    render(<Footer />);
    expect(
      screen.getByText(new RegExp(`${new Date().getFullYear()}.*Compass Digital`)),
    ).toBeInTheDocument();
  });
});
