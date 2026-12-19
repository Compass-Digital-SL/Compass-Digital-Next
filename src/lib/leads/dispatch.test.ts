import { describe, it, expect, vi } from "vitest";
import { buildDestinations, dispatchLead } from "./dispatch";
import type { Lead, LeadDestination, LeadSendResult } from "./types";

const lead: Lead = {
  name: "Nimal",
  business: "Perera Stores",
  phone: "0763651998",
  service: "SEO",
  message: "Help us rank.",
  pageUrl: "/contact/",
  submittedAt: new Date().toISOString(),
};

function fake(name: string, result: LeadSendResult): LeadDestination & {
  send: ReturnType<typeof vi.fn>;
} {
  return { name, send: vi.fn(async () => result) };
}

describe("dispatchLead", () => {
  it("hands the lead to every destination", async () => {
    const a = fake("a", { ok: true });
    const b = fake("b", { ok: true });
    await dispatchLead(lead, [a, b]);
    expect(a.send).toHaveBeenCalledWith(lead);
    expect(b.send).toHaveBeenCalledWith(lead);
  });

  it("is ok when at least one destination succeeds", async () => {
    const res = await dispatchLead(lead, [
      fake("a", { ok: false, error: "x" }),
      fake("b", { ok: true }),
    ]);
    expect(res.ok).toBe(true);
  });

  it("is not ok when every destination fails", async () => {
    const res = await dispatchLead(lead, [
      fake("a", { ok: false, error: "x" }),
      fake("b", { ok: false, error: "y" }),
    ]);
    expect(res.ok).toBe(false);
    expect(res.results.map((r) => r.destination)).toEqual(["a", "b"]);
  });

  it("falls back to a log destination when none is configured", async () => {
    const res = await dispatchLead(lead, []);
    expect(res.ok).toBe(true);
    expect(res.results).toEqual([{ destination: "log", result: { ok: true } }]);
  });
});

describe("buildDestinations", () => {
  it("builds nothing from an empty config", () => {
    expect(buildDestinations({})).toHaveLength(0);
  });

  it("builds email and sheet destinations when both are configured", () => {
    const dests = buildDestinations({
      email: { apiKey: "k", from: "a@b.c", to: "team@b.c" },
      sheet: { url: "https://example.test/exec" },
    });
    expect(dests.map((d) => d.name).sort()).toEqual(["email", "sheet"]);
  });
});
