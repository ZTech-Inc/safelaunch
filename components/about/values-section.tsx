import { Container } from "@/components/ui/container";

/**
 * Section 5: Values.
 * Three short cards (name + two sentences), no icons. Honey value names on the
 * warm-dark raised card, cream body. data-motion hooks for the Phase 4.5
 * staggered reveal; cards are fully legible without motion.
 */
const values = [
  {
    name: "Proof before promise",
    body: "A token is not safe because we say it is. It is safe because the dangerous parts were never built in, and we hand the founder a page anyone can check on the explorer themselves.",
  },
  {
    name: "Plain language is a safety feature",
    body: "A founder who does not understand her own contract cannot defend herself when something goes wrong. So we remove the complexity first, then explain in plain words exactly what remains.",
  },
  {
    name: "The founder is not the enemy",
    body: "Almost everyone who ends up in trouble was careful, not malicious; they just launched without knowing what to look for. We treat every founder as someone trying to do right by their community, because that is almost always the truth.",
  },
];

export function ValuesSection() {
  return (
    <section className="py-[clamp(3.5rem,7vw,6rem)]">
      <Container>
        <header className="max-w-[40rem]">
          <h2 className="text-balance font-heading text-[length:var(--font-size-headline)] font-semibold leading-[var(--line-height-headline)] tracking-[var(--letter-spacing-headline)] text-[var(--color-cream-text)]">
            How we operate
          </h2>
        </header>

        <ul
          role="list"
          data-motion="about-values"
          className="mt-[var(--space-lg)] grid grid-cols-1 gap-[var(--space-md)] md:grid-cols-3"
        >
          {values.map((value) => (
            <li
              key={value.name}
              data-motion="about-value-card"
              className="hover-lift flex h-full flex-col rounded-[var(--radius-card)] bg-[var(--color-ground-dark-raised)] p-[clamp(1.5rem,2.4vw,2.5rem)]"
            >
              <h3 className="text-balance font-heading text-[length:var(--font-size-title)] font-semibold leading-[var(--line-height-title)] text-[var(--color-honey)]">
                {value.name}
              </h3>
              <p className="mt-[var(--space-sm)] text-pretty font-sans text-[length:var(--font-size-body)] leading-[var(--line-height-body)] text-[var(--color-cream-text)]/95">
                {value.body}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
