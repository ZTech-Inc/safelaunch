import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

type BadgeVariant = "success" | "warning" | "danger" | "neutral";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const variantClasses: Record<BadgeVariant, string> = {
  success: "bg-[var(--color-success-subtle)] text-[var(--color-success-text)] border-[var(--color-success-border)]",
  warning: "bg-[var(--color-warning-subtle)] text-[var(--color-warning-text)] border-[var(--color-warning-border)]",
  danger:  "bg-[var(--color-danger-subtle)] text-[var(--color-danger-text)] border-[var(--color-danger-border)]",
  neutral: "bg-[var(--color-panel-sunken)] text-[var(--color-text-muted)] border-[var(--color-border)]",
};

const variantPrefixes: Record<BadgeVariant, string> = {
  success: "✓ ",
  warning: "! ",
  danger:  "✕ ",
  neutral: "",
};

export function Badge({ variant = "neutral", className, children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-[var(--radius-pill)] border px-2.5 py-0.5 text-xs font-semibold",
        variantClasses[variant],
        className
      )}
      {...props}
    >
      <span aria-hidden="true">{variantPrefixes[variant]}</span>
      {children}
    </span>
  );
}
