import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export function CtaStrip() {
  return (
    <section className="w-full border-y border-[var(--color-border)] bg-[var(--color-panel)] py-[clamp(2.5rem,4vw,4rem)]">
      <Container className="flex flex-col items-center text-center">
        <h2 className="max-w-[20ch] font-heading text-[clamp(1.6rem,2.6vw,2.4rem)] font-semibold leading-[1.14] tracking-[-0.005em] text-[var(--color-text)] text-balance">
          Ready to see which tier fits your launch?
        </h2>
        <p className="mt-[var(--space-sm)] max-w-[58ch] font-sans text-[var(--font-size-body-lead)] leading-[var(--line-height-body-lead)] text-[var(--color-text-muted)]">
          Every tier includes the contract protections and source verification
          described here. Choose the level of launch support that matches your
          situation.
        </p>
        <div className="mt-[var(--space-md)] flex flex-col items-center gap-[var(--space-sm)] sm:flex-row">
          <Button render={<Link href="/pricing" />} nativeButton={false}>
            See pricing and choose your tier
          </Button>
          <Link
            href="/demo"
            className="underline-draw font-sans text-sm font-medium text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-text)]"
          >
            Or watch the anti-bot demo first
          </Link>
        </div>
      </Container>
    </section>
  );
}
