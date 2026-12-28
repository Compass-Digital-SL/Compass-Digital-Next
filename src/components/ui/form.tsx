import type {
  InputHTMLAttributes,
  LabelHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";
import s from "./ui.module.css";
import { cx } from "./cx";

/** Props a control receives from Field so labelling and errors stay wired. */
export type FieldControlProps = {
  id: string;
  "aria-describedby"?: string;
  "aria-invalid"?: boolean;
};

type FieldProps = {
  /** Stable id; the label, hint and error are wired to the control from it. */
  id: string;
  label: ReactNode;
  required?: boolean;
  hint?: ReactNode;
  /** When set, the field is in an error state and shows this message. */
  error?: ReactNode;
  /** Receives the id/aria props to spread onto the control. */
  children: (props: FieldControlProps) => ReactNode;
};

/** A labelled form row: label, control, optional hint and error, all wired. */
export function Field({ id, label, required, hint, error, children }: FieldProps) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = cx(hintId, errorId) || undefined;

  return (
    <div className={s.field}>
      <Label htmlFor={id} required={required}>
        {label}
      </Label>
      {children({
        id,
        "aria-describedby": describedBy,
        "aria-invalid": error ? true : undefined,
      })}
      {hint && <Hint id={hintId}>{hint}</Hint>}
      {error && <ErrorMessage id={errorId}>{error}</ErrorMessage>}
    </div>
  );
}

type LabelProps = {
  children: ReactNode;
  required?: boolean;
} & LabelHTMLAttributes<HTMLLabelElement>;

export function Label({ children, required, className, ...rest }: LabelProps) {
  return (
    <label className={cx(s.label, className)} {...rest}>
      {children}
      {required && (
        <>
          <span className={s.req} aria-hidden="true">
            *
          </span>
          <span className={s.srOnly}> (required)</span>
        </>
      )}
    </label>
  );
}

export function Input({
  className,
  ...rest
}: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cx(s.control, className)} {...rest} />;
}

export function Textarea({
  className,
  rows = 5,
  ...rest
}: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea rows={rows} className={cx(s.control, s.textarea, className)} {...rest} />
  );
}

export function Select({
  className,
  children,
  ...rest
}: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className={s.selectWrap}>
      <select className={cx(s.control, s.select, className)} {...rest}>
        {children}
      </select>
      <svg
        className={s.selectChev}
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="m3.5 6 4.5 4.5L12.5 6"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

type CheckboxProps = {
  id: string;
  label: ReactNode;
  /** Show the same required marker as Label (asterisk + sr-only "(required)"). */
  required?: boolean;
} & Omit<InputHTMLAttributes<HTMLInputElement>, "type">;

export function Checkbox({
  id,
  label,
  required,
  className,
  ...rest
}: CheckboxProps) {
  return (
    <div className={s.checkboxRow}>
      <input
        id={id}
        type="checkbox"
        className={cx(s.checkbox, className)}
        {...rest}
      />
      <label htmlFor={id} className={s.checkboxLabel}>
        {label}
        {required && (
          <>
            <span className={s.req} aria-hidden="true">
              {" "}
              *
            </span>
            <span className={s.srOnly}> (required)</span>
          </>
        )}
      </label>
    </div>
  );
}

type HintProps = { children: ReactNode; id?: string };
export function Hint({ children, id }: HintProps) {
  return (
    <p id={id} className={s.hint}>
      {children}
    </p>
  );
}

type ErrorMessageProps = { children: ReactNode; id?: string };
export function ErrorMessage({ children, id }: ErrorMessageProps) {
  return (
    <p id={id} className={s.errorMsg} role="alert">
      {children}
    </p>
  );
}
