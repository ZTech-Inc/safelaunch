"use client";

import {
  useId,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

/* ============================================================
   Shared field primitives for the /start wizard.
   Every control: visible label above, 44px+ touch height, warm
   green-teal focus ring, calm coral error treatment. Tokenized
   to DESIGN.md, consistent with components/ui/input conventions.
   ============================================================ */

const fieldBase = cn(
  "w-full min-h-11 rounded-[var(--radius-sm)]",
  "bg-[var(--color-panel)] text-[var(--color-text)]",
  "border border-[var(--color-border)]",
  "px-4 py-3 text-base",
  "placeholder:text-[var(--color-text-muted)]",
  "transition-[border-color,box-shadow] duration-[var(--motion-duration-fast)]",
  "[transition-timing-function:var(--motion-ease-out)]",
  "outline-none",
  "focus-visible:border-[var(--color-accent-teal)]",
  "focus-visible:shadow-[var(--shadow-focus-ring)]",
);

const fieldError = "border-[var(--color-coral-deep)]";

function Label({
  htmlFor,
  children,
  optional,
}: {
  htmlFor: string;
  children: ReactNode;
  optional?: boolean;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-2 block font-sans text-[var(--font-size-label)] font-semibold tracking-[var(--letter-spacing-label)] text-[var(--color-text)]"
    >
      {children}
      {optional ? (
        <span className="ml-1 font-normal text-[var(--color-text-muted)]">
          (optional)
        </span>
      ) : null}
    </label>
  );
}

function HelperText({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p
      id={id}
      className="mt-2 font-sans text-[var(--font-size-label)] leading-[var(--line-height-label)] text-[var(--color-text-muted)]"
    >
      {children}
    </p>
  );
}

function ErrorText({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p
      id={id}
      role="alert"
      className="mt-2 border-l border-[var(--color-coral)] pl-2 font-sans text-[var(--font-size-label)] leading-[var(--line-height-label)] text-[var(--color-coral-deep)]"
    >
      {children}
    </p>
  );
}

interface TextFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "id"> {
  label: ReactNode;
  optional?: boolean;
  helper?: ReactNode;
  error?: string;
  /** Optional inline suffix label rendered inside the field (e.g. "blocks"). */
  suffix?: string;
}

export function TextField({
  label,
  optional,
  helper,
  error,
  suffix,
  className,
  ...props
}: TextFieldProps) {
  const id = useId();
  const helperId = `${id}-helper`;
  const errorId = `${id}-error`;
  const describedBy =
    [helper ? helperId : null, error ? errorId : null]
      .filter(Boolean)
      .join(" ") || undefined;

  return (
    <div className="w-full">
      <Label htmlFor={id} optional={optional}>
        {label}
      </Label>
      <div className={suffix ? "relative" : undefined}>
        <input
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={cn(
            fieldBase,
            error && fieldError,
            suffix && "pr-20",
            className,
          )}
          {...props}
        />
        {suffix ? (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 font-sans text-sm font-semibold text-[var(--color-text-muted)]"
          >
            {suffix}
          </span>
        ) : null}
      </div>
      {error ? (
        <ErrorText id={errorId}>{error}</ErrorText>
      ) : helper ? (
        <HelperText id={helperId}>{helper}</HelperText>
      ) : null}
    </div>
  );
}

interface TextAreaFieldProps
  extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "id"> {
  label: ReactNode;
  optional?: boolean;
  helper?: ReactNode;
  error?: string;
  /** Current / max for a live character counter. */
  count?: { current: number; max: number };
}

export function TextAreaField({
  label,
  optional,
  helper,
  error,
  count,
  className,
  ...props
}: TextAreaFieldProps) {
  const id = useId();
  const helperId = `${id}-helper`;
  const errorId = `${id}-error`;
  const counterId = `${id}-counter`;
  const describedBy =
    [
      helper ? helperId : null,
      error ? errorId : null,
      count ? counterId : null,
    ]
      .filter(Boolean)
      .join(" ") || undefined;

  return (
    <div className="w-full">
      <Label htmlFor={id} optional={optional}>
        {label}
      </Label>
      <textarea
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(
          fieldBase,
          "min-h-[120px] resize-y leading-[var(--line-height-body)]",
          error && fieldError,
          className,
        )}
        {...props}
      />
      <div className="mt-2 flex items-start justify-between gap-3">
        <div className="min-w-0">
          {error ? (
            <ErrorText id={errorId}>{error}</ErrorText>
          ) : helper ? (
            <HelperText id={helperId}>{helper}</HelperText>
          ) : null}
        </div>
        {count ? (
          <span
            id={counterId}
            aria-live="polite"
            className={cn(
              "shrink-0 font-sans text-[var(--font-size-label)] tabular-nums",
              count.current > count.max
                ? "text-[var(--color-coral-deep)]"
                : "text-[var(--color-text-muted)]",
            )}
          >
            {count.current} / {count.max}
          </span>
        ) : null}
      </div>
    </div>
  );
}

interface SelectFieldProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "id"> {
  label: ReactNode;
  optional?: boolean;
  helper?: ReactNode;
  error?: string;
  placeholder?: string;
  options: { value: string; label: string }[];
}

export function SelectField({
  label,
  optional,
  helper,
  error,
  placeholder,
  options,
  className,
  value,
  ...props
}: SelectFieldProps) {
  const id = useId();
  const helperId = `${id}-helper`;
  const errorId = `${id}-error`;
  const describedBy =
    [helper ? helperId : null, error ? errorId : null]
      .filter(Boolean)
      .join(" ") || undefined;

  return (
    <div className="w-full">
      <Label htmlFor={id} optional={optional}>
        {label}
      </Label>
      <div className="relative">
        <select
          id={id}
          value={value}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={cn(
            fieldBase,
            "cursor-pointer appearance-none pr-11",
            // Muted text when the placeholder option is selected.
            !value && placeholder ? "text-[var(--color-text-muted)]" : "",
            error && fieldError,
            className,
          )}
          {...props}
        >
          {placeholder ? (
            <option value="" disabled>
              {placeholder}
            </option>
          ) : null}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-[var(--color-text-muted)]"
        />
      </div>
      {error ? (
        <ErrorText id={errorId}>{error}</ErrorText>
      ) : helper ? (
        <HelperText id={helperId}>{helper}</HelperText>
      ) : null}
    </div>
  );
}

export { Label as FieldLabel };
