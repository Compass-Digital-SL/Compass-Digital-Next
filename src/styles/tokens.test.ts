import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, it, expect } from "vitest";

const ROOT = resolve(__dirname, "../..");
const designMd = readFileSync(resolve(ROOT, "DESIGN.md"), "utf8");
const tokensCss = readFileSync(resolve(ROOT, "src/styles/tokens.css"), "utf8");

/**
 * Tokens *referenced* in DESIGN.md (the design contract). Only backtick-wrapped
 * custom properties count — `--accent`, `--ease: …` — so BEM class modifiers
 * like `.btn--ghost` / `.badge--sample` are not mistaken for tokens.
 */
function tokensNamedInDesign(): string[] {
  const re = /`(--[a-zA-Z][\w-]*)(?:`|:)/g;
  const out = new Set<string>();
  let m: RegExpExecArray | null;
  while ((m = re.exec(designMd))) {
    if (m[1]) out.add(m[1]);
  }
  return [...out];
}

/** Tokens *defined* (declared, i.e. `--x:`) in tokens.css. */
function tokensDefinedInCss(): Set<string> {
  const defined = new Set<string>();
  const declRe = /(--[a-zA-Z][\w-]*)\s*:/g;
  let m: RegExpExecArray | null;
  while ((m = declRe.exec(tokensCss))) {
    if (m[1]) defined.add(m[1]);
  }
  return defined;
}

describe("design tokens", () => {
  it("defines every token DESIGN.md names", () => {
    const defined = tokensDefinedInCss();
    const named = tokensNamedInDesign();
    expect(named.length).toBeGreaterThan(20); // guard against an empty parse
    const missing = named.filter((t) => !defined.has(t));
    expect(missing, `tokens.css is missing: ${missing.join(", ")}`).toEqual([]);
  });

  it("pins a few critical values so drift from DESIGN.md is caught", () => {
    const pairs: [string, RegExp][] = [
      ["--accent", /--accent:\s*#ff0000/i],
      ["--nav-h", /--nav-h:\s*68px/i],
      ["--pill", /--pill:\s*999px/i],
      ["--r-sm", /--r-sm:\s*14px/i],
      ["--arc-auto", /--arc-auto:\s*7000ms/i],
      ["--ease", /--ease:\s*cubic-bezier\(0?\.16,\s*1,\s*0?\.3,\s*1\)/i],
      ["--fs-body", /--fs-body:\s*1\.0625rem/i],
    ];
    for (const [name, re] of pairs) {
      expect(tokensCss, `${name} does not match DESIGN.md`).toMatch(re);
    }
  });
});
