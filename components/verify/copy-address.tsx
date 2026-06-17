"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

/** Truncate an address to first 6 + last 4, keeping the 0x prefix for EVM. */
export function truncateAddress(address: string): string {
  if (address.length <= 12) return address;
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

/**
 * A mono address pill (Spline Sans Mono, the only place mono is used on this
 * page) with a copy-to-clipboard control. Clicking the icon writes the full
 * address and shows a brief "Copied" tooltip that auto-dismisses. The click is
 * stopped from bubbling so it never triggers the surrounding row/card link.
 *
 * Silent-fail on clipboard error is acceptable here: the truncated address is
 * always visible for manual inspection (per the brief's interaction model).
 */
export function CopyAddress({
  address,
  className,
  label,
}: {
  address: string;
  className?: string;
  label?: string;
}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  async function handleCopy(e: React.MouseEvent) {
    // Never let the copy click activate the row/card navigation.
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1500);
    } catch {
      // Silent fail: the truncated address stays visible for manual reading.
    }
  }

  return (
    <span
      className={cn(
        "group/copy inline-flex items-center gap-1.5 rounded-[var(--radius-floor)]",
        "bg-[var(--color-panel-sunken)] py-1 pl-2.5 pr-1",
        className,
      )}
    >
      <code className="font-mono text-[0.8125rem] leading-none text-[var(--color-text)]">
        {truncateAddress(address)}
      </code>
      <span className="relative inline-flex">
        <button
          type="button"
          onClick={handleCopy}
          aria-label={
            copied
              ? "Address copied to clipboard"
              : `Copy full address${label ? ` for ${label}` : ""}`
          }
          className={cn(
            "press-scale inline-flex size-7 items-center justify-center rounded-[8px]",
            "text-[var(--color-text-muted)] hover:text-[var(--color-accent-teal-deep)]",
            "outline-none focus-visible:shadow-[var(--shadow-focus-ring)]",
          )}
        >
          {copied ? (
            <Check className="size-3.5 text-[var(--color-accent-teal-deep)]" aria-hidden="true" />
          ) : (
            <Copy className="size-3.5" aria-hidden="true" />
          )}
        </button>
        {/* "Copied" tooltip, appears above the icon, fades in, auto-dismisses */}
        <span
          role="status"
          aria-hidden={!copied}
          className={cn(
            "pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2",
            "whitespace-nowrap rounded-[8px] border border-[var(--color-border)]",
            "bg-[var(--color-panel)] px-2 py-1 text-[0.6875rem] font-semibold",
            "text-[var(--color-text)] shadow-[var(--shadow-resting-soft)]",
            "transition-opacity duration-100 [transition-timing-function:var(--motion-ease-out)]",
            copied ? "opacity-100" : "opacity-0",
          )}
        >
          Copied
        </span>
      </span>
    </span>
  );
}
