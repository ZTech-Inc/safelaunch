"use client";

import { useId, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type AccordionItem = {
  /** Stable key + used to build the panel id. */
  id: string;
  /** Trigger heading text. May contain inline <code> via ReactNode. */
  question: ReactNode;
  /** Disclosure body. Prose / inline code; never a card. */
  answer: ReactNode;
};

type AccordionProps = {
  items: AccordionItem[];
  /** When false, opening one item closes the others. Default true. */
  allowMultiple?: boolean;
  className?: string;
};

function ChevronRight({ open }: { open: boolean }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className={cn(
        "shrink-0 text-[var(--color-text-muted)] transition-transform duration-[var(--motion-duration-base)] [transition-timing-function:var(--motion-ease-out)] motion-reduce:transition-none",
        open && "rotate-90 text-[var(--color-accent-teal-deep)]",
      )}
    >
      <path
        d="M7 4l6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Accordion({ items, allowMultiple = true, className }: AccordionProps) {
  const baseId = useId();
  const [open, setOpen] = useState<Set<string>>(() => new Set());

  function toggle(id: string) {
    setOpen((prev) => {
      const next = new Set(allowMultiple ? prev : []);
      if (prev.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  return (
    <div className={cn("flex flex-col gap-[var(--space-2xs)]", className)}>
      {items.map((item) => {
        const isOpen = open.has(item.id);
        const triggerId = `${baseId}-trigger-${item.id}`;
        const panelId = `${baseId}-panel-${item.id}`;
        return (
          <div
            key={item.id}
            className={cn(
              "overflow-hidden rounded-[var(--radius-base)] border bg-[var(--color-panel)]",
              "transition-colors duration-[var(--motion-duration-base)] [transition-timing-function:var(--motion-ease-out)] motion-reduce:transition-none",
              isOpen
                ? "border-[color-mix(in_oklch,var(--color-accent-teal)_55%,var(--color-border))] shadow-[var(--shadow-resting-soft)]"
                : "border-[var(--color-border)]",
            )}
          >
            <h3 className="m-0">
              <button
                type="button"
                id={triggerId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
                className={cn(
                  "flex w-full items-center justify-between gap-[var(--space-sm)]",
                  "px-[clamp(1rem,2vw,1.5rem)] py-4 text-left",
                  "min-h-[44px] cursor-pointer",
                  "font-heading text-[1.0625rem] font-semibold leading-snug text-[var(--color-text)]",
                  "outline-none focus-visible:ring-0 focus-visible:shadow-[var(--shadow-focus-ring)]",
                  "rounded-[var(--radius-base)]",
                )}
              >
                <span>{item.question}</span>
                <ChevronRight open={isOpen} />
              </button>
            </h3>
            {/* grid 0fr->1fr reveal: no max-height jank, no layout jump */}
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              aria-hidden={!isOpen}
              className={cn(
                "grid transition-[grid-template-rows] duration-[var(--motion-duration-base)] [transition-timing-function:var(--motion-ease-out)] motion-reduce:transition-none",
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              <div className={cn("overflow-hidden", !isOpen && "invisible")}>
                <div className="px-[clamp(1rem,2vw,1.5rem)] pb-[var(--space-sm)] pt-0 text-[var(--font-size-body)] leading-[var(--line-height-body)] text-[var(--color-text-muted)] [&_code]:rounded-[var(--radius-floor)] [&_code]:bg-[var(--color-panel-sunken)] [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[0.875rem] [&_code]:text-[var(--color-text)] [&_code]:[overflow-wrap:anywhere]">
                  {item.answer}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
