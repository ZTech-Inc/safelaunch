"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { STEP_LABELS } from "./wizard-data";

interface StepIndicatorProps {
  /** Zero-based index of the current step. */
  current: number;
  /** Total number of steps. */
  total: number;
}

export function StepIndicator({ current, total }: StepIndicatorProps) {
  return (
    <nav aria-label="Progress" className="w-full">
      <ol className="flex items-start">
        {Array.from({ length: total }).map((_, i) => {
          const isComplete = i < current;
          const isActive = i === current;
          const label = STEP_LABELS[i];
          const stepNumber = i + 1;

          return (
            <li
              key={i}
              className={cn(
                "flex min-w-0 flex-col items-center",
                // Each step is a flex item; connectors live between them.
                "relative flex-1",
              )}
            >
              {/* Connector to the previous circle (skip on the first). */}
              {i > 0 ? (
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute right-1/2 top-4 h-px w-full",
                    "transition-colors duration-[var(--motion-duration-base)]",
                    "[transition-timing-function:var(--motion-ease-out)]",
                    isComplete || isActive
                      ? "bg-[var(--color-accent-teal-soft)]"
                      : "bg-[var(--color-border)]",
                  )}
                />
              ) : null}

              {/* Circle */}
              <span
                className={cn(
                  "relative z-10 flex size-8 items-center justify-center rounded-[var(--radius-pill)]",
                  "font-sans text-sm font-semibold",
                  "transition-colors duration-[var(--motion-duration-base)]",
                  "[transition-timing-function:var(--motion-ease-out)]",
                  isComplete &&
                    "bg-[var(--color-accent-teal-deep)] text-[var(--color-cream-text)]",
                  isActive &&
                    "border-2 border-[var(--color-accent-teal-deep)] bg-[oklch(0.62_0.085_168_/_0.10)] text-[var(--color-accent-teal-deep)]",
                  !isComplete &&
                    !isActive &&
                    "border border-[var(--color-border)] text-[var(--color-text-muted)]",
                )}
                aria-current={isActive ? "step" : undefined}
              >
                {isComplete ? (
                  <Check className="size-4" aria-hidden="true" strokeWidth={2.5} />
                ) : (
                  stepNumber
                )}
                <span className="sr-only">
                  {`Step ${stepNumber}: ${label}`}
                  {isComplete ? " (complete)" : isActive ? " (current)" : ""}
                </span>
              </span>

              {/* Label, desktop only (>=640px) below every circle. */}
              <span
                className={cn(
                  "mt-2 hidden px-1 text-center font-sans text-[var(--font-size-label)] font-semibold leading-tight tracking-[var(--letter-spacing-label)] sm:block",
                  isActive || isComplete
                    ? "text-[var(--color-text)]"
                    : "text-[var(--color-text-muted)]",
                )}
              >
                {label}
              </span>
            </li>
          );
        })}
      </ol>

      {/* Mobile: a single centered label for the active step only. */}
      <p className="mt-3 text-center font-sans text-[var(--font-size-label)] font-semibold tracking-[var(--letter-spacing-label)] text-[var(--color-text)] sm:hidden">
        {STEP_LABELS[current]}
      </p>
    </nav>
  );
}
