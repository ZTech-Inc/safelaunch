import type { Service } from "@/lib/data/types";
import { cn } from "@/lib/utils";
import { CheckMark } from "./check-icons";
import { priceRange } from "./pricing-data";

/**
 * The recurring retainer block, set below the three launch tiers and separated
 * by a generous gap and a soft warm hairline. Two columns at desktop
 * (description and features left, recurring price and a quiet CTA right), single
 * column on mobile. Stays on the page-light ground, no dark-panel treatment.
 */
export function RetainerSection({ service }: { service: Service }) {
  return (
    <div className="border-t border-[var(--color-border)] pt-[var(--space-lg)]">
      <div
        className={cn(
          "grid grid-cols-1 gap-[var(--space-lg)] lg:grid-cols-[1.4fr_1fr] lg:items-start",
        )}
      >
        <div>
          <p className="text-[var(--font-size-label)] font-semibold tracking-[0.04em] text-[var(--color-honey-text)]">
            Add-on, any tier
          </p>
          <h2 className="mt-2 font-heading text-[var(--font-size-title)] font-semibold leading-[var(--line-height-title)] text-[var(--color-text)]">
            {service.name}
          </h2>
          <p className="mt-2 max-w-[52ch] text-[var(--color-text-muted)]">
            {service.tagline} Most Guarded Launch and Fair Launch clients add the
            retainer after their launch, so the proof page stays live and the
            lock stays watched.
          </p>

          <ul className="mt-[var(--space-md)] grid grid-cols-1 gap-3 sm:grid-cols-2">
            {service.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5">
                <CheckMark className="mt-0.5" />
                <span className="text-[0.95rem] leading-snug text-[var(--color-text)]">
                  {feature}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <aside
          className={cn(
            "flex flex-col gap-4 rounded-[var(--radius-card)]",
            "bg-[var(--color-panel)] p-[clamp(1.5rem,2.4vw,2.5rem)]",
            "border border-[var(--color-border)] shadow-[var(--shadow-resting-soft)]",
          )}
        >
          <div>
            <p className="font-heading text-[clamp(1.6rem,2.4vw,1.9rem)] font-semibold leading-[1.1] text-[var(--color-text)] [font-variant-numeric:tabular-nums]">
              {priceRange(service)}
            </p>
            <p className="mt-1 text-[0.95rem] text-[var(--color-text-muted)]">
              Pricing by tier, no surprises.
            </p>
          </div>
          <ul className="flex flex-col gap-1.5 text-[0.9rem] text-[var(--color-text-muted)]">
            <li>$99 / mo on Verified Token: verify page and link upkeep</li>
            <li>$149 / mo on Fair Launch: adds lock monitoring</li>
            <li>$199 / mo on Guarded Launch: adds the monthly sniper report</li>
          </ul>
          <a
            href="#contact"
            className={cn(
              "inline-flex w-full items-center justify-center rounded-[var(--radius-pill)]",
              "border border-[var(--color-border)] bg-transparent px-6 py-4",
              "text-sm font-semibold text-[var(--color-text)]",
              "transition-colors duration-[var(--motion-duration-fast)]",
              "hover:border-[var(--color-accent-teal)] hover:text-[var(--color-accent-teal)]",
              "outline-none focus-visible:shadow-[var(--shadow-focus-ring)]",
            )}
          >
            Talk to us about retainer pricing
          </a>
        </aside>
      </div>
    </div>
  );
}
