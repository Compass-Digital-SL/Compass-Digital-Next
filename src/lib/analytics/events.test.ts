import { describe, it, expect, vi, beforeEach } from "vitest";

const track = vi.fn();
vi.mock("@vercel/analytics", () => ({ track: (...args: unknown[]) => track(...args) }));

import {
  CONTACT_EVENTS,
  isContactEvent,
  trackAttrs,
  trackEvent,
} from "./events";

beforeEach(() => {
  track.mockClear();
});

describe("isContactEvent", () => {
  it("accepts every known contact event", () => {
    for (const name of CONTACT_EVENTS) {
      expect(isContactEvent(name)).toBe(true);
    }
  });

  it("rejects unknown strings", () => {
    for (const value of ["", "click", "contact_form", "whatsapp"]) {
      expect(isContactEvent(value)).toBe(false);
    }
  });
});

describe("trackEvent", () => {
  it("forwards the event name and props to Vercel analytics", async () => {
    trackEvent("whatsapp_click", { page: "SEO" });
    await vi.waitFor(() =>
      expect(track).toHaveBeenCalledWith("whatsapp_click", { page: "SEO" }),
    );
  });

  it("works with no props", async () => {
    trackEvent("call_click");
    await vi.waitFor(() => expect(track).toHaveBeenCalledWith("call_click", {}));
  });

  it("does not throw when Vercel analytics fails", async () => {
    track.mockImplementationOnce(() => {
      throw new Error("boom");
    });
    expect(() => trackEvent("email_click")).not.toThrow();
    await vi.waitFor(() =>
      expect(track).toHaveBeenCalledWith("email_click", {}),
    );
  });
});

describe("trackAttrs", () => {
  it("builds data attributes with a page", () => {
    expect(trackAttrs("free_call_click", "Home")).toEqual({
      "data-track": "free_call_click",
      "data-track-page": "Home",
    });
  });

  it("omits the page attribute when no page is given", () => {
    expect(trackAttrs("email_click")).toEqual({ "data-track": "email_click" });
  });
});
