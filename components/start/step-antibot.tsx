"use client";

import type { CSSProperties } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { StepHeading } from "./step-heading";
import { SelectField } from "./start-fields";
import { SNIPER_TAX_OPTIONS } from "./wizard-data";
import { tierHasAntiBotConfig, type WizardState } from "./wizard-state";
import type { SniperTaxSchedule } from "@/lib/data/types";

interface StepAntiBotProps {
  state: WizardState;
  update: <K extends keyof WizardState>(key: K, value: WizardState[K]) => void;
  /** Jump back to step 1 (used by the read-only "change your tier" link). */
  onChangeTier: () => void;
}

export function StepAntiBot({ state, update, onChangeTier }: StepAntiBotProps) {
  if (!tierHasAntiBotConfig(state.tier)) {
    return (
      <div>
        <StepHeading title="Anti-bot setup" />
        <div className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-panel-sunken)] p-5">
          <p className="text-base leading-[var(--line-height-body)] text-[var(--color-text)]">
            Basic Verified Token launches don&apos;t include configurable
            anti-bot protection. Your contract will still ship without a hidden
            mint or honeypot. If you&apos;d like max-tx limits, cooldown blocks,
            and sniper-tax protection, you can upgrade to Standard or Fair
            Launch.
          </p>
          <div className="mt-4">
            <Button variant="ghost" size="sm" onClick={onChangeTier}>
              Change your tier
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const selectedTax = SNIPER_TAX_OPTIONS.find(
    (o) => o.value === state.sniperTaxSchedule,
  );

  return (
    <div>
      <StepHeading title="Configure your anti-bot protection.">
        These settings protect your real holders from bots in the first blocks.
        The defaults below work well for most launches. Adjust if you have
        specific community needs.
      </StepHeading>

      <div className="flex flex-col gap-6">
        {/* Max-tx slider */}
        <div>
          <div className="mb-2 flex items-baseline justify-between gap-3">
            <label
              htmlFor="maxtx-slider"
              className="font-sans text-[var(--font-size-label)] font-semibold tracking-[var(--letter-spacing-label)] text-[var(--color-text)]"
            >
              Max transaction limit
            </label>
            <span className="font-heading text-[var(--font-size-title)] font-semibold leading-none text-[var(--color-accent-teal-deep)]">
              {state.maxTxPercent.toFixed(1)}%
              <span className="ml-1.5 font-sans text-[var(--font-size-label)] font-semibold text-[var(--color-text-muted)]">
                of supply
              </span>
            </span>
          </div>
          <input
            id="maxtx-slider"
            type="range"
            min={0.1}
            max={5}
            step={0.1}
            value={state.maxTxPercent}
            onChange={(e) => update("maxTxPercent", Number(e.target.value))}
            aria-describedby="maxtx-helper"
            aria-valuetext={`${state.maxTxPercent.toFixed(1)} percent of supply per transaction`}
            className="sl-range w-full"
            style={
              {
                "--sl-fill": `${((state.maxTxPercent - 0.1) / (5 - 0.1)) * 100}%`,
              } as CSSProperties
            }
          />
          <p
            id="maxtx-helper"
            className="mt-2 font-sans text-[var(--font-size-label)] leading-[var(--line-height-label)] text-[var(--color-text-muted)]"
          >
            Limits how much any single wallet can buy at once. Lower means more
            protection; higher gives bigger buyers more room.
          </p>
        </div>

        {/* Cooldown blocks */}
        <div>
          <label
            htmlFor="cooldown-input"
            className="mb-2 block font-sans text-[var(--font-size-label)] font-semibold tracking-[var(--letter-spacing-label)] text-[var(--color-text)]"
          >
            Cooldown between buys
          </label>
          <div className="relative">
            <input
              id="cooldown-input"
              type="number"
              min={0}
              max={500}
              inputMode="numeric"
              placeholder="20"
              value={state.cooldownBlocks}
              onChange={(e) => update("cooldownBlocks", e.target.value)}
              aria-describedby="cooldown-helper"
              className={cn(
                "min-h-11 w-full rounded-[var(--radius-sm)] pr-20",
                "border border-[var(--color-border)] bg-[var(--color-panel)] text-[var(--color-text)]",
                "px-4 py-3 text-base",
                "transition-[border-color,box-shadow] duration-[var(--motion-duration-fast)]",
                "[transition-timing-function:var(--motion-ease-out)]",
                "outline-none focus-visible:border-[var(--color-accent-teal)] focus-visible:shadow-[var(--shadow-focus-ring)]",
              )}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 font-sans text-sm font-semibold text-[var(--color-text-muted)]"
            >
              blocks
            </span>
          </div>
          <p
            id="cooldown-helper"
            className="mt-2 font-sans text-[var(--font-size-label)] leading-[var(--line-height-label)] text-[var(--color-text-muted)]"
          >
            Number of blocks a wallet must wait before buying again. At roughly
            12 seconds per Ethereum block, 20 blocks is about 4 minutes.
          </p>
        </div>

        {/* Sniper tax schedule */}
        <div>
          <SelectField
            label="Sniper tax schedule"
            value={state.sniperTaxSchedule}
            onChange={(e) =>
              update(
                "sniperTaxSchedule",
                e.target.value as SniperTaxSchedule,
              )
            }
            options={SNIPER_TAX_OPTIONS.map((o) => ({
              value: o.value,
              label: o.name,
            }))}
          />
          {selectedTax ? (
            <p className="mt-2 rounded-[var(--radius-sm)] bg-[var(--color-panel-sunken)] px-4 py-3 text-sm leading-[var(--line-height-body)] text-[var(--color-text-muted)]">
              {selectedTax.description}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
