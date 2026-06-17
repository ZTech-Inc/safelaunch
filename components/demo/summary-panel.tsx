"use client";

import Link from "next/link";
import { m, useReducedMotion } from "framer-motion";
import { ShieldCheck, TriangleAlert } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { AntiBotMode, RunTotals } from "./simulation-data";
import {
  PROTECTION_SCORE,
  formatPercent,
  formatTokens,
} from "./simulation-data";

interface SummaryPanelProps {
  mode: AntiBotMode;
  totals: RunTotals;
  walletCount: number;
  onSeeProtection: () => void;
}

export function SummaryPanel({
  mode,
  totals,
  walletCount,
  onSeeProtection,
}: SummaryPanelProps) {
  const reduce = useReducedMotion();

  const reveal = reduce
    ? { initial: { opacity: 1, y: 0 }, animate: { opacity: 1, y: 0 } }
    : {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
      };

  const walletWord = walletCount === 1 ? "wallet" : "wallets";

  if (mode === "none") {
    return (
      <m.section
        {...reveal}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        aria-label="Comparison summary, no protection"
        className={cn(
          "mt-[var(--space-md)] rounded-[var(--radius-card)] p-[clamp(1.5rem,2.4vw,2.5rem)]",
          "bg-[var(--color-ground-dark-raised)]",
          "ring-1 ring-inset ring-[var(--color-coral-soft)]/45",
          "shadow-[var(--shadow-raised)]",
        )}
      >
        <div className="flex items-center gap-2">
          <TriangleAlert
            className="size-5 text-[var(--color-coral-soft)]"
            strokeWidth={2.25}
            aria-hidden="true"
          />
          <h2 className="font-heading text-[var(--font-size-title)] font-semibold leading-[var(--line-height-title)] text-[var(--color-cream-text)]">
            What happens with no protection
          </h2>
        </div>

        <p className="mt-[var(--space-sm)] font-heading text-[var(--font-size-headline)] font-semibold leading-[var(--line-height-headline)] text-[var(--color-coral-soft)]">
          {formatPercent(totals.attemptedPercentOfSupply)} of supply taken by
          snipers
        </p>

        <p className="mt-[var(--space-xs)] max-w-[60ch] text-[var(--color-cream-text)]">
          Without protection, {walletCount} sniper {walletWord} captured{" "}
          <span className="font-mono tabular-nums text-[var(--color-cream-text)]">
            {formatTokens(totals.received)}
          </span>{" "}
          tokens in the first 5 blocks, the full amount they attempted. Your real
          community&apos;s first purchases were against a wall of bot-held tokens
          ready to dump.
        </p>

        <div className="mt-[var(--space-md)]">
          <Button type="button" variant="ghost-dark" onClick={onSeeProtection}>
            See what protection does instead
          </Button>
        </div>
      </m.section>
    );
  }

  // Protected state (decaying or flat tax). Numbers are computed directly from
  // the run so a careful reader can reconcile every figure.
  return (
    <m.section
      {...reveal}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      aria-label="Protection summary"
      className={cn(
        "mt-[var(--space-md)] rounded-[var(--radius-card)] p-[clamp(1.5rem,2.4vw,2.5rem)]",
        "bg-[var(--color-ground-dark-raised)]",
        "ring-1 ring-inset ring-[var(--color-border-dark)]",
        "shadow-[var(--shadow-raised)]",
      )}
    >
      <div className="grid grid-cols-1 gap-[var(--space-md)] lg:grid-cols-[1.5fr_1fr]">
        {/* Left column */}
        <div>
          <div className="flex items-center gap-2">
            <ShieldCheck
              className="size-5 text-[var(--color-accent-teal-soft)]"
              strokeWidth={2.25}
              aria-hidden="true"
            />
            <h2 className="font-heading text-[var(--font-size-title)] font-semibold leading-[var(--line-height-title)] text-[var(--color-cream-text)]">
              Protection summary
            </h2>
          </div>

          <p className="mt-[var(--space-sm)] font-heading text-[clamp(3rem,7vw,4.5rem)] font-semibold leading-[1.02] text-[var(--color-accent-teal-soft)]">
            {mode === "decaying" ? formatPercent(PROTECTION_SCORE) : "real buyers kept the supply"}
          </p>
          <p className="mt-1 text-[var(--font-size-body-lead)] text-[var(--color-cream-text)]">
            of supply reached real buyers, not sniper wallets
          </p>

          <p className="mt-[var(--space-sm)] max-w-[60ch] text-[var(--color-cream-text-muted)]">
            {walletCount} sniper {walletWord} attempted to capture{" "}
            <span className="font-mono tabular-nums text-[var(--color-cream-text)]">
              {formatTokens(totals.attempted)}
            </span>{" "}
            tokens ({formatPercent(totals.attemptedPercentOfSupply)} of the
            5,000,000 supply) in the first 5 blocks. The{" "}
            {mode === "decaying" ? "decaying" : "flat"} sniper tax intercepted{" "}
            <span className="font-mono tabular-nums text-[var(--color-cream-text)]">
              {formatTokens(totals.taxed)}
            </span>{" "}
            of those ({formatPercent(totals.interceptedPercentOfAttempted)} of
            what they tried to take), leaving snipers only{" "}
            <span className="font-mono tabular-nums text-[var(--color-cream-text)]">
              {formatTokens(totals.received)}
            </span>{" "}
            tokens.
          </p>
        </div>

        {/* Right column */}
        <div className="flex flex-col gap-[var(--space-sm)] rounded-[var(--radius-base)] bg-[var(--color-ground-dark-sunken)] p-[clamp(1.25rem,2vw,1.75rem)]">
          <div>
            <p className="text-[var(--font-size-label)] font-semibold tracking-[var(--letter-spacing-label)] text-[var(--color-honey)]">
              Tax revenue
            </p>
            <p className="mt-1.5 text-sm text-[var(--color-cream-text)]">
              <span className="font-mono tabular-nums">
                {formatTokens(totals.taxed)}
              </span>{" "}
              tokens were taxed. In a configured launch this revenue is either
              burned, reducing total supply, or sent to a community treasury. It
              never reaches the sniper.
            </p>
          </div>
          <div className="flex flex-col gap-1 border-t border-[var(--color-border-dark)] pt-[var(--space-sm)]">
            <p className="text-sm text-[var(--color-cream-text-muted)]">
              Blocks simulated:{" "}
              <span className="font-mono tabular-nums text-[var(--color-cream-text)]">
                5
              </span>
            </p>
            <p className="text-sm text-[var(--color-cream-text-muted)]">
              Mock simulation, no blockchain connection.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom row */}
      <div className="mt-[var(--space-md)] flex flex-col flex-wrap items-start gap-3 border-t border-[var(--color-border-dark)] pt-[var(--space-md)] sm:flex-row sm:items-center">
        <Link
          href="/pricing"
          className={cn(buttonVariants({ variant: "primary" }), "hover-lift")}
        >
          Want this for your launch?
        </Link>
        <Link
          href="/how-it-works#anti-bot"
          className={cn(buttonVariants({ variant: "ghost-dark" }))}
        >
          How does the decaying tax work?
        </Link>
      </div>
    </m.section>
  );
}
