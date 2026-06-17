import { LAUNCH_CHECKLIST } from "./pricing-data";
import { ChecklistTick } from "./check-icons";

/**
 * The ten-step launch checklist, in launch order. Static on this page: a plan
 * the founder reads (and can screenshot) before paying. Each step pairs a
 * plain-language label with a one-line "why this protects you". Two columns at
 * desktop, single column on mobile.
 */
export function LaunchChecklist() {
  return (
    <ol className="grid grid-cols-1 gap-x-[var(--space-lg)] gap-y-[var(--space-sm)] md:grid-cols-2">
      {LAUNCH_CHECKLIST.map((item, i) => (
        <li key={item.label} className="flex items-start gap-3.5">
          <span className="mt-0.5 flex shrink-0 items-center gap-2">
            <span className="text-[var(--font-size-label)] font-semibold text-[var(--color-text-muted)] [font-variant-numeric:tabular-nums]">
              {String(i + 1).padStart(2, "0")}
            </span>
            <ChecklistTick />
          </span>
          <span className="flex flex-col gap-1">
            <span className="font-semibold leading-snug text-[var(--color-text)]">
              {item.label}
            </span>
            <span className="text-[0.95rem] leading-snug text-[var(--color-text-muted)]">
              {item.why}
            </span>
          </span>
        </li>
      ))}
    </ol>
  );
}
