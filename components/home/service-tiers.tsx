import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Service } from "@/lib/data";

const PRICE = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

// Per-tier CTA copy and button voice, keyed off the slug (brief Content).
const tierCta: Record<
  Service["slug"],
  { label: string; variant: "primary" | "secondary" }
> = {
  basic: { label: "Start with Basic", variant: "secondary" },
  standard: { label: "Start a Fair Launch", variant: "primary" },
  premium: { label: "Get the Guarded Launch", variant: "primary" },
  retainer: { label: "Talk to launch-ops", variant: "primary" },
};

function priceRange(s: Service) {
  if (s.priceMin === s.priceMax) return PRICE.format(s.priceMin);
  return `${PRICE.format(s.priceMin)} to ${PRICE.format(s.priceMax)}`;
}

function TierCard({ service }: { service: Service }) {
  const cta = tierCta[service.slug];
  const recommended = service.isHighlighted;

  return (
    <article
      className="hover-lift flex h-full flex-col rounded-[var(--radius-card)] border bg-[var(--color-ground-dark-raised)] p-[clamp(1.5rem,2.4vw,2.5rem)]"
      style={{
        borderColor: recommended
          ? "var(--color-accent-teal)"
          : "var(--color-border-dark)",
        boxShadow: recommended ? "var(--shadow-raised)" : "var(--shadow-resting-soft)",
      }}
    >
      <header className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <h3 className="font-heading text-[var(--font-size-title)] font-semibold leading-[var(--line-height-title)] text-[var(--color-cream-text)]">
          {service.name}
        </h3>
        {recommended ? (
          <span className="shrink-0 rounded-[var(--radius-pill)] bg-[var(--color-accent-teal-deep)] px-3 py-1 font-sans text-[0.6875rem] font-semibold uppercase tracking-[var(--letter-spacing-label)] text-[var(--color-cream-text)]">
            Recommended
          </span>
        ) : null}
      </header>

      <p
        className="mt-[var(--space-xs)] font-heading font-semibold text-[var(--color-cream-text)]"
        style={{
          fontSize: "var(--font-size-headline)",
          lineHeight: "var(--line-height-headline)",
          letterSpacing: "var(--letter-spacing-headline)",
        }}
      >
        {priceRange(service)}
        {service.priceIsMonthly ? (
          <span className="font-sans text-[var(--font-size-label)] font-semibold uppercase tracking-[var(--letter-spacing-label)] text-[var(--color-cream-text-muted)]">
            {" "}
            / month
          </span>
        ) : null}
      </p>

      <p className="mt-[var(--space-xs)] font-sans text-[0.9375rem] leading-[1.55] text-[var(--color-cream-text-muted)]">
        {service.tagline}
      </p>

      <ul className="mt-[var(--space-sm)] flex flex-1 flex-col gap-[var(--space-xs)]">
        {service.features.map((feature) => (
          <li key={feature} className="flex gap-[var(--space-2xs)]">
            <Check
              className="mt-1 size-[1.05rem] shrink-0 text-[var(--color-accent-teal-soft)]"
              aria-hidden="true"
              strokeWidth={2.5}
            />
            <span className="font-sans text-[0.9375rem] leading-[1.5] text-[var(--color-cream-text)]">
              {feature}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-[var(--space-md)]">
        <Button
          render={<Link href="/start" />}
          nativeButton={false}
          variant={cta.variant}
          className="w-full"
        >
          {cta.label}
        </Button>
      </div>
    </article>
  );
}

export function ServiceTiers({ services }: { services: Service[] }) {
  // Home shows the three core tiers; the retainer is footer-only per the brief.
  const tiers = services.filter((s) => s.slug !== "retainer");

  return (
    <section
      aria-labelledby="tiers-heading"
      className="mx-auto w-full max-w-[1280px] px-[clamp(1.25rem,5vw,3rem)] py-[clamp(2.5rem,5vw,4.5rem)]"
    >
      <div className="max-w-[46ch]">
        <h2
          id="tiers-heading"
          className="font-heading font-semibold text-[var(--color-cream-text)]"
          style={{
            fontSize: "var(--font-size-headline)",
            lineHeight: "var(--line-height-headline)",
            letterSpacing: "var(--letter-spacing-headline)",
            textWrap: "balance",
          }}
        >
          Pick the protection that fits your launch.
        </h2>
        <p className="mt-[var(--space-sm)] font-sans text-[var(--font-size-body)] leading-[var(--line-height-body)] text-[var(--color-cream-text-muted)]">
          Every tier ships a hardened contract and a public proof page. The higher
          tiers add anti-bot protection, a locked liquidity date, and a record of
          every sniper caught at launch.
        </p>
      </div>

      {/* Single column on phones, three across from tablet up. Avoids an
          orphaned third card at the 2-column tablet width. */}
      <div className="mt-[var(--space-lg)] grid grid-cols-1 gap-[var(--space-sm)] md:grid-cols-3">
        {tiers.map((service) => (
          <TierCard key={service.id} service={service} />
        ))}
      </div>
    </section>
  );
}
