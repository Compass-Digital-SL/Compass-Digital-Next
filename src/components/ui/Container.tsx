import type { ElementType, ReactNode } from "react";
import s from "./ui.module.css";
import { cx } from "./cx";

type ContainerProps = {
  children: ReactNode;
  /** Narrow prose width (--narrow) instead of full content width (--max). */
  narrow?: boolean;
  /** Element to render as. Defaults to a plain div. */
  as?: ElementType;
  className?: string;
};

/** Centres content to --max (or --narrow) with the page gutter. */
export function Container({
  children,
  narrow = false,
  as: Tag = "div",
  className,
}: ContainerProps) {
  return (
    <Tag className={cx(s.container, narrow && s.narrow, className)}>
      {children}
    </Tag>
  );
}
