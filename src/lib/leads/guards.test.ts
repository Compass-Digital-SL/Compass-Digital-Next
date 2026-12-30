import { describe, it, expect, beforeEach } from "vitest";
import {
  rateLimit,
  isDuplicate,
  rememberLead,
  __resetGuards,
  GUARD_LIMITS,
} from "./guards";

beforeEach(() => __resetGuards());

describe("rateLimit", () => {
  it("allows up to the limit then blocks within the window", () => {
    const t = 1_000_000;
    for (let i = 0; i < GUARD_LIMITS.RATE_MAX; i++) {
      expect(rateLimit("1.1.1.1", t + i)).toBe(true);
    }
    expect(rateLimit("1.1.1.1", t + GUARD_LIMITS.RATE_MAX)).toBe(false);
  });

  it("keeps separate counts per key", () => {
    const t = 2_000_000;
    for (let i = 0; i < GUARD_LIMITS.RATE_MAX; i++) rateLimit("a", t);
    expect(rateLimit("a", t)).toBe(false);
    expect(rateLimit("b", t)).toBe(true);
  });

  it("forgets hits once the window has passed", () => {
    const t = 3_000_000;
    for (let i = 0; i < GUARD_LIMITS.RATE_MAX; i++) rateLimit("c", t);
    expect(rateLimit("c", t)).toBe(false);
    expect(rateLimit("c", t + GUARD_LIMITS.RATE_WINDOW_MS + 1)).toBe(true);
  });
});

describe("isDuplicate / rememberLead", () => {
  it("is a pure check: repeated checks alone never report a duplicate", () => {
    const t = 5_000_000;
    expect(isDuplicate("fp", t)).toBe(false);
    // Without rememberLead, checking again is still not a duplicate.
    expect(isDuplicate("fp", t + 1_000)).toBe(false);
  });

  it("reports a duplicate only after the lead is remembered, within the window", () => {
    const t = 5_500_000;
    expect(isDuplicate("fp", t)).toBe(false);
    rememberLead("fp", t);
    expect(isDuplicate("fp", t + 1_000)).toBe(true);
  });

  it("is false again once the dedupe window has passed", () => {
    const t = 6_000_000;
    rememberLead("fp2", t);
    expect(isDuplicate("fp2", t + 1_000)).toBe(true);
    expect(isDuplicate("fp2", t + GUARD_LIMITS.DEDUPE_WINDOW_MS + 1)).toBe(false);
  });

  it("does not drop a retry after a failed send (B1): no rememberLead means not a duplicate", () => {
    const t = 7_000_000;
    // First submit: checked, not a duplicate; send fails, so it is NOT remembered.
    expect(isDuplicate("fpB1", t)).toBe(false);
    // The visitor retries within the minute; it must still go through.
    expect(isDuplicate("fpB1", t + 2_000)).toBe(false);
    // Once a send finally succeeds and is remembered, a further repeat is a duplicate.
    rememberLead("fpB1", t + 2_000);
    expect(isDuplicate("fpB1", t + 3_000)).toBe(true);
  });
});
