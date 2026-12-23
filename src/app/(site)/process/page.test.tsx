import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Process from "./page";

describe("Process page", () => {
  it("renders exactly one H1 with the headline", () => {
    render(<Process />);
    const headings = screen.getAllByRole("heading", { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent(
      "A clear path from first chat to launch, and after.",
    );
  });

  it("lists the five steps in order", () => {
    render(<Process />);
    expect(screen.getByText("Listen.")).toBeInTheDocument();
    expect(screen.getByText("Plan and quote.")).toBeInTheDocument();
    expect(screen.getByText("Build.")).toBeInTheDocument();
    expect(screen.getByText("Launch.")).toBeInTheDocument();
    expect(screen.getByText("Support.")).toBeInTheDocument();
  });

  it("closes with a free-quote primary action and a WhatsApp link", () => {
    render(<Process />);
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
