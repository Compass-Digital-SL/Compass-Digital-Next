import { site } from "@/config/site";
import s from "./shell.module.css";
import { cx } from "@/components/ui/cx";

/**
 * The Compass Digital logo (DESIGN.md ## Logo / content.md).
 *
 * Wordmark (text + red needle) in primary places; symbol mark (circle +
 * needle) elsewhere. Files are named by the logo's own colour = the
 * background it sits on: *-white on dark, *-black on light.
 *
 * SVGs are served as-is (no next/image: vector logos gain nothing from the
 * optimizer and inlining a fixed width/height keeps CLS at 0).
 */

type LogoProps = {
  /** wordmark = text lockup (primary); mark = compass symbol only. */
  kind?: "wordmark" | "mark";
  /**
   * Which background it sits on. "dark"/"light" pick one file; "auto" ships
   * both and swaps on the OS theme (for theme-variable surfaces like the
   * footer).
   */
  on?: "dark" | "light" | "auto";
  className?: string;
};

const DIMS = {
  wordmark: { width: 157, height: 24 }, // viewBox 1726.38×265
  mark: { width: 28, height: 28 }, // viewBox 1881.96 (square)
} as const;

export function Logo({ kind = "wordmark", on = "light", className }: LogoProps) {
  const { width, height } = DIMS[kind];
  const alt = site.name;
  const black = `/brand/logo-${kind}-black.svg`;
  const white = `/brand/logo-${kind}-white.svg`;

  if (on === "auto") {
    return (
      <span className={cx(s.logoAuto, className)}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className={s.logoOnLight}
          src={black}
          alt={alt}
          width={width}
          height={height}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className={s.logoOnDark}
          src={white}
          alt=""
          aria-hidden="true"
          width={width}
          height={height}
        />
      </span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={cx(s.logo, className)}
      src={on === "dark" ? white : black}
      alt={alt}
      width={width}
      height={height}
    />
  );
}
