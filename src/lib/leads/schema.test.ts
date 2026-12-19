import { describe, it, expect } from "vitest";
import {
  parseLead,
  fieldErrorsOf,
  toLead,
  leadFingerprint,
  keptValues,
} from "./schema";

function form(fields: Record<string, string>): FormData {
  const fd = new FormData();
  for (const [k, v] of Object.entries(fields)) fd.set(k, v);
  return fd;
}

const valid = {
  name: "Nimal Perera",
  business: "Perera Stores",
  phone: "0763651998",
  email: "nimal@example.com",
  service: "seo",
  message: "We need help ranking on Google.",
  consent: "on",
};

describe("parseLead", () => {
  it("accepts a complete, valid submission", () => {
    const res = parseLead(form(valid));
    expect(res.success).toBe(true);
  });

  it("requires name, business, phone, service, message and consent", () => {
    const res = parseLead(form({}));
    expect(res.success).toBe(false);
    if (res.success) return;
    const errors = fieldErrorsOf(res.error);
    for (const field of ["name", "business", "phone", "service", "message", "consent"]) {
      expect(errors[field]).toBeTruthy();
    }
  });

  it("treats email as optional and turns an empty email into undefined", () => {
    const res = parseLead(form({ ...valid, email: "" }));
    expect(res.success).toBe(true);
    if (res.success) expect(res.data.email).toBeUndefined();
  });

  it("rejects a malformed email", () => {
    const res = parseLead(form({ ...valid, email: "not-an-email" }));
    expect(res.success).toBe(false);
    if (!res.success) expect(fieldErrorsOf(res.error).email).toBeTruthy();
  });

  it("rejects angle brackets (no HTML) in text fields", () => {
    const res = parseLead(form({ ...valid, message: "hi <script>alert(1)</script>" }));
    expect(res.success).toBe(false);
    if (!res.success) expect(fieldErrorsOf(res.error).message).toBeTruthy();
  });

  it("rejects an unknown service", () => {
    const res = parseLead(form({ ...valid, service: "spaceships" }));
    expect(res.success).toBe(false);
    if (!res.success) expect(fieldErrorsOf(res.error).service).toBeTruthy();
  });

  it("rejects a submission without the consent box ticked", () => {
    const withoutConsent: Record<string, string> = { ...valid };
    delete withoutConsent.consent;
    const res = parseLead(form(withoutConsent));
    expect(res.success).toBe(false);
    if (!res.success) expect(fieldErrorsOf(res.error).consent).toBeTruthy();
  });

  it("trims whitespace around values", () => {
    const res = parseLead(form({ ...valid, name: "  Nimal  " }));
    expect(res.success).toBe(true);
    if (res.success) expect(res.data.name).toBe("Nimal");
  });
});

describe("toLead", () => {
  it("maps the service value to its human label and stamps submittedAt", () => {
    const res = parseLead(form(valid));
    expect(res.success).toBe(true);
    if (!res.success) return;
    const lead = toLead(res.data);
    expect(lead.service).toBe("SEO");
    expect(lead.name).toBe("Nimal Perera");
    expect(() => new Date(lead.submittedAt).toISOString()).not.toThrow();
  });
});

describe("leadFingerprint", () => {
  it("is stable for the same name, phone and message regardless of case", () => {
    const base = { ...valid };
    const a = parseLead(form(base));
    const b = parseLead(form({ ...base, name: "NIMAL PERERA" }));
    expect(a.success && b.success).toBe(true);
    if (!a.success || !b.success) return;
    expect(leadFingerprint(toLead(a.data))).toBe(leadFingerprint(toLead(b.data)));
  });
});

describe("keptValues", () => {
  it("echoes back the user-entered fields but not consent or honeypot", () => {
    const fd = form({ ...valid, company_website: "spam", startedAt: "123" });
    const kept = keptValues(fd);
    expect(kept.name).toBe("Nimal Perera");
    expect(kept.service).toBe("seo");
    expect(kept.consent).toBeUndefined();
    expect(kept.company_website).toBeUndefined();
  });
});
