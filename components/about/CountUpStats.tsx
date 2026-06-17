"use client";

import { useEffect, useRef } from "react";

/**
 * Count-up for the About credibility strip (motion-plan Section 6, the count-up
 * idiom; Phase 4.5 follow-up). Each of the four stat numbers climbs from 0 to
 * its final value with an ease-out-exponential curve over 1800ms, the protected
 * numbers earning their reveal the way the strip describes a real record.
 *
 * Mechanism: useEffect + requestAnimationFrame (no library). Gated on an
 * IntersectionObserver so the count starts only when the strip enters the
 * viewport, and it runs once. Under prefers-reduced-motion it writes the final
 * value immediately with no animation.
 *
 * Purely imperative: it targets the existing stat spans by id and writes their
 * textContent, so it renders nothing. The server-rendered spans already hold the
 * final values, so the strip is correct before this mounts and if JS never runs.
 */

const STATS = [
  { id: "stat-tokens", end: 143 },
  { id: "stat-eth", end: 4820 },
  { id: "stat-snipers", end: 2847 },
  { id: "stat-rugs", end: 0 },
] as const;

const DURATION = 1800;

// ease-out exponential: fast start, gentle settle, no overshoot.
const easeOutExpo = (t: number): number => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

export function CountUpStats() {
  const hasRun = useRef(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    function runCountUp() {
      if (hasRun.current) return;
      hasRun.current = true;

      STATS.forEach(({ id, end }) => {
        const el = document.getElementById(id);
        if (!el) return;

        if (prefersReduced) {
          el.textContent = end.toLocaleString();
          return;
        }

        const startTime = performance.now();

        function tick(now: number) {
          const progress = Math.min((now - startTime) / DURATION, 1);
          const current = Math.round(end * easeOutExpo(progress));
          // el is captured in this closure and guaranteed non-null here.
          el!.textContent = current.toLocaleString();
          if (progress < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      });
    }

    const target = document.querySelector("[data-motion='about-stats']");
    if (!target) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          runCountUp();
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(target);

    return () => observer.disconnect();
  }, []);

  return null;
}
