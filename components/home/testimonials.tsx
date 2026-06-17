import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getAdapter } from "@/lib/data";
import type { Testimonial, Chain } from "@/lib/data";
import { ShieldMark } from "@/components/home/shield-seal";

const VERIFY_TOKEN = "0xA3f4B1c9e27dD8F0a1bC3E5d6F7A8B9C0D2E3F4";
const VERIFY_HREF = `/verify/${VERIFY_TOKEN}`;
const VERIFY_DISPLAY = `safelaunch.io/verify/${VERIFY_TOKEN}`;

const chainLabel: Record<Chain, string> = {
  ETH: "Ethereum",
  BSC: "BNB Smart Chain",
  SOL: "Solana",
};

function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <figure className="hover-lift flex h-full snap-start flex-col rounded-[var(--radius-card)] border border-[var(--color-border-dark)] bg-[var(--color-ground-dark-raised)] p-[clamp(1.5rem,2.4vw,2.25rem)]">
      <blockquote className="font-sans text-[1.0625rem] leading-[1.6] text-[var(--color-cream-text)]">
        {t.quote}
      </blockquote>
      <figcaption className="mt-[var(--space-md)] flex flex-col gap-[var(--space-xs)] border-t border-[var(--color-border-dark)] pt-[var(--space-sm)]">
        <div>
          <span className="block font-heading text-[1.1875rem] font-semibold leading-tight text-[var(--color-cream-text)]">
            {t.authorName}
          </span>
          <span className="block font-sans text-[0.875rem] text-[var(--color-cream-text-muted)]">
            {t.authorRole}, {t.tokenName} on {chainLabel[t.chain]}
          </span>
        </div>
        <p className="font-sans text-[0.8125rem] leading-[1.5] text-[var(--color-accent-teal-soft)]">
          {t.outcome}
        </p>
      </figcaption>
    </figure>
  );
}

export async function Testimonials() {
  const testimonials = await getAdapter().listTestimonials();

  return (
    <section
      aria-labelledby="proof-heading"
      className="mx-auto w-full max-w-[1280px] px-[clamp(1.25rem,5vw,3rem)] py-[clamp(2.5rem,5vw,4.5rem)]"
    >
      <div className="max-w-[50ch]">
        <h2
          id="proof-heading"
          className="font-heading font-semibold text-[var(--color-cream-text)]"
          style={{
            fontSize: "var(--font-size-headline)",
            lineHeight: "var(--line-height-headline)",
            letterSpacing: "var(--letter-spacing-headline)",
            textWrap: "balance",
          }}
        >
          Founders who were scared too, and the proof they handed their communities.
        </h2>
      </div>

      {/* Wide: three across. Narrow: a CSS scroll-snap row, one card at a time,
          no carousel JS. */}
      <ul className="mt-[var(--space-lg)] grid auto-cols-[88%] grid-flow-col gap-[var(--space-sm)] overflow-x-auto pb-[var(--space-2xs)] [scroll-snap-type:x_mandatory] [-webkit-overflow-scrolling:touch] sm:auto-cols-auto sm:grid-flow-row sm:grid-cols-3 sm:overflow-visible">
        {testimonials.map((t) => (
          <li key={t.id} className="h-full">
            <TestimonialCard t={t} />
          </li>
        ))}
      </ul>

      {/* Decorative scroll indicator dots (mobile only, non-interactive). */}
      <div className="mt-[var(--space-sm)] flex justify-center gap-2 sm:hidden" aria-hidden="true">
        {testimonials.map((t, i) => (
          <span
            key={t.id}
            className="h-2 w-2 rounded-full"
            style={{
              backgroundColor:
                i === 0
                  ? "var(--color-accent-teal-soft)"
                  : "var(--color-cream-text-muted)",
              opacity: i === 0 ? 1 : 0.4,
            }}
          />
        ))}
      </div>

      {/* The real trust anchor: a live, inspectable verification page. */}
      <div className="mt-[var(--space-lg)] flex flex-col gap-[var(--space-md)] rounded-[var(--radius-card)] border border-[var(--color-border-dark)] bg-[var(--color-ground-dark-sunken)] p-[clamp(1.5rem,2.4vw,2.25rem)] sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-[var(--space-sm)]">
          <ShieldMark className="h-12 w-11 shrink-0" />
          <div className="min-w-0">
            <p className="font-sans text-[var(--font-size-label)] font-semibold uppercase tracking-[var(--letter-spacing-label)] text-[var(--color-accent-teal-soft)]">
              See a real verification page
            </p>
            <p className="mt-1 truncate font-mono text-[var(--font-size-mono)] text-[var(--color-cream-text)]">
              {VERIFY_DISPLAY}
            </p>
          </div>
        </div>
        <Link
          href={VERIFY_HREF}
          className="press-scale inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-[var(--radius-pill)] border border-[var(--color-border-dark)] px-7 py-3.5 font-sans text-sm font-semibold text-[var(--color-cream-text)] hover:border-[var(--color-accent-teal)] hover:text-[var(--color-accent-teal)] sm:self-auto"
        >
          Open verification
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

// Loading state: skeleton cards matching the real card height, warm shimmer
// (hue ~60, never cold). Shown via the page's Suspense boundary while the
// adapter resolves. Reduced-motion shows a static muted card (see globals).
export function TestimonialsSkeleton() {
  return (
    <section
      aria-hidden="true"
      className="mx-auto w-full max-w-[1280px] px-[clamp(1.25rem,5vw,3rem)] py-[clamp(2.5rem,5vw,4.5rem)]"
    >
      <div className="h-[2.5rem] w-[min(50ch,100%)] rounded-[var(--radius-sm)] bg-[var(--color-ground-dark-raised)]" />
      <ul className="mt-[var(--space-lg)] grid grid-cols-1 gap-[var(--space-sm)] sm:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <li
            key={i}
            className="home-shimmer flex min-h-[18rem] flex-col gap-3 rounded-[var(--radius-card)] border border-[var(--color-border-dark)] bg-[var(--color-ground-dark-raised)] p-[clamp(1.5rem,2.4vw,2.25rem)]"
          >
            <div className="h-3 w-[92%] rounded-full bg-[var(--color-ground-dark-sunken)]" />
            <div className="h-3 w-[84%] rounded-full bg-[var(--color-ground-dark-sunken)]" />
            <div className="h-3 w-[88%] rounded-full bg-[var(--color-ground-dark-sunken)]" />
            <div className="mt-auto h-4 w-[55%] rounded-full bg-[var(--color-ground-dark-sunken)]" />
          </li>
        ))}
      </ul>
    </section>
  );
}
