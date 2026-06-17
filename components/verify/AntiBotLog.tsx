import { ShieldCheck } from "lucide-react";
import type { SniperLogEntry, Token } from "@/lib/data";
import { AddressPill } from "./AddressPill";

const fmt = new Intl.NumberFormat("en-US");

function AggregateLine({ token }: { token: Token }) {
  return (
    <div className="mb-5 flex items-start gap-3 rounded-[var(--radius-base)] bg-[var(--color-success-subtle)] p-4 ring-1 ring-[var(--color-success-border)]">
      <ShieldCheck
        className="mt-0.5 size-5 shrink-0 text-[var(--color-success-text)]"
        aria-hidden="true"
      />
      <p className="text-[length:var(--font-size-body)] leading-snug text-[var(--color-success-text)]">
        <span className="font-semibold">
          {token.sniperWalletsCaught} sniper{" "}
          {token.sniperWalletsCaught === 1 ? "wallet" : "wallets"} caught at
          launch.
        </span>{" "}
        Approximately {fmt.format(token.sniperTokensProtected)} {token.symbol}{" "}
        was redirected from bots to real buyers.
      </p>
    </div>
  );
}

/** Desktop and tablet: a real table. Scrolls horizontally as a safety net so a
 *  narrow tablet never clips a column; the mobile card view takes over below sm. */
