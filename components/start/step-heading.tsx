import type { ReactNode } from "react";

/** The heading block at the top of each wizard step: a Petrona title and a
 * calm supporting line in muted ink. Kept consistent across all four steps. */
export function StepHeading({
  title,
  children,
}: {
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="mb-6">
      <h2 className="font-heading text-[var(--font-size-title)] font-semibold leading-[var(--line-height-title)] text-[var(--color-text)]">
        {title}
      </h2>
      {children ? (
        <p className="mt-2 max-w-[60ch] text-base leading-[var(--line-height-body)] text-[var(--color-text-muted)]">
          {children}
        </p>
      ) : null}
    </div>
  );
}
