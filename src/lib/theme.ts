/**
 * Theme + accent switcher contract (DESIGN.md ## Theme, ## Colours).
 *
 * The visitor's choice lives in two places that must agree:
 *   - `data-theme` / `data-accent` attributes on <html> (what CSS reads);
 *   - `localStorage` (what survives a reload).
 * An inline script in the document head applies the stored choice before the
 * first paint (no flash); the <ThemeControls> client component reflects and
 * updates it afterwards. Both import the constants and the script below so the
 * two paths can never drift.
 */

export const THEME_STORAGE_KEY = "cd-theme";
export const ACCENT_STORAGE_KEY = "cd-accent";

/** Theme options. "system" removes the attribute and follows the OS. */
export const THEMES = ["system", "light", "dark"] as const;
export type Theme = (typeof THEMES)[number];
export const DEFAULT_THEME: Theme = "system";

/** Accent options. "red" is the default and carries no attribute. */
export const ACCENTS = ["red", "blue", "green", "orange"] as const;
export type Accent = (typeof ACCENTS)[number];
export const DEFAULT_ACCENT: Accent = "red";

/** Preset label + swatch (DESIGN.md ## Colours — Accent presets). */
export const ACCENT_META: Record<Accent, { label: string; value: string }> = {
  red: { label: "Compass Red", value: "#ff0000" },
  blue: { label: "Ocean Blue", value: "#0a84ff" },
  green: { label: "Forest Green", value: "#30d158" },
  orange: { label: "Sunset Orange", value: "#ff9f0a" },
};

export const THEME_LABEL: Record<Theme, string> = {
  system: "System",
  light: "Light",
  dark: "Dark",
};

/**
 * The pre-paint script, as a string for `dangerouslySetInnerHTML`. Minimal and
 * self-contained (no imports) because it runs before the bundle loads. It reads
 * the stored choice and writes the attributes; a bad/absent value falls back to
 * the defaults (no attribute). Wrapped in try/catch so a blocked localStorage
 * (private mode) never throws and blanks the page.
 */
export const THEME_INIT_SCRIPT = `(function(){try{var d=document.documentElement;var t=localStorage.getItem(${JSON.stringify(
  THEME_STORAGE_KEY,
)});if(t==="light"||t==="dark"){d.setAttribute("data-theme",t);}var a=localStorage.getItem(${JSON.stringify(
  ACCENT_STORAGE_KEY,
)});if(a==="blue"||a==="green"||a==="orange"){d.setAttribute("data-accent",a);}}catch(e){}})();`;
