import type { ButtonHTMLAttributes, ReactNode } from "react";
import s from "./ui.module.css";
import { cx } from "./cx";

export type ButtonVariant = "primary" | "secondary" | "text";

type ButtonProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  /** Smaller 44px target instead of the 48px default. */
  size?: "default" | "sm";
  /** Styling for use on the black stage. */
  onStage?: boolean;
  /** Show the small red accent dot (## Components). */
  dot?: boolean;
} & ButtonHTMLAttributes<HTMLButtonElement>;

/**
 * A real <button> for actions (submit, toggle, open). For navigation use
 * ButtonLink or Link — a link must never be a button (## Components).
 */
export function Button({
  children,
  variant = "primary",
  size = "default",
  onStage = false,
  dot = false,
  type = "button",
  className,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cx(
        s.btn,
        s[variant],
        size === "sm" && s.sm,
        onStage && s.onStage,
        className,
      )}
      {...rest}
    >
      {dot && <span className={s.dot} aria-hidden="true" />}
      {children}
    </button>
  );
}
