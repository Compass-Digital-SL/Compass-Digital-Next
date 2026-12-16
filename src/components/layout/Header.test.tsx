import { render, screen, within, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";

// usePathname drives the current-page marker; mock it per test.
const pathname = vi.fn(() => "/services/");
vi.mock("next/navigation", () => ({ usePathname: () => pathname() }));

import { Header } from "./Header";

describe("Header", () => {
  beforeEach(() => pathname.mockReturnValue("/services/"));

  it("renders the five primary nav links plus the Talk to us action", () => {
    render(<Header />);
    const primary = screen.getByRole("navigation", { name: "Primary" });
    for (const label of ["Services", "Industries", "Our work", "About", "Insights"]) {
      expect(within(primary).getByRole("link", { name: label })).toBeInTheDocument();
    }
    // The CTA appears in the desktop header (and again inside the panel markup).
    // Next may normalise the trailing slash, so match the path loosely.
    expect(screen.getAllByRole("link", { name: "Talk to us" })[0]).toHaveAttribute(
      "href",
      expect.stringMatching(/^\/get-a-quote\/?$/),
    );
  });

  it("marks the current section with aria-current", () => {
    render(<Header />);
    const primary = screen.getByRole("navigation", { name: "Primary" });
    expect(within(primary).getByRole("link", { name: "Services" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(within(primary).getByRole("link", { name: "About" })).not.toHaveAttribute(
      "aria-current",
    );
  });

  it("links the wordmark back to home", () => {
    render(<Header />);
    expect(screen.getByRole("link", { name: /home/i })).toHaveAttribute("href", "/");
  });

  it("toggles the mobile menu with a real button that reports aria-expanded", () => {
    render(<Header />);
    const toggle = screen.getByRole("button", { name: "Menu" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(toggle).toHaveAttribute("aria-controls", "mobile-menu");

    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");

    // A close control appears while open.
    fireEvent.click(screen.getByRole("button", { name: "Close menu" }));
    expect(toggle).toHaveAttribute("aria-expanded", "false");
  });
});
