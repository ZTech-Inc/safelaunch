"use client";

import Link from "next/link";
import { LazyMotion, domAnimation, m, useReducedMotion } from "framer-motion";
import type { Service } from "@/lib/data/types";
import { cn } from "@/lib/utils";
import { CheckMark } from "./check-icons";
import { ctaLabel, deliveryLabel, priceRange, startHref } from "./pricing-data";

interface PricingTiersProps {
  /** BASIC, STANDARD, PREMIUM in ascending order (retainer excluded). */
  tiers: Service[];
}

const EASE_OUT_QUART = [0.25, 1, 0.3, 1] as const;

/**
 * The three launch-tier cards. STANDARD is the highlighted, most-common choice:
 * a green-teal border, a slightly stronger lift, and a "Most common choice"
 * badge. All three share identical internal structure so the hierarchy reads
 * without the layout turning chaotic. On mobile the cards stack with STANDARD
 * first; on desktop they sit left-to-right in price order.
 */
export function PricingTiers({ tiers }: PricingTiersProps) {
  const reduce = useReducedMotion();

  return (
    <LazyMotion features={domAnimation} strict>
      <ul
        className={cn(
          "grid grid-cols-1 items-stretch md:grid-cols-3",
          "gap-[clamp(1.5rem,2.4vw,2.5rem)]",
        )}
      >
        {tiers.map((tier, i) => {
          const highlighted = tier.isHighlighted;
          return (
            <m.li
              key={tier.id}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.2,
                ease: EASE_OUT_QUART,
                delay: reduce ? 0 : i * 0.08,
              }}
              className={cn(
                // STANDARD comes first on the single-column mobile stack.
                highlighted && "order-first md:order-none",
              )}
            >
              <TierCard service={tier} highlighted={highlighted} />
            </m.li>
          );
        })}
      </ul>
    </LazyMotion>
  );
}

function TierCard({
  service,
  highlighted,
}: {
  service: Service;
  highlighted: boolean;
}) {
  return (
    <article
      className={cn(
        "hover-lift relative flex h-full flex-col",
        "rounded-[var(--radius-card)] bg-[var(--color-panel)]",
        "px-[clamp(1.5rem,2.4vw,2.5rem)] pb-[clamp(1.5rem,2.4vw,2.5rem)]",
        highlighted
          ? // Elevated: green-teal border, a slightly stronger resting lift, and
            // extra top room so the badge clears the tier name.
            "border-2 border-[var(--color-accent-teal)] shadow-[var(--shadow-raised)] pt-[calc(clamp(1.5rem,2.4vw,2.5rem)+1rem)] md:-mt-3 md:mb-3"
          : "border border-[var(--color-border)] shadow-[var(--shadow-resting-soft)] pt-[clamp(1.5rem,2.4vw,2.5rem)]",
      )}
    >
      {highlighted && (
        <span
          className={cn(
            "absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap",
            "rounded-[var(--radius-pill)] bg-[var(--color-accent-teal-soft)]",
            "px-3.5 py-1 text-[var(--font-size-label)] font-semibold tracking-[0.04em]",
            "text-[var(--color-ground-dark)] shadow-[var(--shadow-resting-soft)]",
          )}
        >
          Most common choice
        </span>
      )}

      <header className="flex flex-col gap-2">
        <h3 className="font-heading text-[var(--font-size-title)] font-semibold leading-[var(--line-height-title)] text-[var(--color-text)]">
          {service.name}
        </h3>
        <p className="font-heading text-[clamp(1.6rem,2.4vw,1.9rem)] font-semibold leading-[1.1] text-[var(--color-text)] [font-variant-numeric:tabular-nums]">
          {priceRange(service)}
        </p>
        <p className="text-[0.95rem] leading-snug text-[var(--color-text-muted)]">
          {service.tagline}
        </p>
      </header>

      <hr className="my-[var(--space-sm)] border-0 border-t border-[var(--color-border)]" />

      <ul className="flex flex-1 flex-col gap-3">
        {service.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5">
            <CheckMark className="mt-0.5" />
            <span className="text-[0.95rem] leading-snug text-[var(--color-text)]">
              {feature}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-[var(--space-md)] flex flex-col gap-3">
        <p className="text-[var(--font-size-label)] font-semibold tracking-[0.04em] text-[var(--color-text-muted)]">
          Delivery: {deliveryLabel(service)}
        </p>
        <Link
          href={startHref(service.slug)}
          className={cn(
            "hover-lift inline-flex w-full items-center justify-center",
            "rounded-[var(--radius-pill)] px-6 py-4 text-sm font-semibold",
            "outline-none focus-visible:shadow-[var(--shadow-focus-ring)]",
            highlighted
              ? // Elevated secondary treatment: honey fill, dark label.
                "bg-[var(--color-honey)] text-[var(--color-ground-dark)] hover:bg-[var(--color-honey-deep)]"
              : "bg-[var(--color-accent-teal-deep)] text-[var(--color-cream-text)] hover:bg-[var(--color-accent-teal)] hover:text-[var(--color-ground-dark)]",
          )}
        >
          {ctaLabel(service.slug)}
        </Link>
      </div>
    </article>
  );
}
