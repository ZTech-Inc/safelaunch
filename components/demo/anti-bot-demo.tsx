"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import {
  AnimatePresence,
  LazyMotion,
  domAnimation,
  m,
  useReducedMotion,
} from "framer-motion";
import { Check, Inbox, Share2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { DemoControls } from "./demo-controls";
import { LogEntryCard } from "./log-entry-card";
import { ProtectionCounter, type CounterPhase } from "./protection-counter";
import { SummaryPanel } from "./summary-panel";
import {
  buildEntries,
  computeTotals,
  PROTECTION_SCORE,
  SNIPER_SEEDS,
  type AntiBotMode,
  type SniperEntry,
} from "./simulation-data";

const STAGGER_MS = 200;
const DEFAULT_WALLETS = Math.min(5, SNIPER_SEEDS.length);

type Phase = "idle" | "running" | "complete";

export function AntiBotDemo() {
  const reduce = useReducedMotion();
  const liveRegionId = useId();

  const [walletCount, setWalletCount] = useState(DEFAULT_WALLETS);
  const [mode, setMode] = useState<AntiBotMode>("decaying");
  const [tokenName, setTokenName] = useState("");

  const [phase, setPhase] = useState<Phase>("idle");
  const [visibleEntries, setVisibleEntries] = useState<SniperEntry[]>([]);
  const [shareCopied, setShareCopied] = useState(false);

  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  const resetToIdle = useCallback(() => {
    clearTimers();
    setPhase("idle");
    setVisibleEntries([]);
  }, [clearTimers]);

  const runSimulation = useCallback(() => {
    clearTimers();
    const entries = buildEntries(walletCount, mode);
    setVisibleEntries([]);
    setPhase("running");

    if (reduce) {
      // Reduced motion: all entries appear at once, then settle immediately.
      setVisibleEntries(entries);
      setPhase("complete");
      return;
    }

    entries.forEach((entry, i) => {
      const t = window.setTimeout(() => {
        setVisibleEntries((prev) => [...prev, entry]);
        if (i === entries.length - 1) {
          const done = window.setTimeout(() => setPhase("complete"), 320);
          timersRef.current.push(done);
        }
      }, i * STAGGER_MS);
      timersRef.current.push(t);
    });
  }, [walletCount, mode, reduce, clearTimers]);

  // Changing the slider or mode after a completed/running run resets to idle.
  const handleWalletCountChange = useCallback(
    (count: number) => {
      setWalletCount(count);
      if (phase !== "idle") resetToIdle();
    },
    [phase, resetToIdle],
  );

  const handleModeChange = useCallback(
    (next: AntiBotMode) => {
      setMode(next);
      if (phase !== "idle") resetToIdle();
    },
    [phase, resetToIdle],
  );

  const handleSeeProtection = useCallback(() => {
    setMode("decaying");
    resetToIdle();
  }, [resetToIdle]);

  const handleShare = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setShareCopied(true);
      window.setTimeout(() => setShareCopied(false), 2000);
    } catch {
      // Clipboard unavailable; the URL is in the address bar regardless.
    }
  }, []);

  const running = phase === "running";
  const hasRun = phase !== "idle";
  const isProtected = mode !== "none";
  const totals = computeTotals(visibleEntries);
  const counterPhase: CounterPhase = phase;
  const counterTarget =
    mode === "decaying" ? PROTECTION_SCORE : isProtected
      ? totals.interceptedPercentOfAttempted
      : 0;

  const tokenLabel = tokenName.trim() ? tokenName.trim() : "your launch";

  // Panels slide in on mount (controls from left, log from right), simultaneously.
  const panelLeft = reduce
    ? { initial: { opacity: 1, x: 0 }, animate: { opacity: 1, x: 0 } }
    : { initial: { opacity: 0, x: -20 }, animate: { opacity: 1, x: 0 } };
  const panelRight = reduce
    ? { initial: { opacity: 1, x: 0 }, animate: { opacity: 1, x: 0 } }
    : { initial: { opacity: 0, x: 20 }, animate: { opacity: 1, x: 0 } };

  return (
    <LazyMotion features={domAnimation} strict>
      <div className="grid grid-cols-1 items-start gap-[var(--space-md)] lg:grid-cols-[5fr_7fr]">
        {/* Controls (left 5 cols) */}
        <m.div
          {...panelLeft}
          transition={{ duration: 0.3, ease: [0.25, 1, 0.3, 1] }}
        >
          <DemoControls
            walletCount={walletCount}
            mode={mode}
            tokenName={tokenName}
            running={running}
            hasRun={hasRun}
            onWalletCountChange={handleWalletCountChange}
            onModeChange={handleModeChange}
            onTokenNameChange={setTokenName}
            onLaunch={runSimulation}
            onReset={resetToIdle}
          />
        </m.div>

        {/* Log + counter (right 7 cols) */}
        <m.div
          {...panelRight}
          transition={{ duration: 0.3, ease: [0.25, 1, 0.3, 1] }}
          className="flex flex-col"
        >
          {/* Header row: title + counter + share */}
          <div className="flex flex-wrap items-start justify-between gap-[var(--space-sm)]">
            <h2 className="font-heading text-[var(--font-size-title)] font-semibold leading-[var(--line-height-title)] text-[var(--color-cream-text)]">
              Launch simulation log
            </h2>
            <ProtectionCounter
              target={counterTarget}
              phase={counterPhase}
              protected={isProtected}
            />
          </div>

          {phase === "complete" && (
            <div className="mt-[var(--space-sm)]">
              <button
                type="button"
                onClick={handleShare}
                className={cn(
                  "press-scale inline-flex items-center gap-2 rounded-[var(--radius-pill)] px-4 py-2",
                  "border border-[var(--color-border-dark)] text-sm font-medium text-[var(--color-cream-text)]",
                  "outline-none focus-visible:shadow-[var(--shadow-focus-ring)]",
                  "hover:border-[var(--color-accent-teal)] hover:text-[var(--color-accent-teal-soft)]",
                )}
              >
                {shareCopied ? (
                  <>
                    <Check className="size-4 text-[var(--color-accent-teal-soft)]" strokeWidth={2.5} aria-hidden="true" />
                    Link copied
                  </>
                ) : (
                  <>
                    <Share2 className="size-4" strokeWidth={2} aria-hidden="true" />
                    Share result
                  </>
                )}
              </button>
            </div>
          )}

          {/* Log container */}
          <div
            data-motion="demo-log"
            className={cn(
              "mt-[var(--space-sm)] rounded-[var(--radius-card)] p-[clamp(1rem,2vw,1.5rem)]",
              "bg-[var(--color-ground-dark-raised)] shadow-[var(--shadow-resting-soft)]",
            )}
          >
            {phase === "idle" ? (
              <div
                className={cn(
                  "flex min-h-[14rem] flex-col items-center justify-center gap-3 rounded-[var(--radius-base)] p-[var(--space-md)] text-center",
                  "border border-dashed border-[var(--color-honey)]/35",
                )}
              >
                <Inbox
                  className="size-7 text-[var(--color-cream-text-muted)]"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <p className="max-w-[44ch] text-[var(--color-cream-text-muted)]">
                  Click Launch to run the simulation. Each sniper attempt for{" "}
                  {tokenLabel} will appear here as it happens.
                </p>
              </div>
            ) : (
              <>
                <ul className="flex flex-col gap-[var(--space-sm)]">
                  <AnimatePresence initial={false}>
                    {visibleEntries.map((entry) => (
                      <m.li
                        key={entry.fullAddress}
                        initial={reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, ease: [0.33, 0, 0.2, 1] }}
                      >
                        <LogEntryCard entry={entry} />
                      </m.li>
                    ))}
                  </AnimatePresence>
                </ul>
                {/* Polite running status for screen readers */}
                <p id={liveRegionId} aria-live="polite" className="sr-only">
                  {running
                    ? `Simulating launch: ${visibleEntries.length} of ${walletCount} sniper attempts resolved.`
                    : `Simulation complete: ${visibleEntries.length} sniper attempts resolved.`}
                </p>
              </>
            )}
          </div>

          {/* Summary panel (on complete) */}
          <AnimatePresence>
            {phase === "complete" && (
              <SummaryPanel
                key={mode}
                mode={mode}
                totals={totals}
                walletCount={visibleEntries.length}
                onSeeProtection={handleSeeProtection}
              />
            )}
          </AnimatePresence>
        </m.div>
      </div>
    </LazyMotion>
  );
}
