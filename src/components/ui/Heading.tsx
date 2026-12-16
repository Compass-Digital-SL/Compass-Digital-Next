import type { ReactNode } from "react";
import s from "./ui.module.css";
import { cx } from "./cx";

type Level = 1 | 2 | 3 | 4;

type HeadingProps = {
  children: ReactNode;
  /** Semantic heading level (h1–h4). One h1 per page (SEO rule). */
  level: Level;
  /** Visual size, if it should differ from the semantic level. */
  size?: "hero" | "h2" | "h3" | "h4";
  className?: string;
  id?: string;
};

const sizeClass = { hero: "hero", h2: "h2", h3: "h3", h4: "h4" } as const;
const defaultSize: Record<Level, keyof typeof sizeClass> = {
  1: "hero",
  2: "h2",
  3: "h3",
  4: "h4",
};

/** Token-driven heading. `level` sets the tag; `size` sets the look. */
export function Heading({ children, level, size, className, id }: HeadingProps) {
  const Tag = `h${level}` as const;
  const look = sizeClass[size ?? defaultSize[level]];
  return (
    <Tag id={id} className={cx(s[look], className)}>
      {children}
    </Tag>
  );
}
