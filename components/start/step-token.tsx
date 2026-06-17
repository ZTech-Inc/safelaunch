"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { StepHeading } from "./step-heading";
import { TextField } from "./start-fields";
import { CHAIN_OPTIONS, formatSupply, stripSupply } from "./wizard-data";
import type { WizardState } from "./wizard-state";
import type { Chain } from "@/lib/data/types";

interface StepTokenProps {
  state: WizardState;
  update: <K extends keyof WizardState>(key: K, value: WizardState[K]) => void;
  /** True once the founder has tried to continue, so we can surface errors. */
  showErrors: boolean;
}

export function StepToken({ state, update, showErrors }: StepTokenProps) {
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const markTouched = (key: string) =>
    setTouched((t) => ({ ...t, [key]: true }));

  const showFor = (key: string) => touched[key] || showErrors;

  const nameError =
    showFor("tokenName") && state.tokenName.trim() === ""
      ? "Add the name your token will launch under."
      : undefined;
  const symbolError =
    showFor("tokenSymbol") && state.tokenSymbol.trim() === ""
      ? "Add a ticker symbol, up to 10 characters."
      : undefined;
  const supplyError =
    showFor("totalSupply") &&
    (state.totalSupply === "" || Number(state.totalSupply) <= 0)
      ? "Add the total supply as a whole number."
      : undefined;
  const chainError =
    showErrors && state.chain === null
      ? "Pick the chain you're launching on."
      : undefined;

  return (
    <div>
      <StepHeading title="Tell us about your token.">
        Nothing is locked in here. These are the starting details Halvard and
        Mireille need to begin the template.
      </StepHeading>

      <div className="flex flex-col gap-5">
        <TextField
          label="Token name"
          placeholder="SafeVault"
          maxLength={64}
          value={state.tokenName}
          onChange={(e) => update("tokenName", e.target.value)}
          onBlur={() => markTouched("tokenName")}
          error={nameError}
          autoComplete="off"
        />

        <TextField
          label="Ticker symbol"
          placeholder="SVLT"
          maxLength={10}
          value={state.tokenSymbol}
          onChange={(e) => update("tokenSymbol", e.target.value)}
          onBlur={() => {
            // Auto-uppercase on blur per the brief.
            update("tokenSymbol", state.tokenSymbol.toUpperCase());
            markTouched("tokenSymbol");
          }}
          error={symbolError}
          autoComplete="off"
          className="uppercase"
        />

        {/* Chain pill toggle */}
        <div>
          <p className="mb-2 font-sans text-[var(--font-size-label)] font-semibold tracking-[var(--letter-spacing-label)] text-[var(--color-text)]">
            Which chain?
          </p>
          <div
            role="radiogroup"
            aria-label="Which chain?"
            className="flex flex-col gap-2 sm:flex-row sm:flex-wrap"
          >
            {CHAIN_OPTIONS.map((opt) => {
              const isActive = state.chain === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="radio"
                  aria-checked={isActive}
                  onClick={() => update("chain", opt.value as Chain)}
                  className={cn(
                    "min-h-11 flex-1 rounded-[var(--radius-sm)] px-4 py-3 font-sans text-sm font-semibold",
                    "transition-[background-color,color,border-color] duration-[var(--motion-duration-fast)]",
                    "[transition-timing-function:var(--motion-ease-out)]",
                    "outline-none focus-visible:shadow-[var(--shadow-focus-ring)]",
                    isActive
                      ? "border border-[var(--color-accent-teal-deep)] bg-[var(--color-accent-teal-deep)] text-[var(--color-cream-text)]"
                      : "border border-[var(--color-border)] bg-[var(--color-panel-sunken)] text-[var(--color-text)] hover:border-[var(--color-accent-teal-soft)]",
                  )}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
          {chainError ? (
            <p
              role="alert"
              className="mt-2 border-l border-[var(--color-coral)] pl-2 font-sans text-[var(--font-size-label)] text-[var(--color-coral-deep)]"
            >
              {chainError}
            </p>
          ) : null}
        </div>

        <TextField
          label="Total supply"
          placeholder="1,000,000"
          inputMode="numeric"
          value={formatSupply(state.totalSupply)}
          onChange={(e) => update("totalSupply", stripSupply(e.target.value))}
          onBlur={() => markTouched("totalSupply")}
          error={supplyError}
          helper="Most launches use between 1,000,000 and 1,000,000,000,000."
          autoComplete="off"
        />

        <TextField
          label="Target price range"
          optional
          placeholder="$0.0001 to $0.01"
          value={state.priceTarget}
          onChange={(e) => update("priceTarget", e.target.value)}
          helper="This helps us configure the max-tx cap proportionally. A rough estimate is fine."
          autoComplete="off"
        />
      </div>
    </div>
  );
}
