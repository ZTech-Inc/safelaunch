import { ExternalLink, CheckCircle2 } from "lucide-react";
import type { Token } from "@/lib/data";
import { CountdownTimer } from "./CountdownTimer";
import { SignatureSeal } from "./signature-seal";
import { ShieldAssemblyMotion } from "./ShieldAssemblyMotion";
import { VerdictDotRing } from "./VerdictDotRing";

type VerdictItem = { text: string; ok: boolean };

type VerdictPanelProps = {
  token: Token;
  /** Verdict lines, each flagged confirmed (ok) or pending. */
  verdictLines: VerdictItem[];
  /** True when every check passed (the designed, all-clear state). */
  allClear: boolean;
  /** Formatted unlock date used as the countdown's static fallback. */
  unlockFallback: string;
};

/**
 * The signature dark verdict island. Light-first page, but this strip is a warm
 * clay sanctuary where the proof seats. The structure here is the motion
 * contract for Phase 4.5: the data-motion attributes and the ShieldSeal's named
 * SVG ids are the GSAP attachment points. The craft pass renders the seated,
 * resolved state; the motion layer re-drives it.
 */
export function VerdictPanel({
  token,
  verdictLines,
  allClear,
  unlockFallback,
}: VerdictPanelProps) {
  const heading = allClear
    ? `${token.name} is verified safe.`
    : `${token.name}: verification in progress.`;

  return (
    <div
      data-theme="dark"
      className="w-full bg-[var(--color-ground-dark)] py-[clamp(4rem,7vw,7rem)]"
    >
      <div className="mx-auto max-w-[680px] px-6 text-center">
        {/* Shield assembly wrapper, GSAP target. Relative so the absolutely
            positioned motion driver and dot-ring delight anchor to it. */}
        <div
          data-motion="shield-assembly"
          className="relative mx-auto mb-8 flex w-[120px] justify-center"
        >
          <SignatureSeal state={allClear ? "verified" : "partial"} />
          {/* The GSAP timeline driver (re-drives the seated SVG under
              no-preference, collapses to seated under reduced motion). */}
          <ShieldAssemblyMotion allClear={allClear} />
          {/* The dot-ring delight, all-clear only; fires on timeline complete. */}
          {allClear ? <VerdictDotRing /> : null}
        </div>

        {/* Verdict heading */}
        <h1
          data-motion="verdict-heading"
          className="mb-4 font-heading text-[length:var(--font-size-headline)] font-semibold leading-[var(--line-height-headline)] tracking-[var(--letter-spacing-headline)] text-[var(--color-cream-text)]"
        >
          {heading}
        </h1>

        {/* Sub-line, the reassuring promise */}
        <p className="mx-auto mb-8 max-w-[52ch] text-[length:var(--font-size-body)] leading-[var(--line-height-body)] text-[var(--color-cream-text-muted)]">
          {allClear
            ? "All safety checks passed. Every line of this proof is yours to verify on the explorer."
            : "Not every step is complete yet. The checks below show exactly what is confirmed and what is still pending. Nothing here is a danger sign."}
        </p>

        {/* Verdict items: the full 8-check safety audit. Each confirmed check
            carries a teal tick; a pending step carries an honest honey dash,
            never a green check on unfinished work. The word "confirmed" or
            "pending" rides along for screen readers so state is not colour-only. */}
        <ul
          data-motion="verdict-items"
          className="mx-auto inline-flex flex-col items-start gap-2.5"
        >
          {verdictLines.map((item) => (
            <li
              key={item.text}
              className="flex items-center gap-2.5 text-[length:var(--font-size-body)] text-[var(--color-cream-text)]"
            >
              {item.ok ? (
                <CheckCircle2
                  className="size-5 shrink-0 text-[var(--color-accent-teal-soft)]"
                  aria-hidden="true"
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="flex size-5 shrink-0 items-center justify-center rounded-full"
                  style={{ backgroundColor: "var(--color-honey)" }}
                >
                  <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                    <path
                      d="M3 6 H9"
                      stroke="var(--color-ground-dark)"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              )}
              <span>
                {item.text}
                <span className="sr-only">{item.ok ? ", confirmed" : ", pending"}</span>
              </span>
            </li>
          ))}
        </ul>

        {/* Countdown timer */}
        <div
          data-motion="verdict-countdown"
          className="mt-8 flex flex-col items-center gap-1.5"
        >
          <span className="text-[length:var(--font-size-label)] font-semibold uppercase tracking-[var(--letter-spacing-label)] text-[var(--color-cream-text-muted)]">
            Liquidity unlocks in
          </span>
          <CountdownTimer
            targetDate={token.lpUnlockDate}
            fallbackLabel={unlockFallback}
            className="font-mono text-[length:var(--font-size-body-lead)] font-medium text-[var(--color-accent-teal-soft)]"
          />
        </div>

        {/* Etherscan link */}
        <a
          href={token.explorerUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-motion="verdict-etherscan"
          className="underline-draw mt-7 inline-flex items-center gap-1.5 rounded-[var(--radius-floor)] text-[length:var(--font-size-body)] font-medium text-[var(--color-accent-teal-soft)] outline-none focus-visible:shadow-[var(--shadow-focus-ring)]"
        >
          View the contract on Etherscan
          <ExternalLink className="size-[0.95em]" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
