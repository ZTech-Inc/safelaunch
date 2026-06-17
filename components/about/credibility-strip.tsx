import { Container } from "@/components/ui/container";

/**
 * Section 4: Credibility strip.
 * Full-bleed sunken-dark band, four large honey numbers with labels.
 * Structural markup for Phase 4.5 CountUp: data-motion="about-stats" on the
 * container, a stable id on each counting number span. Numbers render at their
 * final values so the strip is correct before motion and under reduced-motion.
 */
type Stat = {
  id: string;
  value: string;
  suffix?: string;
  label: string;
};

const stats: Stat[] = [
  { id: "stat-tokens", value: "143", label: "Tokens launched" },
  { id: "stat-eth", value: "4,820", suffix: " ETH", label: "Worth of LP protected" },
  { id: "stat-snipers", value: "2,847", label: "Sniper wallets blocked" },
  { id: "stat-rugs", value: "0", label: "Rugs in our history" },
];

export function CredibilityStrip() {
  return (
    <section className="bg-[var(--color-ground-dark-sunken)] py-[clamp(4rem,7vw,7rem)]">
      <Container>
        <h2 className="sr-only">Our record</h2>
        <dl
          data-motion="about-stats"
          className="grid grid-cols-2 gap-x-[var(--space-md)] gap-y-[var(--space-lg)] lg:grid-cols-4"
        >
          {stats.map((stat) => (
            <div key={stat.id} className="flex flex-col items-center text-center">
              <dd className="font-heading text-[length:var(--font-size-headline)] font-semibold leading-[var(--line-height-headline)] tracking-[var(--letter-spacing-headline)] text-[var(--color-honey)] [font-variant-numeric:tabular-nums]">
                <span id={stat.id}>{stat.value}</span>
                {stat.suffix ? <span>{stat.suffix}</span> : null}
              </dd>
              <dt className="mt-[var(--space-2xs)] max-w-[12rem] font-sans text-[length:var(--font-size-label)] font-semibold uppercase tracking-[var(--letter-spacing-label)] text-[var(--color-cream-text-muted)]">
                {stat.label}
              </dt>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
