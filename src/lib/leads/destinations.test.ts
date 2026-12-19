import { describe, it, expect, vi, afterEach } from "vitest";
import { createEmailDestination } from "./destinations/email";
import { createSheetDestination } from "./destinations/sheet";
import type { Lead } from "./types";

const lead: Lead = {
  name: "Nimal",
  business: "Perera Stores",
  phone: "0763651998",
  email: "nimal@example.com",
  service: "SEO",
  message: "Help us rank.",
  pageUrl: "/contact/",
  submittedAt: "2026-12-19T00:00:00.000Z",
};

afterEach(() => vi.restoreAllMocks());

describe("email destination", () => {
  const email = createEmailDestination({
    apiKey: "key",
    from: "leads@compassdigital.space",
    to: "team@compassdigital.space",
  });

  it("posts to Resend and succeeds on a 2xx", async () => {
    const fetchMock = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(new Response(null, { status: 200 }));
    const res = await email.send(lead);
    expect(res).toEqual({ ok: true });
    const [url, init] = fetchMock.mock.calls[0]!;
    expect(url).toBe("https://api.resend.com/emails");
    const body = JSON.parse((init as RequestInit).body as string);
    expect(body.reply_to).toBe("nimal@example.com");
    expect(body.to).toEqual(["team@compassdigital.space"]);
  });

  it("fails (without throwing) on a non-2xx", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(null, { status: 422 }),
    );
    expect(await email.send(lead)).toEqual({ ok: false, error: "email_http_422" });
  });

  it("fails (without throwing) on a network error", async () => {
    vi.spyOn(globalThis, "fetch").mockRejectedValue(new Error("boom"));
    expect(await email.send(lead)).toEqual({
      ok: false,
      error: "email_network_error",
    });
  });
});

describe("sheet destination", () => {
  const sheet = createSheetDestination({
    url: "https://script.google.test/exec",
    secret: "s3cr3t",
  });

  it("posts the lead and the secret to the Apps Script url", async () => {
    const fetchMock = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(new Response(null, { status: 200 }));
    const res = await sheet.send(lead);
    expect(res).toEqual({ ok: true });
    const [url, init] = fetchMock.mock.calls[0]!;
    expect(url).toBe("https://script.google.test/exec");
    const body = JSON.parse((init as RequestInit).body as string);
    expect(body.secret).toBe("s3cr3t");
    expect(body.lead.business).toBe("Perera Stores");
  });

  it("fails (without throwing) on a non-2xx", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(null, { status: 500 }),
    );
    expect(await sheet.send(lead)).toEqual({ ok: false, error: "sheet_http_500" });
  });
});
