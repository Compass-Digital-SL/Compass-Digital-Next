import type { ElementType, ReactNode } from "react";
import s from "./ui.module.css";
import { cx } from "./cx";

type TextProps = {
  children: ReactNode;
  /** Type role from the scale (## Typography). */
  variant?: "lead" | "body" | "small" | "tiny";
  /** Secondary ink colour (--ink-2). */
  muted?: boolean;
  /** Element to render as. Defaults to <p>. */
  as?: ElementType;
  className?: string;
  id?: string;
};

/** Body copy at a token size. */
export function Text({
  children,
  variant = "body",
  muted = false,
  as: Tag = "p",
  className,
  id,
}: TextProps) {
  return (
    <Tag id={id} className={cx(s[variant], muted && s.muted, className)}>
      {children}
    </Tag>
  );
}
