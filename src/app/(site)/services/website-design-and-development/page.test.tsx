import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import WebsiteDesignAndDevelopment from "./page";

describe("Website design & development service page", () => {
  it("renders exactly one H1 with the kept headline", () => {
    render(<WebsiteDesignAndDevelopment />);
    const headings = screen.getAllByRole("heading", { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent(
      "A website you’re proud to share, fast, modern and easy to run.",
    );
  });

  // Source hrefs are canonical (trailing slash); Next serves them slash-less
  // until 157. Compare without the trailing slash so the test tracks routes.
  const noSlash = (href: string | null) => href?.replace(/\/$/, "");

  it("links the primary call to action to the quote page", () => {
    render(<WebsiteDesignAndDevelopment />);
    const quoteLinks = screen
      .getAllByRole("link", { name: /get a free quote/i })
      .map((el) => noSlash(el.getAttribute("href")));
    expect(quoteLinks).toContain("/get-a-quote");
  });

  it("links to the SEO, process and work pages", () => {
    render(<WebsiteDesignAndDevelopment />);
    const hrefs = screen
      .getAllByRole("link")
      .map((el) => noSlash(el.getAttribute("href")));
    expect(hrefs).toContain("/services/seo");
    expect(hrefs).toContain("/process");
    expect(hrefs).toContain("/work");
  });

  it("opens the WhatsApp link safely in a new tab", () => {
    render(<WebsiteDesignAndDevelopment />);
    const [whatsapp] = screen.getAllByRole("link", { name: /whatsapp/i });
    expect(whatsapp).toHaveAttribute("href", expect.stringMatching(/^https:\/\/wa\.me\/94763651998\?text=/));
    expect(whatsapp).toHaveAttribute("target", "_blank");
    expect(whatsapp).toHaveAttribute("rel", expect.stringContaining("noopener"));
  });
});
