"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
} from "react";
import {
  ACCENT_META,
  ACCENT_STORAGE_KEY,
  ACCENTS,
  DEFAULT_ACCENT,
  DEFAULT_THEME,
  THEME_LABEL,
  THEME_STORAGE_KEY,
  THEMES,
  type Accent,
  type Theme,
} from "@/lib/theme";
import { cx } from "@/components/ui/cx";
import s from "./shell.module.css";

/** A page-wide signal so every mounted instance re-reads after any change. */
const SYNC_EVENT = "cd:theme-change";

/**
 * Subscribe to theme/accent changes — our own in-page event and cross-tab
 * `storage` events. Used by useSyncExternalStore so the control reflects the
 * live <html> attributes (set by the pre-paint script before hydration) without
 * calling setState inside an effect.
 */
function subscribe(onChange: () => void): () => void {
  window.addEventListener(SYNC_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(SYNC_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

/** Theme icons — simple, currentColor strokes (DESIGN.md: no emoji icons). */
function ThemeIcon({ theme }: { theme: Theme }) {
  if (theme === "light") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="2" />
        <path
          d="M12 2v2M12 20v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M2 12h2M20 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (theme === "dark") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  // system: a small monitor
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect
        x="3"
        y="4"
        width="18"
        height="12"
        rx="2"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path d="M9 20h6M12 16v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function readTheme(): Theme {
  if (typeof document === "undefined") return DEFAULT_THEME;
  const t = document.documentElement.getAttribute("data-theme");
  return t === "light" || t === "dark" ? t : "system";
}

function readAccent(): Accent {
  if (typeof document === "undefined") return DEFAULT_ACCENT;
  const a = document.documentElement.getAttribute("data-accent");
  return a === "blue" || a === "green" || a === "orange" ? a : "red";
}

/**
 * Theme (System / Light / Dark) and accent switcher (DESIGN.md ## Theme,
 * ## Colours). Writes the <html> attributes and localStorage, mirroring the
 * pre-paint script in src/lib/theme.ts. Rendered on the header (which follows
 * the theme), so it is styled with the header's themed stage tokens. Multiple
 * instances (desktop header + mobile panel) stay in sync via a window event.
 */
export function ThemeControls({ className }: { className?: string }) {
  // Read the live <html> attributes (the pre-paint script may already have set
  // them). getServerSnapshot returns the defaults, so SSR and the first client
  // render agree; useSyncExternalStore then reconciles to the real value and
  // re-renders on our SYNC_EVENT / cross-tab storage events — no setState in an
  // effect, no hydration mismatch.
  const theme = useSyncExternalStore(subscribe, readTheme, () => DEFAULT_THEME);
  const accent = useSyncExternalStore(
    subscribe,
    readAccent,
    () => DEFAULT_ACCENT,
  );

  const setTheme = useCallback((next: Theme) => {
    const d = document.documentElement;
    if (next === "system") d.removeAttribute("data-theme");
    else d.setAttribute("data-theme", next);
    try {
      if (next === "system") localStorage.removeItem(THEME_STORAGE_KEY);
      else localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      /* storage blocked (private mode) — attribute still applies this session */
    }
    window.dispatchEvent(new Event(SYNC_EVENT));
  }, []);

  const setAccent = useCallback((next: Accent) => {
    const d = document.documentElement;
    if (next === "red") d.removeAttribute("data-accent");
    else d.setAttribute("data-accent", next);
    try {
      if (next === "red") localStorage.removeItem(ACCENT_STORAGE_KEY);
      else localStorage.setItem(ACCENT_STORAGE_KEY, next);
    } catch {
      /* storage blocked — ignore */
    }
    window.dispatchEvent(new Event(SYNC_EVENT));
  }, []);

  return (
    <div className={cx(s.themeControls, className)}>
      <div className={s.segmented} role="group" aria-label="Colour theme">
        {THEMES.map((t) => (
          <button
            key={t}
            type="button"
            className={cx(s.segment, theme === t && s.segmentOn)}
            aria-pressed={theme === t}
            aria-label={`${THEME_LABEL[t]} theme`}
            title={`${THEME_LABEL[t]} theme`}
            onClick={() => setTheme(t)}
          >
            <ThemeIcon theme={t} />
          </button>
        ))}
      </div>
      <div className={s.swatches} role="group" aria-label="Accent colour">
        {ACCENTS.map((a) => (
          <button
            key={a}
            type="button"
            className={cx(s.swatch, accent === a && s.swatchOn)}
            style={{ "--swatch": ACCENT_META[a].value } as CSSProperties}
            aria-pressed={accent === a}
            aria-label={`${ACCENT_META[a].label} accent`}
            title={ACCENT_META[a].label}
            onClick={() => setAccent(a)}
          >
            <span className={s.swatchDot} aria-hidden="true" />
          </button>
        ))}
      </div>
    </div>
  );
}

/**
 * Desktop affordance: a single header button that opens a popover holding the
 * <ThemeControls>. Keeps the minimalist header tidy while giving the controls
 * full-size (44px) targets inside. Closes on Escape and on an outside click.
 */
export function ThemeMenu({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function onDocPointer(e: PointerEvent) {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    }
    document.addEventListener("pointerdown", onDocPointer);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onDocPointer);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={cx(s.themeMenu, className)}>
      <button
        ref={triggerRef}
        type="button"
        className={s.themeTrigger}
        aria-expanded={open}
        aria-haspopup="true"
        aria-label="Appearance"
        title="Appearance"
        onClick={() => setOpen((v) => !v)}
      >
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
          <path d="M12 3a9 9 0 0 0 0 18Z" fill="currentColor" />
        </svg>
      </button>
      {open ? (
        <div className={s.themePopover} role="group" aria-label="Appearance">
          <ThemeControls />
        </div>
      ) : null}
    </div>
  );
}
