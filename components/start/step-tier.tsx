"use client";

import { Check } from "lucide-react";
import type { Service } from "@/lib/data/types";
import { cn } from "@/lib/utils";
import { StepHeading } from "./step-heading";
import {
  TIER_CARDS,
  formatPriceRange,
  type TierSlug,
} from "./wizard-data";

interface StepTierProps {
  services: Service[];
  selected: TierSlug | null;
  onSelect: (slug: TierSlug) => void;
}

export function StepTier({ services, selected, onSelect }: StepTierProps) {
  const priceBySlug = new Map(services.map((s) => [s.slug, s]));

  return (
    <div>
      <StepHeading title="Which tier is right for your launch?">
        The tier you choose determines what protection your token gets. You can
        change your mind on the next screen.
      </StepHeading>

      <fieldset>
        <legend className="sr-only">Choose a launch tier</legend>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {TIER_CARDS.map((tier) => {
            const service = priceBySlug.get(tier.slug);
            const isSelected = selected === tier.slug;
            return (
              <button
                key={tier.slug}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => onSelect(tier.slug)}
                className={cn(
                  "group relative flex flex-col rounded-[var(--radius-card)] p-5 text-left",
                  "transition-[border-color,background-color,box-shadow] duration-[var(--motion-duration-fast)]",
                  "[transition-timing-function:var(--motion-ease-out)]",
                  "outline-none focus-visible:shadow-[var(--shadow-focus-ring)]",
                  isSelected
                    ? "border-2 border-[var(--color-accent-teal-deep)] bg-[oklch(0.70_0.06_168_/_0.08)]"
                    : "border border-[var(--color-border)] bg-[var(--color-panel)] hover:border-[var(--color-accent-teal-soft)]",
                )}
              >
                {/* Selected check, top-right */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute right-4 top-4 flex size-6 items-center justify-center rounded-[var(--radius-pill)]",
                    "transition-opacity duration-[var(--motion-duration-fast)]",
                    isSelected
                      ? "bg-[var(--color-accent-teal-deep)] opacity-100"
                      : "opacity-0",
                  )}
                >
                  <Check
                    className="size-3.5 text-[var(--color-cream-text)]"
                    strokeWidth={2.5}
                  />
                </span>

                <h3 className="pr-8 font-heading text-[var(--font-size-title)] font-semibold leading-[var(--line-height-title)] text-[var(--color-text)]">
                  {tier.name}
                </h3>
                {service ? (
                  <p className="mt-1 font-sans text-[var(--font-size-label)] font-semibold tracking-[var(--letter-spacing-label)] text-[var(--color-text-muted)]">
                    {formatPriceRange(service)}
                  </p>
                ) : null}

                <ul className="mt-4 flex flex-col gap-2">
                  {tier.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex gap-2 text-sm leading-[var(--line-height-body)] text-[var(--color-text)]"
                    >
                      <Check
                        aria-hidden="true"
                        className="mt-1 size-3.5 shrink-0 text-[var(--color-accent-teal-deep)]"
                        strokeWidth={2.5}
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Retainer-only informational note (not an error). */}
      {selected === "retainer" ? (
        <p className="mt-4 rounded-[var(--radius-sm)] bg-[var(--color-panel-sunken)] px-4 py-3 text-sm leading-[var(--line-height-body)] text-[var(--color-text-muted)]">
          The monitoring retainer pairs with a launch tier. If you already have a
          token deployed, we can still set up monitoring. Continue and tell us in
          the notes.
        </p>
      ) : null}
    </div>
  );
}
