"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";
import { OutcomeBadge } from "./outcome-badge";
import type { SniperEntry } from "./simulation-data";
import { formatTokens, formatPercent } from "./simulation-data";

const OUTCOME_VERB: Record<SniperEntry["outcome"], string> = {
  blocked: "Blocked by the sniper tax",
  taxed: "Heavily taxed by the sniper tax",
  passed: "Passed through with no protection",
};

/** A small labelled data row inside the entry card. */
function DataField({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: "cream" | "muted" | "green";
}) {
  const toneClass =
    tone === "green"
      ? "text-[var(--color-accent-teal-soft)]"
      : tone === "muted"
        ? "text-[var(--color-cream-text-muted)]"
        : "text-[var(--color-cream-text)]";
  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-[var(--font-size-label)] font-semibold tracking-[var(--letter-spacing-label)] text-[var(--color-cream-text-muted)]">
        {label}
      </span>
      <span className={cn("font-mono text-[var(--font-size-mono)] tabular-nums", toneClass)}>
        {value}
      </span>
    </div>
  );
}

export function LogEntryCard({ entry }: { entry: SniperEntry }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(entry.fullAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard unavailable (e.g. insecure context); fail quietly, the
      // address is fully visible in the pill regardless.
    }
  };

  const isDanger = entry.outcome === "passed";

  return (
    <div
      className={cn(
        "rounded-[var(--radius-base)] p-[clamp(1rem,1.8vw,1.5rem)]",
        "bg-[var(--color-ground-dark-raised)]",
        isDanger
          ? "ring-1 ring-inset ring-[var(--color-coral-soft)]/40"
          : "ring-1 ring-inset ring-[var(--color-border-dark)]",
      )}
    >
      {/* Screen-reader summary so the whole entry reads as one sentence. */}
      <span className="sr-only">
        {`Wallet ${entry.fullAddress} attempted ${formatTokens(
          entry.tokensAttempted,
        )} tokens in block ${entry.block}. Tax applied: ${formatPercent(
          entry.taxPercent,
        )}. Tokens received: ${formatTokens(entry.tokensReceived)}. Outcome: ${
          OUTCOME_VERB[entry.outcome]
        }.`}
      </span>

      <div className="flex flex-wrap items-center justify-between gap-3" aria-hidden="true">
        {/* Address pill + copy affordance */}
        <div className="flex items-center gap-2">
          <span
            className={cn(
              "rounded-[var(--radius-floor)] px-2.5 py-1.5",
              "bg-[var(--color-ground-dark-sunken)]",
              "font-mono text-[var(--font-size-mono)] text-[var(--color-cream-text)]",
            )}
          >
            {entry.address}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            aria-label={`Copy full wallet address ${entry.fullAddress}`}
            className={cn(
              "press-scale flex size-8 items-center justify-center rounded-[var(--radius-floor)]",
              "text-[var(--color-cream-text-muted)] hover:text-[var(--color-cream-text)]",
              "outline-none focus-visible:shadow-[var(--shadow-focus-ring)]",
            )}
          >
            {copied ? (
              <Check className="size-4 text-[var(--color-accent-teal-soft)]" strokeWidth={2.5} />
            ) : (
              <Copy className="size-4" strokeWidth={2} />
            )}
          </button>
        </div>

        <OutcomeBadge outcome={entry.outcome} />
      </div>

      {/* Data grid */}
      <div
        className="mt-[var(--space-sm)] grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-4"
        aria-hidden="true"
      >
        <DataField
          label="Attempt block"
          value={`Block ${entry.block}`}
          tone="cream"
        />
        <DataField
          label="Tokens attempted"
          value={formatTokens(entry.tokensAttempted)}
          tone="cream"
        />
        <DataField
          label="Tax applied"
          value={formatPercent(entry.taxPercent)}
          tone={isDanger ? "muted" : "green"}
        />
        <DataField
          label="Tokens received"
          value={formatTokens(entry.tokensReceived)}
          tone="muted"
        />
      </div>
    </div>
  );
}
