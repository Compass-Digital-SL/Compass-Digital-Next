import { describe, it, expect, beforeEach } from "vitest";
import { rateLimit, isDuplicate, __resetGuards, GUARD_LIMITS } from "./guards";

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

describe("isDuplicate", () => {
  it("is false the first time and true for a repeat within the window", () => {
    const t = 5_000_000;
    expect(isDuplicate("fp", t)).toBe(false);
    expect(isDuplicate("fp", t + 1_000)).toBe(true);
  });

  it("is false again once the dedupe window has passed", () => {
    const t = 6_000_000;
    expect(isDuplicate("fp2", t)).toBe(false);
    expect(isDuplicate("fp2", t + GUARD_LIMITS.DEDUPE_WINDOW_MS + 1)).toBe(false);
  });
});
