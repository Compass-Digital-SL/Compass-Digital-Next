import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";

const pathname = vi.fn(() => "/");
vi.mock("next/navigation", () => ({ usePathname: () => pathname() }));
vi.mock("./VercelScripts", () => ({
  default: () => <div data-testid="vercel-scripts" />,
}));
vi.mock("@vercel/analytics", () => ({ track: vi.fn() }));

import { Analytics } from "./Analytics";

afterEach(() => {
  vi.unstubAllEnvs();
  pathname.mockReturnValue("/");
});

describe("Analytics", () => {
  it("loads nothing off Vercel", async () => {
    vi.stubEnv("NEXT_PUBLIC_VERCEL_ENV", "");
    const { container } = render(<Analytics />);
    await new Promise((r) => setTimeout(r, 20));
    expect(container).toBeEmptyDOMElement();
  });

  it("loads the Vercel scripts lazily on a public page on Vercel", async () => {
    vi.stubEnv("NEXT_PUBLIC_VERCEL_ENV", "production");
    render(<Analytics />);
    expect(screen.queryByTestId("vercel-scripts")).toBeNull();
    await waitFor(() =>
      expect(screen.getByTestId("vercel-scripts")).toBeInTheDocument(),
    );
  });

  it("never loads the Vercel scripts in the content editor", async () => {
    vi.stubEnv("NEXT_PUBLIC_VERCEL_ENV", "production");
    pathname.mockReturnValue("/keystatic");
    const { container } = render(<Analytics />);
    await new Promise((r) => setTimeout(r, 20));
    expect(container).toBeEmptyDOMElement();
  });
});
