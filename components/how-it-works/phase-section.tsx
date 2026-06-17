import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type PhaseSectionProps = {
  /** Two-digit step label, e.g. "01". */
  step: string;
  /** Stable anchor id for deep-linking, e.g. "contract-architecture". */
  anchorId: string;
  heading: string;
  /** Body paragraphs (plain strings or ReactNode with inline <code>). */
  paragraphs: ReactNode[];
  /** The inline SVG diagram for this phase. */
  diagram: ReactNode;
  /** Optional content under the diagram (e.g. the anti-bot legend). */
  diagramAside?: ReactNode;
  /** When true, diagram sits left (5) and prose right (7) at wide. */
  diagramFirst?: boolean;
};

export function PhaseSection({
  step,
  anchorId,
  heading,
  paragraphs,
  diagram,
  diagramAside,
  diagramFirst = false,
}: PhaseSectionProps) {
  const prose = (
    <div className={cn("lg:col-span-7", diagramFirst ? "lg:order-2" : "lg:order-1")}>
      {/* step number medallion + eyebrow */}
      <div className="flex items-center gap-[var(--space-sm)]">
        <span
          aria-hidden="true"
          className="flex size-12 shrink-0 items-center justify-center rounded-[var(--radius-hero)] bg-[var(--color-honey)] font-heading text-xl font-semibold text-[var(--color-ground-dark)] sm:size-14 sm:text-2xl"
        >
          {step}
        </span>
        <span className="font-sans text-[0.8125rem] font-semibold uppercase tracking-[0.04em] text-[var(--color-honey-text)]">
          {`Phase ${Number(step)}`}
        </span>
      </div>

      <h2
        id={anchorId}
        className="mt-[var(--space-sm)] scroll-mt-24 font-heading text-[clamp(1.9rem,3.4vw,3rem)] font-semibold leading-[1.12] tracking-[-0.005em] text-[var(--color-text)] text-pretty"
      >
        {heading}
      </h2>

      <div className="mt-[var(--space-sm)] flex max-w-[68ch] flex-col gap-[var(--space-sm)]">
        {paragraphs.map((p, i) => (
          <p
            key={i}
            className="font-sans text-[var(--font-size-body)] leading-[var(--line-height-body)] text-[var(--color-text)] [&_code]:rounded-[var(--radius-floor)] [&_code]:bg-[var(--color-panel-sunken)] [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[0.875rem] [&_code]:text-[var(--color-text)] [&_code]:[overflow-wrap:anywhere]"
          >
            {p}
          </p>
        ))}
      </div>
    </div>
  );

  const figure = (
    <div className={cn("lg:col-span-5", diagramFirst ? "lg:order-1" : "lg:order-2")}>
      {/* the diagram sits in a warm panel so it reads as an integrated plate */}
      <figure className="lg:sticky lg:top-24">
        <div className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-panel)] p-[clamp(1rem,2.2vw,1.75rem)] shadow-[var(--shadow-resting-soft)]">
          {diagram}
          {diagramAside ? (
            <div className="mt-[var(--space-sm)] border-t border-[var(--color-border)] pt-[var(--space-sm)]">
              {diagramAside}
            </div>
          ) : null}
        </div>
      </figure>
    </div>
  );

  return (
    <section className="grid grid-cols-1 items-start gap-[var(--space-md)] gap-y-[var(--space-md)] lg:grid-cols-12 lg:gap-x-[var(--space-lg)]">
      {prose}
      {figure}
    </section>
  );
}
