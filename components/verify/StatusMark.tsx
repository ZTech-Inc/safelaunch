import { Check, X, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

type Status = "clear" | "danger" | "partial";

const config: Record<
  Status,
  { Icon: typeof Check; ring: string; fg: string; label: string }
> = {
  clear: {
    Icon: Check,
    ring: "bg-[var(--color-success-subtle)] ring-[var(--color-success-border)]",
    fg: "text-[var(--color-success-text)]",
    label: "Clear",
  },
  danger: {
    Icon: X,
    ring: "bg-[var(--color-danger-subtle)] ring-[var(--color-danger-border)]",
    fg: "text-[var(--color-danger-text)]",
    label: "Present",
  },
  partial: {
    Icon: Minus,
    ring: "bg-[var(--color-warning-subtle)] ring-[var(--color-warning-border)]",
    fg: "text-[var(--color-warning-text)]",
    label: "Guarded",
  },
};

/**
 * A safety mark that never relies on color alone: a distinct icon (check / cross
 * / dash), a colored chip, and a text label travel together so a colorblind
 * reader gets the verdict. `labelText` overrides the default word.
 */
export function StatusMark({
  status,
  labelText,
  className,
}: {
  status: Status;
  labelText?: string;
  className?: string;
}) {
  const { Icon, ring, fg, label } = config[status];
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <span
        aria-hidden="true"
        className={cn(
          "flex size-6 shrink-0 items-center justify-center rounded-full ring-1",
          ring,
        )}
      >
        <Icon className={cn("size-3.5", fg)} strokeWidth={2.5} />
      </span>
      <span className={cn("text-sm font-semibold", fg)}>
        {labelText ?? label}
      </span>
    </span>
  );
}