function LogTable({ rows, symbol }: { rows: SniperLogEntry[]; symbol: string }) {
  return (
    <div className="overflow-x-auto rounded-[var(--radius-base)] ring-1 ring-[var(--color-border)]">
      <table className="w-full min-w-[640px] border-collapse text-left">
        <caption className="sr-only">
          Sniper wallets caught at launch, with block number, tokens attempted,
          tax applied, and net tokens received.
        </caption>
        <thead>
          <tr className="bg-[var(--color-panel-sunken)]">
            <th
              scope="col"
              className="px-4 py-3 text-[length:var(--font-size-label)] font-semibold uppercase tracking-[var(--letter-spacing-label)] text-[var(--color-text-muted)]"
            >
              Wallet
            </th>
            <th
              scope="col"
              className="px-4 py-3 text-[length:var(--font-size-label)] font-semibold uppercase tracking-[var(--letter-spacing-label)] text-[var(--color-text-muted)]"
            >
              Block
            </th>
            <th
              scope="col"
              className="px-4 py-3 text-right text-[length:var(--font-size-label)] font-semibold uppercase tracking-[var(--letter-spacing-label)] text-[var(--color-text-muted)]"
            >
              Attempted
            </th>
            <th
              scope="col"
              className="px-4 py-3 text-right text-[length:var(--font-size-label)] font-semibold uppercase tracking-[var(--letter-spacing-label)] text-[var(--color-text-muted)]"
            >
              Tax applied
            </th>
            <th
              scope="col"
              className="px-4 py-3 text-right text-[length:var(--font-size-label)] font-semibold uppercase tracking-[var(--letter-spacing-label)] text-[var(--color-text-muted)]"
            >
              Net received
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={row.walletAddress}
              className={
                i % 2 === 1 ? "bg-[var(--color-panel-sunken)]/55" : undefined
              }
            >
              <td className="px-4 py-3 align-middle">
                <AddressPill
                  address={row.walletAddress}
                  copyLabel={`Copy sniper wallet address ${row.walletAddress}`}
                />
              </td>
              <td className="px-4 py-3 align-middle font-mono text-[length:var(--font-size-mono)] text-[var(--color-text)]">
                {fmt.format(row.blockNumber)}
              </td>
              <td className="px-4 py-3 text-right align-middle font-mono text-[length:var(--font-size-mono)] text-[var(--color-text)]">
                {fmt.format(row.tokensAttempted)}
              </td>
              <td className="px-4 py-3 text-right align-middle">
                <span className="inline-flex items-center gap-2 font-mono text-[length:var(--font-size-mono)] font-medium text-[var(--color-coral-deep)]">
                  {row.taxApplied}%
                  <span className="rounded-[var(--radius-floor)] bg-[var(--color-danger-subtle)] px-1.5 py-0.5 font-sans text-[0.6875rem] font-semibold uppercase tracking-wide text-[var(--color-danger-text)]">
                    Caught
                  </span>
                </span>
              </td>
              <td className="px-4 py-3 text-right align-middle font-mono text-[length:var(--font-size-mono)] text-[var(--color-text)]">
                {fmt.format(row.tokensReceived)} {symbol}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Mobile: each sniper as a stacked card with the four fields. */
function LogCards({ rows, symbol }: { rows: SniperLogEntry[]; symbol: string }) {
  return (
    <ul className="flex flex-col gap-3">
      {rows.map((row) => (
        <li
          key={row.walletAddress}
          className="rounded-[var(--radius-base)] bg-[var(--color-panel-sunken)] p-4"
        >
          <div className="mb-3 flex items-center justify-between gap-2">
            <AddressPill
              address={row.walletAddress}
              copyLabel={`Copy sniper wallet address ${row.walletAddress}`}
            />
            <span className="rounded-[var(--radius-floor)] bg-[var(--color-danger-subtle)] px-2 py-0.5 text-[0.6875rem] font-semibold uppercase tracking-wide text-[var(--color-danger-text)]">
              Caught
            </span>
          </div>
          <dl className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
            <div>
              <dt className="text-[length:var(--font-size-label)] uppercase tracking-[var(--letter-spacing-label)] text-[var(--color-text-muted)]">
                Block
              </dt>
              <dd className="font-mono text-[var(--color-text)]">
                {fmt.format(row.blockNumber)}
              </dd>
            </div>
            <div>
              <dt className="text-[length:var(--font-size-label)] uppercase tracking-[var(--letter-spacing-label)] text-[var(--color-text-muted)]">
                Tax applied
              </dt>
              <dd className="font-mono font-medium text-[var(--color-coral-deep)]">
                {row.taxApplied}%
              </dd>
            </div>
            <div>
              <dt className="text-[length:var(--font-size-label)] uppercase tracking-[var(--letter-spacing-label)] text-[var(--color-text-muted)]">
                Attempted
              </dt>
              <dd className="font-mono text-[var(--color-text)]">
                {fmt.format(row.tokensAttempted)}
              </dd>
            </div>
            <div>
              <dt className="text-[length:var(--font-size-label)] uppercase tracking-[var(--letter-spacing-label)] text-[var(--color-text-muted)]">
                Net received
              </dt>
              <dd className="font-mono text-[var(--color-text)]">
                {fmt.format(row.tokensReceived)} {symbol}
              </dd>
            </div>
          </dl>
        </li>
      ))}
    </ul>
  );
}

/** Zero-sniper delight state. */
function EmptyState() {
  return (
    <div className="flex items-center gap-3 rounded-[var(--radius-base)] bg-[var(--color-success-subtle)] p-5 ring-1 ring-[var(--color-success-border)]">
      <ShieldCheck
        className="size-6 shrink-0 text-[var(--color-success-text)]"
        aria-hidden="true"
      />
      <p className="text-[length:var(--font-size-body-lead)] leading-snug text-[var(--color-success-text)]">
        No sniper wallets detected. Every token at launch reached a real buyer.
      </p>
    </div>
  );
}

export function AntiBotLog({ token }: { token: Token }) {
  const rows = token.sniperLog;

  if (rows.length === 0) {
    return <EmptyState />;
  }

  return (
    <div>
      <AggregateLine token={token} />
      <div className="hidden sm:block">
        <LogTable rows={rows} symbol={token.symbol} />
      </div>
      <div className="sm:hidden">
        <LogCards rows={rows} symbol={token.symbol} />
      </div>
    </div>
  );
}
