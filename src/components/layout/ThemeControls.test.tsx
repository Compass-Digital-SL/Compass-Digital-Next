// @vitest-environment jsdom
import { afterEach, beforeEach, describe, it, expect } from "vitest";
import { render, screen, within, fireEvent } from "@testing-library/react";
import { ThemeControls, ThemeMenu } from "./ThemeControls";

beforeEach(() => {
  localStorage.clear();
  document.documentElement.removeAttribute("data-theme");
  document.documentElement.removeAttribute("data-accent");
});
afterEach(() => localStorage.clear());

describe("ThemeControls", () => {
  it("defaults to System + Compass Red pressed", () => {
    render(<ThemeControls />);
    expect(screen.getByRole("button", { name: "System theme" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(
      screen.getByRole("button", { name: "Compass Red accent" }),
    ).toHaveAttribute("aria-pressed", "true");
  });

  it("sets and persists the dark theme, then clears it for System", () => {
    render(<ThemeControls />);

    fireEvent.click(screen.getByRole("button", { name: "Dark theme" }));
    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
    expect(localStorage.getItem("cd-theme")).toBe("dark");
    expect(screen.getByRole("button", { name: "Dark theme" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );

    fireEvent.click(screen.getByRole("button", { name: "System theme" }));
    expect(document.documentElement.hasAttribute("data-theme")).toBe(false);
    expect(localStorage.getItem("cd-theme")).toBeNull();
  });

  it("sets a preset accent and clears it back to red", () => {
    render(<ThemeControls />);

    fireEvent.click(screen.getByRole("button", { name: "Ocean Blue accent" }));
    expect(document.documentElement.getAttribute("data-accent")).toBe("blue");
    expect(localStorage.getItem("cd-accent")).toBe("blue");

    fireEvent.click(screen.getByRole("button", { name: "Compass Red accent" }));
    expect(document.documentElement.hasAttribute("data-accent")).toBe(false);
    expect(localStorage.getItem("cd-accent")).toBeNull();
  });

  it("keeps two instances in sync", () => {
    render(
      <>
        <div data-testid="a">
          <ThemeControls />
        </div>
        <div data-testid="b">
          <ThemeControls />
        </div>
      </>,
    );
    const a = within(screen.getByTestId("a"));
    const b = within(screen.getByTestId("b"));
    fireEvent.click(a.getByRole("button", { name: "Light theme" }));
    expect(b.getByRole("button", { name: "Light theme" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });
});

describe("ThemeMenu", () => {
  it("opens the popover and closes on Escape", () => {
    render(<ThemeMenu />);
    const trigger = screen.getByRole("button", { name: "Appearance" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("button", { name: "Dark theme" })).toBeInTheDocument();

    fireEvent.keyDown(document, { key: "Escape" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });
});
