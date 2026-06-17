"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { PRICING_FAQ } from "./pricing-data";

/**
 * The five honest answers, as an accordion. Each row is a real <button> with
 * aria-expanded controlling its panel, so it is keyboard operable and announced
 * correctly. The panel opens by animating grid-template-rows (0fr to 1fr), the
 * sanctioned collapsible technique, never an animated height; reduced-motion
 * users get an instant open via the CSS in globals. The first question opens by
 * default so the section never reads as an empty wall of closed rows.
 */
export function PricingFaq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-[760px] divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
      {PRICING_FAQ.map((item, i) => {
        const isOpen = open === i;
        const panelId = `faq-panel-${i}`;
        const buttonId = `faq-button-${i}`;
        return (
          <div key={item.question}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className={cn(
                  "flex w-full items-center justify-between gap-4 py-5 text-left",
                  "outline-none focus-visible:shadow-[var(--shadow-focus-ring)]",
                  "rounded-[var(--radius-sm)]",
                )}
              >
                <span className="font-heading text-[1.3rem] font-semibold leading-snug text-[var(--color-text)]">
                  {item.question}
                </span>
                <Chevron open={isOpen} />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={cn(
                "grid transition-[grid-template-rows] duration-[var(--motion-duration-slow)] [transition-timing-function:var(--motion-ease-out-quart)] motion-reduce:transition-none",
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              <div className="overflow-hidden">
                <p className="max-w-[68ch] pb-5 text-[var(--color-text-muted)]">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 20 20"
      aria-hidden="true"
      className={cn(
        "size-5 shrink-0 text-[var(--color-text-muted)]",
        "transition-transform duration-[var(--motion-duration-base)] [transition-timing-function:var(--motion-ease-out-quart)] motion-reduce:transition-none",
        open && "rotate-180",
      )}
      fill="none"
    >
      <path
        d="M5 7.5l5 5 5-5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
