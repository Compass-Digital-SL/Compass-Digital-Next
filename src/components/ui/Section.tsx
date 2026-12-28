import type { ReactNode } from "react";
import s from "./ui.module.css";
import { cx } from "./cx";

type SectionProps = {
  children: ReactNode;
  /** Reduced vertical rhythm (--section-tight). */
  tight?: boolean;
  /** Surface: the black stage or a light tile band. */
  surface?: "default" | "stage" | "tile";
  /** Accessible region label id (pairs with aria-labelledby). */
  "aria-labelledby"?: string;
  className?: string;
};

/** A full-width band with the standard vertical rhythm (## Spacing and grid). */
export function Section({
  children,
  tight = false,
  surface = "default",
  className,
  ...rest
}: SectionProps) {
  return (
    <section
      className={cx(
        s.section,
        tight && s.tight,
        surface === "stage" && s.stage,
        surface === "tile" && s.tileBg,
        className,
      )}
      data-reveal=""
      {...rest}
    >
      {children}
    </section>
  );
}
