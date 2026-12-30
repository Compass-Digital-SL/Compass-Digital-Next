"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ButtonLink } from "@/components/ui";
import { primaryNav, talkToUs, type NavItem } from "@/config/navigation";
import { site } from "@/config/site";
import { trackAttrs } from "@/lib/analytics/events";
import { Logo } from "./Logo";
import { ThemeControls, ThemeMenu } from "./ThemeControls";
import s from "./shell.module.css";
import { cx } from "@/components/ui/cx";

/** Drop trailing slashes so "/services/" and "/services" compare equal. */
const normalize = (p: string) => p.replace(/\/+$/, "") || "/";

/** Current when the path equals the item or sits beneath it (e.g. a service). */
function useIsCurrent() {
  const pathname = usePathname();
  return useCallback(
    (href: string) => {
      const h = normalize(href);
      const p = normalize(pathname);
      return p === h || p.startsWith(`${h}/`);
    },
    [pathname],
  );
}

/**
 * The site's primary navigation.
 *
 * The only Client Component in the shell (DESIGN.md / step 154.3): it needs
 * the current pathname for the red-dot "current page" marker and client state
 * for the mobile menu. The desktop nav, the always-visible "Talk to us" CTA
 * and the mobile toggle all live here; the full-screen panel is rendered only
 * when open. Without JS, every page is still reachable from the footer.
 */
export function SiteNav() {
  const isCurrent = useIsCurrent();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Close the menu (and release the scroll lock) once the desktop nav takes
  // over at >=1024px, where the toggle is hidden.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (mq.matches) setOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // When open: lock body scroll, trap focus, close on Escape; restore on close.
  useEffect(() => {
    if (!open) return;

    const previouslyFocused = toggleRef.current;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";

    const panel = panelRef.current;
    const focusables = () =>
      Array.from(
        panel?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])',
        ) ?? [],
      );

    focusables()[0]?.focus();

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        return;
      }
      if (e.key !== "Tab") return;
      const items = focusables();
      const first = items[0];
      const last = items[items.length - 1];
      if (!first || !last) return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = overflow;
      previouslyFocused?.focus();
    };
  }, [open]);

  const navLinks = (variant: "desktop" | "panel") =>
    primaryNav.map((item: NavItem, i) => {
      const current = isCurrent(item.href);
      return (
        <li
          key={item.href}
          style={variant === "panel" ? ({ "--i": i } as CSSProperties) : undefined}
        >
          <Link
            href={item.href}
            className={variant === "desktop" ? s.navLink : s.panelLink}
            aria-current={current ? "page" : undefined}
            onClick={variant === "panel" ? () => setOpen(false) : undefined}
          >
            {item.label}
            <span className={s.dot} aria-hidden="true" />
          </Link>
        </li>
      );
    });

  return (
    <div className={s.headerActions}>
      <nav className={s.desktopNav} aria-label="Primary">
        <ul className={s.navList}>{navLinks("desktop")}</ul>
      </nav>

      <ThemeMenu />

      <ButtonLink
        href={talkToUs.href}
        variant="primary"
        size="sm"
        onStage
        className={s.cta}
        {...trackAttrs("free_call_click", "Header")}
      >
        {talkToUs.label}
      </ButtonLink>

      <button
        ref={toggleRef}
        type="button"
        className={cx(s.toggle, open && s.toggleOpen)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label="Menu"
        onClick={() => setOpen((v) => !v)}
      >
        <span className={s.toggleBars} aria-hidden="true" />
      </button>

      <div
        id="mobile-menu"
        ref={panelRef}
        className={s.panel}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        hidden={!open}
      >
        <div className={s.panelHead}>
          <Link
            href="/"
            className={s.brand}
            aria-label={`${site.name} — home`}
            onClick={() => setOpen(false)}
          >
            <Logo kind="wordmark" on="auto" />
          </Link>
          <button
            type="button"
            className={s.panelClose}
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
        <nav className={s.panelNav} aria-label="Mobile">
          <ul className={s.panelList}>{navLinks("panel")}</ul>
        </nav>
        <ButtonLink
          href={talkToUs.href}
          variant="primary"
          onStage
          className={s.panelCta}
          {...trackAttrs("free_call_click", "Header menu")}
          onClick={() => setOpen(false)}
        >
          {talkToUs.label}
        </ButtonLink>
        <div className={s.panelAppearance}>
          <p className={s.panelAppearanceLabel}>Appearance</p>
          <ThemeControls />
        </div>
      </div>
    </div>
  );
}
