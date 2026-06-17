"use client";

import { useEffect, useState } from "react";

type CountdownTimerProps = {
  /** ISO datetime the countdown ticks toward. */
  targetDate: string;
  /** Static, human-readable fallback shown during SSR and before hydration. */
  fallbackLabel: string;
  className?: string;
};

type Remaining = {
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  done: boolean;
};

function computeRemaining(target: number, now: number): Remaining {
  let delta = Math.max(0, Math.floor((target - now) / 1000));
  if (delta <= 0) {
    return { months: 0, days: 0, hours: 0, minutes: 0, seconds: 0, done: true };
  }

  // Approximate calendar months as 30 days for a calm, readable headline unit.
  const SEC_MIN = 60;
  const SEC_HOUR = SEC_MIN * 60;
  const SEC_DAY = SEC_HOUR * 24;
  const SEC_MONTH = SEC_DAY * 30;

  const months = Math.floor(delta / SEC_MONTH);
  delta -= months * SEC_MONTH;
  const days = Math.floor(delta / SEC_DAY);
  delta -= days * SEC_DAY;
  const hours = Math.floor(delta / SEC_HOUR);
  delta -= hours * SEC_HOUR;
  const minutes = Math.floor(delta / SEC_MIN);
  delta -= minutes * SEC_MIN;
  const seconds = delta;

  return { months, days, hours, minutes, seconds, done: false };
}

function buildLabel(r: Remaining): string {
  if (r.done) return "Unlocked";
  const parts: string[] = [];
  if (r.months > 0) parts.push(`${r.months} ${r.months === 1 ? "month" : "months"}`);
  parts.push(`${r.days} ${r.days === 1 ? "day" : "days"}`);
  parts.push(`${r.hours} ${r.hours === 1 ? "hour" : "hours"}`);
  parts.push(`${r.minutes} min`);
  parts.push(`${r.seconds} sec`);
  return parts.join(" ");
}

/**
 * Live countdown to the LP unlock date. Renders the static fallback string on
 * the server and on first client paint (avoiding a hydration mismatch), then
 * subscribes to a once-per-second clock and shows a calmly ticking value. The
 * number does not animate (it is data, not decoration), so reduced-motion needs
 * no special handling here; aria-live keeps the unlock distance available to
 * assistive tech without announcing every second.
 */
export function CountdownTimer({
  targetDate,
  fallbackLabel,
  className,
}: CountdownTimerProps) {
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    const target = new Date(targetDate).getTime();
    if (Number.isNaN(target)) return;

    // The interval callback is the subscription to the external clock; updating
    // state from it is the intended pattern. A 0ms kick fills the first value
    // without a synchronous setState in the effect body.
    const tick = () => setLabel(buildLabel(computeRemaining(target, Date.now())));
    const kick = window.setTimeout(tick, 0);
    const id = window.setInterval(tick, 1000);
    return () => {
      window.clearTimeout(kick);
      window.clearInterval(id);
    };
  }, [targetDate]);

  // Build a static description of the target date for the wrapper aria-label.
  const targetDateFormatted = (() => {
    try {
      return new Date(targetDate).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });
    } catch {
      return fallbackLabel;
    }
  })();

  return (
    <span
      aria-label={`LP lock expires on ${targetDateFormatted}`}
      className="inline-block"
    >
      {/* The inner span ticks every second. aria-live="off" prevents screen
          readers from announcing every update; the outer aria-label gives a
          single static read of the expiry date. */}
      <span
        className={className}
        aria-live="off"
        aria-hidden="true"
      >
        {label ?? fallbackLabel}
      </span>
      {/* Visible only to screen readers: stable, non-ticking fallback text. */}
      <span className="sr-only">{fallbackLabel}</span>
    </span>
  );
}
