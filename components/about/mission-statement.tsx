import { Container } from "@/components/ui/container";

/**
 * Section 1: Mission statement.
 * A single Petrona display sentence that makes the founder feel seen, with a
 * one-line kicker below. Centered, capped at ~720px, generous vertical air.
 */
export function MissionStatement() {
  return (
    <section className="pt-[clamp(4.5rem,9vw,8rem)] pb-[clamp(3rem,6vw,5rem)]">
      <Container>
        <div className="mx-auto flex max-w-[46rem] flex-col items-center text-center">
          <p className="font-sans text-[var(--font-size-label)] font-semibold uppercase tracking-[var(--letter-spacing-label)] text-[var(--color-accent-teal-soft)]">
            Sentinel Forge
          </p>
          <h1 className="mt-[var(--space-sm)] text-balance font-heading text-[length:var(--font-size-display)] font-semibold leading-[var(--line-height-display)] tracking-[var(--letter-spacing-display)] text-[var(--color-cream-text)]">
            We watched too many honest founders lose everything in the first eight minutes.
          </h1>
          <p className="mt-[var(--space-md)] max-w-[34rem] text-pretty font-sans text-[length:var(--font-size-body-lead)] leading-[var(--line-height-body-lead)] text-[var(--color-cream-text-muted)]">
            A small studio. No buzzwords. A record anyone can inspect.
          </p>
        </div>
      </Container>
    </section>
  );
}
