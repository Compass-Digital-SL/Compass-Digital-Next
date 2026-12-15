import type { ReactNode } from "react";
import s from "./ui.module.css";
import { cx } from "./cx";

type CardProps = {
  children: ReactNode;
  /** Dark variant on the stage tile (## Components). */
  dark?: boolean;
  className?: string;
};

/** A rounded surface on --tile (or the dark stage tile). */
export function Card({ children, dark = false, className }: CardProps) {
  return (
    <div className={cx(s.card, dark && s.cardDark, className)}>{children}</div>
  );
}
