import { cn } from "@/lib/utils";

/**
 * Custom proof marks for the pricing page. These are hand-drawn, not a stock
 * check glyph (per the SafeLaunch brief). The "included" mark reads as a small
 * locksmith seal: a rounded green-teal disc with a confident check. The
 * "excluded" mark is a quiet muted ring with an X, never coral, because a
 * feature a tier does not include is not a danger.
 *
 * Color is never the only signal: every mark pairs its color with a distinct
 * shape (filled disc vs. open ring) and an aria-label, and callers that render
 * these inside a table also print a ✓ / ✗ text character so the meaning
 * survives for a colorblind reader and for plain-text copy.
 */

export function CheckMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      className={cn("size-5 shrink-0", className)}
      role="img"
      aria-label="Included"
      fill="none"
    >
      <circle cx="10" cy="10" r="9" fill="var(--color-accent-teal)" />
      <path
        d="M5.8 10.4l2.7 2.7 5.7-5.9"
        stroke="var(--color-panel)"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CrossMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      className={cn("size-5 shrink-0", className)}
      role="img"
      aria-label="Not included"
      fill="none"
    >
      <circle
        cx="10"
        cy="10"
        r="8.4"
        stroke="var(--color-border)"
        strokeWidth="1.4"
      />
      <path
        d="M7.1 7.1l5.8 5.8M12.9 7.1l-5.8 5.8"
        stroke="var(--color-text-muted)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * A filled green-teal checkbox tile for the launch checklist. Larger and more
 * deliberate than the table mark: it reads as a step that has been completed and
 * sealed. 16px artwork inside a rounded tile, per the brief.
 */
export function ChecklistTick({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("size-6 shrink-0", className)}
      role="img"
      aria-label="Checklist step"
      fill="none"
    >
      <rect
        x="1"
        y="1"
        width="22"
        height="22"
        rx="7"
        fill="var(--color-accent-teal-deep)"
      />
      <path
        d="M6.6 12.4l3.2 3.2L17.4 8"
        stroke="var(--color-cream-text)"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
