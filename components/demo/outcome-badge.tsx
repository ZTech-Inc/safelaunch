import { ShieldCheck, Filter, TriangleAlert } from "lucide-react";
import { cn } from "@/lib/utils";
import type { SniperOutcome } from "./simulation-data";

// Outcome badges for the demo log. State is never carried by colour alone:
// each badge pairs a fill with a lucide icon and a text label (the brief's
// a11y requirement, and DESIGN.md's color-is-never-the-only-signal rule).
//
// "Blocked by Tax" and "Heavily Taxed" are victories, not errors: they name
// what the protection did. Coral ("Passed Through") is earned only by the
// no-protection comparison mode, never decorative.

const config: Record<
  SniperOutcome,
  { label: string; Icon: typeof ShieldCheck; className: string }
> = {
  blocked: {
    label: "Blocked by Tax",
    Icon: ShieldCheck,
    // Soft green-teal fill, dark label (clears AA on the soft green).
    className: "bg-[var(--color-accent-teal-soft)] text-[var(--color-ground-dark)]",
  },
  taxed: {
    label: "Heavily Taxed",
    Icon: Filter,
    // Honey fill, dark label.
    className: "bg-[var(--color-honey)] text-[var(--color-ground-dark)]",
  },
  passed: {
    label: "Passed Through",
    Icon: TriangleAlert,
    // Coral fill, cream label: real danger, no protection.
    className: "bg-[var(--color-coral)] text-[var(--color-cream-text)]",
  },
};

export function OutcomeBadge({
  outcome,
  className,
}: {
  outcome: SniperOutcome;
  className?: string;
}) {
  const { label, Icon, className: variantClass } = config[outcome];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] px-3 py-1",
        "text-[0.8125rem] font-semibold leading-none tracking-[0.01em]",
        variantClass,
        className,
      )}
    >
      <Icon className="size-3.5" strokeWidth={2.25} aria-hidden="true" />
      {label}
    </span>
  );
}
