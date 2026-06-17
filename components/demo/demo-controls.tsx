"use client";

import { useId } from "react";
import { TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { AntiBotMode } from "./simulation-data";
import { SNIPER_SEEDS } from "./simulation-data";

const MAX_WALLETS = SNIPER_SEEDS.length;

const MODES: { value: AntiBotMode; label: string }[] = [
  { value: "decaying", label: "Decaying tax" },
  { value: "flat", label: "Flat tax (20%)" },
  { value: "none", label: "No anti-bot" },
];

export interface DemoControlsProps {
  walletCount: number;
  mode: AntiBotMode;
  tokenName: string;
  running: boolean;
  hasRun: boolean;
  onWalletCountChange: (count: number) => void;
  onModeChange: (mode: AntiBotMode) => void;
  onTokenNameChange: (name: string) => void;
  onLaunch: () => void;
  onReset: () => void;
}

export function DemoControls({
  walletCount,
  mode,
  tokenName,
  running,
  hasRun,
  onWalletCountChange,
  onModeChange,
  onTokenNameChange,
  onLaunch,
  onReset,
}: DemoControlsProps) {
  const sliderId = useId();
  const tokenId = useId();
  const groupLabelId = useId();

  const launchLabel = running ? "Simulating" : hasRun ? "Run again" : "Launch";

  return (
    <div
      data-motion="demo-controls"
      className={cn(
        "rounded-[var(--radius-card)] bg-[var(--color-panel)]",
        "p-[clamp(1.5rem,2.4vw,2.5rem)]",
        "shadow-[var(--shadow-resting-soft)]",
      )}
    >
      <h2 className="font-heading text-[var(--font-size-title)] font-semibold leading-[var(--line-height-title)] text-[var(--color-text)]">
        Configure your launch
      </h2>

      {/* Slider: number of sniper wallets */}
      <div className="mt-[var(--space-md)]">
        <div className="flex items-baseline justify-between gap-3">
          <label
            htmlFor={sliderId}
            className="text-[var(--font-size-label)] font-semibold tracking-[var(--letter-spacing-label)] text-[var(--color-text)]"
          >
            Sniper wallets attempting to buy
          </label>
          <span
            className="font-mono text-[var(--font-size-mono)] tabular-nums text-[var(--color-accent-teal-soft)]"
            aria-hidden="true"
          >
            {walletCount}
          </span>
        </div>
        <input
          id={sliderId}
          type="range"
          min={1}
          max={MAX_WALLETS}
          step={1}
          value={walletCount}
          disabled={running}
          onChange={(e) => onWalletCountChange(Number(e.target.value))}
          aria-label={`Number of sniper wallets, 1 to ${MAX_WALLETS}`}
          aria-valuenow={walletCount}
          aria-valuemin={1}
          aria-valuemax={MAX_WALLETS}
          className="demo-slider mt-3 w-full"
          style={
            {
              "--demo-slider-fill": `${((walletCount - 1) / (MAX_WALLETS - 1)) * 100}%`,
            } as React.CSSProperties
          }
        />
        <p className="mt-2 text-sm text-[var(--color-text-muted)]">
          Each wallet attempts to buy in blocks 0 through 4 of your launch.
        </p>
      </div>

      {/* Segmented control: anti-bot mode */}
      <div className="mt-[var(--space-md)]">
        <p
          id={groupLabelId}
          className="text-[var(--font-size-label)] font-semibold tracking-[var(--letter-spacing-label)] text-[var(--color-text)]"
        >
          Anti-bot mode
        </p>
        <div
          role="radiogroup"
          aria-labelledby={groupLabelId}
          className={cn(
            "mt-3 grid grid-cols-1 gap-1.5 rounded-[var(--radius-sm)] sm:grid-cols-3",
            "bg-[var(--color-panel-sunken)] p-1.5",
          )}
        >
          {MODES.map((m) => {
            const active = mode === m.value;
            return (
              <button
                key={m.value}
                type="button"
                role="radio"
                aria-checked={active}
                disabled={running}
                onClick={() => onModeChange(m.value)}
                className={cn(
                  "min-h-11 rounded-[var(--radius-floor)] px-3 py-2 text-sm font-semibold",
                  "transition-[background-color,color] duration-[var(--motion-duration-fast)] [transition-timing-function:var(--motion-ease-out)]",
                  "outline-none focus-visible:shadow-[var(--shadow-focus-ring)]",
                  "disabled:cursor-not-allowed disabled:opacity-60",
                  active
                    ? "bg-[var(--color-accent-teal-deep)] text-[var(--color-cream-text)] shadow-[var(--shadow-resting-soft)]"
                    : "bg-transparent text-[var(--color-text-muted)] hover:text-[var(--color-text)]",
                )}
              >
                {m.label}
              </button>
            );
          })}
        </div>

        {mode === "none" && (
          <p
            role="status"
            className={cn(
              "mt-3 flex items-start gap-2 rounded-[var(--radius-sm)] px-3.5 py-2.5",
              "bg-[var(--color-danger-subtle)] text-[var(--color-danger-text)]",
            )}
          >
            <TriangleAlert
              className="mt-0.5 size-4 shrink-0"
              strokeWidth={2.25}
              aria-hidden="true"
            />
            <span className="text-sm font-medium">
              Warning: without protection, 100% of early supply is available to
              snipers.
            </span>
          </p>
        )}
      </div>

      {/* Optional token name */}
      <div className="mt-[var(--space-md)]">
        <label
          htmlFor={tokenId}
          className="text-[var(--font-size-label)] font-semibold tracking-[var(--letter-spacing-label)] text-[var(--color-text)]"
        >
          Token name (optional)
        </label>
        <input
          id={tokenId}
          type="text"
          inputMode="text"
          maxLength={24}
          autoComplete="off"
          value={tokenName}
          disabled={running}
          onChange={(e) => onTokenNameChange(e.target.value)}
          placeholder="e.g. MOONRISE"
          className={cn(
            "mt-3 min-h-11 w-full rounded-[var(--radius-sm)] px-4 py-3",
            "bg-[var(--color-panel)] text-[var(--color-text)]",
            "border border-[var(--color-border)]",
            "placeholder:text-[var(--color-text-muted)]",
            "outline-none transition-[border-color,box-shadow] duration-[var(--motion-duration-fast)]",
            "focus-visible:border-[var(--color-accent-teal)] focus-visible:shadow-[var(--shadow-focus-ring)]",
            "disabled:cursor-not-allowed disabled:opacity-60",
          )}
        />
        <p className="mt-2 text-sm text-[var(--color-text-muted)]">
          Appears in the log as a personal touch.
        </p>
      </div>

      {/* Launch / Run again */}
      <Button
        type="button"
        variant="primary"
        onClick={onLaunch}
        disabled={running}
        aria-live="polite"
        className="mt-[var(--space-md)] w-full"
      >
        {running ? (
          <span className="inline-flex items-center gap-2">
            {launchLabel}
            <span className="demo-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </span>
        ) : (
          launchLabel
        )}
      </Button>

      {hasRun && !running && (
        <button
          type="button"
          onClick={onReset}
          className={cn(
            "mt-3 w-full rounded-[var(--radius-pill)] px-4 py-2 text-sm font-medium",
            "text-[var(--color-text-muted)]",
            "underline-draw mx-auto block w-fit",
            "outline-none focus-visible:shadow-[var(--shadow-focus-ring)]",
            "hover:text-[var(--color-cream-text)]",
          )}
        >
          Reset simulation
        </button>
      )}
    </div>
  );
}
