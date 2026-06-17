import Link from "next/link";

import { Container } from "@/components/ui/container";

/**
 * Section 6: CTA.
 * Centered, ~600px column on the warm-dark ground. Primary pill routes the
 * now-convinced founder to /start; a quieter ghost link offers the depth route.
 * The pill is a styled Link (a real anchor) using the project's primary-button
 * token classes, matching the NavBar idiom, so this stays a server component.
 */
export function AboutCta() {
  return (
    <section className="py-[clamp(4rem,8vw,7rem)]">
      <Container>
        <div className="mx-auto flex max-w-[38rem] flex-col items-center text-center">
          <h2 className="text-balance font-heading text-[length:var(--font-size-headline)] font-semibold leading-[var(--line-height-headline)] tracking-[var(--letter-spacing-headline)] text-[var(--color-cream-text)]">
            Ready to launch safely?
          </h2>
          <p className="mt-[var(--space-sm)] max-w-[30rem] text-pretty font-sans text-[length:var(--font-size-body-lead)] leading-[var(--line-height-body-lead)] text-[var(--color-cream-text-muted)]">
            We have launched 143 tokens without a single rug. Start yours, and get a
            page your community can check for themselves.
          </p>
          <div className="mt-[var(--space-md)] flex flex-col items-center gap-[var(--space-sm)]">
            <Link
              href="/start"
              className="inline-flex h-14 items-center justify-center rounded-[var(--radius-pill)] bg-[var(--color-accent-teal-deep)] px-10 py-4 font-sans text-base font-semibold text-[var(--color-cream-text)] outline-none transition-[background-color,color,transform] duration-[var(--motion-duration-fast)] [transition-timing-function:var(--motion-ease-out)] hover:-translate-y-0.5 hover:bg-[var(--color-accent-teal)] hover:text-[var(--color-ground-dark)] focus-visible:shadow-[var(--shadow-focus-ring)] active:translate-y-0"
            >
              Start my launch
            </Link>
            <Link
              href="/how-it-works"
              className="underline-draw font-sans text-[length:var(--font-size-label)] font-semibold uppercase tracking-[var(--letter-spacing-label)] text-[var(--color-cream-text-muted)] transition-colors hover:text-[var(--color-cream-text)]"
            >
              See how it works first
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
