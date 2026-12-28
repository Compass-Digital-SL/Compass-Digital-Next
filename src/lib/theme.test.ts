// @vitest-environment jsdom
import { afterEach, beforeEach, describe, it, expect } from "vitest";
import {
  ACCENTS,
  DEFAULT_ACCENT,
  DEFAULT_THEME,
  THEME_INIT_SCRIPT,
  THEMES,
} from "./theme";

/** Run the pre-paint script against the current jsdom document + storage. */
function runInitScript() {
  // eslint-disable-next-line @typescript-eslint/no-implied-eval
  new Function(THEME_INIT_SCRIPT)();
}

describe("theme contract", () => {
  it("has the expected options and defaults", () => {
    expect(THEMES).toEqual(["system", "light", "dark"]);
    expect(DEFAULT_THEME).toBe("system");
    expect(ACCENTS).toEqual(["red", "blue", "green", "orange"]);
    expect(DEFAULT_ACCENT).toBe("red");
  });
});

describe("pre-paint init script", () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute("data-theme");
    document.documentElement.removeAttribute("data-accent");
  });
  afterEach(() => localStorage.clear());

  it("applies a stored dark theme and accent before paint", () => {
    localStorage.setItem("cd-theme", "dark");
    localStorage.setItem("cd-accent", "blue");
    runInitScript();
    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
    expect(document.documentElement.getAttribute("data-accent")).toBe("blue");
  });

  it("leaves attributes off for system + red (the defaults)", () => {
    localStorage.setItem("cd-theme", "system");
    localStorage.setItem("cd-accent", "red");
    runInitScript();
    expect(document.documentElement.hasAttribute("data-theme")).toBe(false);
    expect(document.documentElement.hasAttribute("data-accent")).toBe(false);
  });

  it("ignores unknown stored values", () => {
    localStorage.setItem("cd-theme", "neon");
    localStorage.setItem("cd-accent", "chartreuse");
    runInitScript();
    expect(document.documentElement.hasAttribute("data-theme")).toBe(false);
    expect(document.documentElement.hasAttribute("data-accent")).toBe(false);
  });
});
