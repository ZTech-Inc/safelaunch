import { ExternalLink, Lock } from "lucide-react";
import type { Token } from "@/lib/data";
import { CountdownTimer } from "./CountdownTimer";
import { formatDate, formatNumber } from "./format";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-[length:var(--font-size-label)] font-semibold uppercase tracking-[var(--letter-spacing-label)] text-[var(--color-text-muted)]">
        {label}
      </dt>
      <dd className="mt-1 text-[length:var(--font-size-body)] text-[var(--color-text)]">
        {children}
      </dd>
    </div>
  );
}

export function LpLockCard({ token }: { token: Token }) {
  const unlockDate = formatDate(token.lpUnlockDate);

  return (
    <div>
      <div className="mb-5 flex items-center gap-2.5">
        <span className="flex size-8 items-center justify-center rounded-full bg-[var(--color-success-subtle)] ring-1 ring-[var(--color-success-border)]">
          <Lock className="size-4 text-[var(--color-success-text)]" aria-hidden="true" />
        </span>
        <p className="text-[length:var(--font-size-body)] font-semibold text-[var(--color-text)]">
          Liquidity locked with {token.lpLockerName}
        </p>
      </div>

      <dl className="grid grid-cols-2 gap-x-6 gap-y-5">
        <Field label="Locked on">{formatDate(token.lpLockDate)}</Field>
        <Field label="Unlocks on">{unlockDate}</Field>
        <Field label="Amount locked">
          <span className="font-mono">{formatNumber(token.lpLockedAmount)}</span>{" "}
          {token.symbol}
        </Field>
        <Field label="Share of supply">
          <span className="font-mono">{token.lpLockedPercent}%</span> of total
          supply
        </Field>
      </dl>

      <div className="mt-6 rounded-[var(--radius-base)] bg-[var(--color-panel-sunken)] p-4">
        <p className="text-[length:var(--font-size-label)] font-semibold uppercase tracking-[var(--letter-spacing-label)] text-[var(--color-text-muted)]">
          Unlocks in
        </p>
        <CountdownTimer
          targetDate={token.lpUnlockDate}
          fallbackLabel={`on ${unlockDate}`}
          className="mt-1 block font-mono text-[length:var(--font-size-body-lead)] font-medium text-[var(--color-accent-teal-deep)]"
        />
      </div>

      <a
        href={token.lpLockerUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="underline-draw mt-5 inline-flex items-center gap-1.5 rounded-[var(--radius-floor)] text-[length:var(--font-size-body)] font-medium text-[var(--color-accent-teal-deep)] outline-none focus-visible:shadow-[var(--shadow-focus-ring)]"
      >
        View the lock on {token.lpLockerName}
        <ExternalLink className="size-[0.95em]" aria-hidden="true" />
      </a>
    </div>
  );
}
