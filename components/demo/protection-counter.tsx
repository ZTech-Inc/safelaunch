"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export type CounterPhase = "idle" | "running" | "complete";

interface ProtectionCounterProps {
  /** The value to settle on when complete (0 to 100). */
  target: number;
  phase: CounterPhase;
  /** Whether this run earns a protected (green) or unprotected (muted) read. */
  protected: boolean;
}

const easeOutExpo = (t: number): number => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

/**
 * The protection counter. Idle and running show 0.0% (cream-muted). On complete
 * it counts up to the target with an ease-out-expo curve over ~800ms (RAF, no
 * GSAP), then a one-shot warm-green confirmation glow fires once on the number.
 * Under reduced motion it jumps straight to the target with no glow. The id on
 * the number span is the Phase 4.5 CountUp target.
 *
 * The animated value is only ever written from async RAF / timeout callbacks,
 * never synchronously in the effect body, so no cascading renders occur. Before
 * the count completes, the displayed value is derived from `phase`, not stored
 * state, which means the idle and running states need no state reset at all.
 */
export function ProtectionCounter({ target, phase, protected: isProtected }: ProtectionCounterProps) {
  const reduce = useReducedMotion();
  // `counted` holds the animated number while/after the count-up runs. It is
  // only read when phase === "complete"; otherwise the display is a literal 0.0.
  const [counted, setCounted] = useState(0);
  const [glow, setGlow] = useState(false);
  const rafRef = useRef<number | null>(null);
  const glowTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (phase !== "complete") {
      // Nothing to animate; idle/running render a literal 0.0 from `phase`.
      return;
    }

    if (reduce) {
      // Async write (post-commit) avoids a synchronous in-effect setState.
      const id = window.setTimeout(() => setCounted(target), 0);
      return () => window.clearTimeout(id);
    }

    const duration = 800;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      setCounted(target * easeOutExpo(t));
      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
        setCounted(target);
        setGlow(true);
        glowTimerRef.current = window.setTimeout(() => setGlow(false), 450);
      }
    };
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      if (glowTimerRef.current !== null) window.clearTimeout(glowTimerRef.current);
      // Reset for the next run so a re-entered complete state never flashes the
      // previous value before its first RAF frame. This runs in cleanup (not
      // synchronously in the effect body), so it does not cascade renders.
      setCounted(0);
      setGlow(false);
    };
  }, [phase, target, reduce]);

  const display = phase === "complete" ? counted.toFixed(1) : "0.0";
  const settledColor =
    phase === "complete" && isProtected
      ? "text-[var(--color-accent-teal-soft)]"
      : phase === "complete" && !isProtected
        ? "text-[var(--color-coral-soft)]"
        : "text-[var(--color-cream-text-muted)]";

  return (
    <div className="flex flex-col">
      <span className="text-[var(--font-size-label)] font-semibold tracking-[var(--letter-spacing-label)] text-[var(--color-cream-text-muted)]">
        Supply protected
      </span>
      <span
        aria-live="polite"
        aria-label={
          phase === "complete"
            ? `Supply protected: ${target.toFixed(1)} percent`
            : "Supply protected: 0 percent, simulation not yet run"
        }
        className="leading-none"
      >
        <span
          id="demo-counter"
          className={cn(
            "font-heading text-[clamp(2.6rem,6vw,4rem)] font-semibold tabular-nums leading-none",
            "inline-block rounded-[var(--radius-base)] transition-shadow duration-[var(--motion-duration-slow)]",
            settledColor,
            glow && "shadow-[0_0_0_8px_oklch(0.62_0.085_168_/_0.28)]",
          )}
        >
          {display}
          <span aria-hidden="true">%</span>
        </span>
      </span>
    </div>
  );
}
