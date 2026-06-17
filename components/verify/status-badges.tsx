import { CircleCheck, CircleDashed, Lock } from "lucide-react";
import type { Chain } from "@/lib/data";
import { cn } from "@/lib/utils";

/**
 * Verification-state badges for the /verify registry.
 *
 * Every badge pairs a fill with a lucide icon AND a text label, so state is
 * never carried by color alone (the trust requirement: a colorblind skeptic
 * must be able to read the verdict). Fills follow DESIGN.md exactly:
 *   clear   -> soft green-teal #7aab97 with a dark ink label
 *   partial -> honey #e2ac5e with a dark ink label
 * Coral is deliberately not used here: a not-yet-renounced launch is "not
 * finished," not a danger.
 */

const CHAIN_LABEL: Record<Chain, string> = {
  ETH: "ETH",
  BSC: "BSC",
  SOL: "SOL",
};

/** Small, warm-neutral chain pill (ETH / BSC / SOL). Not a state, just a tag. */
export function ChainBadge({ chain, className }: { chain: Chain; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[var(--radius-pill)] border border-[var(--color-border)]",
        "bg-[var(--color-panel-sunken)] px-2.5 py-0.5",
        "text-[0.6875rem] font-semibold tracking-[0.04em] text-[var(--color-text-muted)]",
        className,
      )}
    >
      {CHAIN_LABEL[chain]}
    </span>
  );
}

/** "Locked" badge, soft green-teal fill with a lock icon. */
export function LockBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-[var(--radius-pill)]",
        "bg-[var(--color-accent-teal-soft)] px-3 py-1",
        "text-[0.75rem] font-semibold text-[var(--color-ground-dark)]",
        className,
      )}
    >
      <Lock className="size-3.5" aria-hidden="true" strokeWidth={2.4} />
      Locked
    </span>
  );
}

/**
 * Renounced status: "Yes" (clear, green-teal check) or "Pending" (partial,
 * honey dashed circle). Used in the desktop "Renounced" column.
 */
export function RenouncedBadge({
  renounced,
  className,
}: {
  renounced: boolean;
  className?: string;
}) {
  if (renounced) {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-1.5 text-[0.8125rem] font-semibold",
          // Deep green reads on the cream proof surface; the soft green keeps
          // contrast when the global toggle puts this page on the warm-dark ground.
          "text-[var(--color-success-text)] dark:text-[var(--color-accent-teal-soft)]",
          className,
        )}
      >
        <CircleCheck className="size-4" aria-hidden="true" strokeWidth={2.2} />
        Yes
      </span>
    );
  }
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 text-[0.8125rem] font-semibold",
        "text-[var(--color-warning-text)] dark:text-[var(--color-honey)]",
        className,
      )}
    >
      <CircleDashed className="size-4" aria-hidden="true" strokeWidth={2.2} />
      Pending
    </span>
  );
}

/**
 * Combined verdict badge for the mobile/mid card view, where lock + renounce
 * read as one prominent at-a-glance signal directly under the token name.
 *   both true        -> "Locked + Renounced", clear green-teal
 *   locked, pending  -> "Locked, renounce pending", honey partial
 */
export function VerdictBadge({
  renounced,
  className,
}: {
  renounced: boolean;
  className?: string;
}) {
  if (renounced) {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-1.5 rounded-[var(--radius-pill)]",
          "bg-[var(--color-accent-teal-soft)] px-3 py-1",
          "text-[0.75rem] font-semibold text-[var(--color-ground-dark)]",
          className,
        )}
      >
        <CircleCheck className="size-3.5" aria-hidden="true" strokeWidth={2.4} />
        Locked + Renounced
      </span>
    );
  }
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-[var(--radius-pill)]",
        "bg-[var(--color-honey)] px-3 py-1",
        "text-[0.75rem] font-semibold text-[var(--color-ground-dark)]",
        className,
      )}
    >
      <CircleDashed className="size-3.5" aria-hidden="true" strokeWidth={2.4} />
      Locked, renounce pending
    </span>
  );
}
