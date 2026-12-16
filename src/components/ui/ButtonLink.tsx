import type { AnchorHTMLAttributes, ReactNode } from "react";
import Link from "next/link";
import s from "./ui.module.css";
import { cx } from "./cx";
import type { ButtonVariant } from "./Button";

type ButtonLinkProps = {
  children: ReactNode;
  href: string;
  variant?: ButtonVariant;
  size?: "default" | "sm";
  onStage?: boolean;
  dot?: boolean;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">;

function isExternal(href: string): boolean {
  return /^(https?:|mailto:|tel:|#)/.test(href);
}

/** A link that looks like a button (navigation styled as a call to action). */
export function ButtonLink({
  children,
  href,
  variant = "primary",
  size = "default",
  onStage = false,
  dot = false,
  className,
  ...rest
}: ButtonLinkProps) {
  const classes = cx(
    s.btn,
    s[variant],
    size === "sm" && s.sm,
    onStage && s.onStage,
    className,
  );
  const inner = (
    <>
      {dot && <span className={s.dot} aria-hidden="true" />}
      {children}
    </>
  );

  if (isExternal(href)) {
    return (
      <a href={href} className={classes} {...rest}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...rest}>
      {inner}
    </Link>
  );
}
