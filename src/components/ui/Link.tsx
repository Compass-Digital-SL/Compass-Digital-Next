import type { AnchorHTMLAttributes, ReactNode } from "react";
import NextLink from "next/link";
import s from "./ui.module.css";
import { cx } from "./cx";

type LinkProps = {
  children: ReactNode;
  href: string;
  /** The "more" style: a forward chevron that nudges on hover (## Components). */
  more?: boolean;
  className?: string;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">;

function isExternal(href: string): boolean {
  return /^(https?:|mailto:|tel:|#)/.test(href);
}

/** An inline text link. Always an <a>/<Link>, never a button. */
export function Link({ children, href, more = false, className, ...rest }: LinkProps) {
  const classes = cx(more ? s.more : s.link, className);
  const inner = (
    <>
      {children}
      {more && (
        <svg
          className={s.chev}
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M6 3.5 10.5 8 6 12.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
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
    <NextLink href={href} className={classes} {...rest}>
      {inner}
    </NextLink>
  );
}
