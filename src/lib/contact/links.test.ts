import { describe, it, expect } from "vitest";
import { site } from "@/config/site";
import {
  FREE_CALL_HREF,
  emailHref,
  phoneHref,
  whatsappDigits,
  whatsappHref,
  whatsappMessage,
} from "./links";

// Values confirmed in docs/content/facts.md ## Contact details.
describe("contact links", () => {
  it("uses the confirmed WhatsApp number as digits only", () => {
    expect(whatsappDigits()).toBe("94763651998");
  });

  it("builds a wa.me link with a pre-filled message naming the page", () => {
    const href = whatsappHref("Retail shops");
    const url = new URL(href);
    expect(url.origin + url.pathname).toBe("https://wa.me/94763651998");
    expect(url.searchParams.get("text")).toBe(whatsappMessage("Retail shops"));
    expect(url.searchParams.get("text")).toContain('"Retail shops"');
  });

  it("encodes special characters in the page name", () => {
    const href = whatsappHref("Restaurants & cafés");
    expect(href).not.toContain("&");
    expect(new URL(href).searchParams.get("text")).toContain(
      "Restaurants & cafés",
    );
  });

  it("falls back to a general message without a page", () => {
    expect(whatsappMessage()).toBe(
      "Hi Compass Digital, I'd like to talk about my project.",
    );
    expect(whatsappMessage("   ")).toBe(whatsappMessage());
  });

  it("builds tel: and mailto: links from site.ts", () => {
    expect(phoneHref()).toBe("tel:+94763651998");
    expect(emailHref()).toBe(`mailto:${site.contact.email}`);
    expect(emailHref()).toBe("mailto:info@compassdigital.space");
  });

  it("books the free call through the quote form", () => {
    expect(FREE_CALL_HREF).toBe("/get-a-quote/");
  });
});
