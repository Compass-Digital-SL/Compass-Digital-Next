import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import About from "./page";

describe("About page", () => {
  it("renders exactly one H1 with the kept headline", () => {
    render(<About />);
    const headings = screen.getAllByRole("heading", { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent(
      "A digital partner you can actually reach.",
    );
  });

  it("lists the four beliefs", () => {
    render(<About />);
    expect(screen.getByText("Plain talk.")).toBeInTheDocument();
    expect(screen.getByText("Fair pricing.")).toBeInTheDocument();
    expect(screen.getByText("It's yours.")).toBeInTheDocument();
    expect(screen.getByText("We pick up the phone.")).toBeInTheDocument();
  });

  it("does not publish any team member names yet", () => {
    render(<About />);
    expect(screen.queryByText(/the team/i)).not.toBeInTheDocument();
  });

  it("links to the process page from how we work", () => {
    render(<About />);
    expect(
      screen.getByRole("link", { name: /see how we work/i }),
    ).toHaveAttribute("href", "/process");
  });

  it("closes with a free-quote primary action and a WhatsApp link", () => {
    render(<About />);
    expect(
      screen.getByRole("link", { name: /get a free quote/i }),
    ).toHaveAttribute("href", "/get-a-quote");
    const whatsapp = screen.getByRole("link", { name: /whatsapp/i });
    expect(whatsapp).toHaveAttribute("href", expect.stringMatching(/^https:\/\/wa\.me\/94763651998\?text=/));
    expect(whatsapp).toHaveAttribute("target", "_blank");
    expect(whatsapp).toHaveAttribute(
      "rel",
      expect.stringContaining("noopener"),
    );
  });
});
