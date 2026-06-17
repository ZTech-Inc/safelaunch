"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUp, ChevronsUpDown, Search, X } from "lucide-react";
import type { Chain, Token } from "@/lib/data";
import { cn } from "@/lib/utils";
import { ShieldSeal } from "./shield-seal";
import { CopyAddress } from "./copy-address";
import {
  ChainBadge,
  LockBadge,
  RenouncedBadge,
  VerdictBadge,
} from "./status-badges";

// ----------------------------------------------------------------------------
// Formatting helpers (deterministic, so server and client render identically)
// ----------------------------------------------------------------------------

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

/** "2025-10-14" -> "14 Oct 2025" (full launch date). */
function formatFullDate(iso: string): string {
  const [y, m, d] = iso.slice(0, 10).split("-").map(Number);
  if (!y || !m || !d) return iso;
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

/** "2026-10-14T00:00:00Z" -> "Oct 2026" (compact unlock month). */
function formatMonthYear(iso: string): string {
  const [y, m] = iso.slice(0, 10).split("-").map(Number);
  if (!y || !m) return iso;
  return `${MONTHS[m - 1]} ${y}`;
}

// ----------------------------------------------------------------------------
// Sorting
// ----------------------------------------------------------------------------

type SortKey = "launchDate" | "sniperWalletsCaught" | "lockStatus" | "renounced";
type SortDir = "asc" | "desc";

const CHAINS: Chain[] = ["ETH", "BSC", "SOL"];

function compareTokens(a: Token, b: Token, key: SortKey): number {
  switch (key) {
    case "launchDate":
      return a.launchDate.localeCompare(b.launchDate);
    case "sniperWalletsCaught":
      return a.sniperWalletsCaught - b.sniperWalletsCaught;
    case "lockStatus":
      // Lock status sorts by locker name; tie-break by date.
      return a.lpLockerName.localeCompare(b.lpLockerName) || a.launchDate.localeCompare(b.launchDate);
    case "renounced":
      // Renounced tokens rank above pending; tie-break by date.
      if (a.ownerRenounced !== b.ownerRenounced) {
        return a.ownerRenounced ? 1 : -1;
      }
      return a.launchDate.localeCompare(b.launchDate);
  }
}

// ----------------------------------------------------------------------------
// Sortable column header
// ----------------------------------------------------------------------------

function SortHeader({
  label,
  columnKey,
  activeKey,
  dir,
  onSort,
  align = "left",
  className,
}: {
  label: string;
  columnKey: SortKey;
  activeKey: SortKey;
  dir: SortDir;
  onSort: (key: SortKey) => void;
  align?: "left" | "right";
  className?: string;
}) {
  const isActive = activeKey === columnKey;
  return (
    <th scope="col" className={cn("px-4 py-3", className)}>
      <button
        type="button"
        onClick={() => onSort(columnKey)}
        aria-label={`Sort by ${label}${isActive ? (dir === "asc" ? ", ascending" : ", descending") : ""}`}
        className={cn(
          "group/sort inline-flex items-center gap-1.5",
          "text-[0.75rem] font-semibold uppercase tracking-[0.06em]",
          "outline-none focus-visible:shadow-[var(--shadow-focus-ring)] rounded-[6px]",
          "transition-colors duration-[var(--motion-duration-fast)] [transition-timing-function:var(--motion-ease-out)]",
          isActive
            ? "text-[var(--color-text)]"
            : "text-[var(--color-text-muted)] hover:text-[var(--color-text)]",
          align === "right" && "flex-row-reverse",
        )}
      >
        {label}
        {isActive ? (
          dir === "asc" ? (
            <ArrowUp className="size-3.5 text-[var(--color-accent-teal-deep)] dark:text-[var(--color-accent-teal-soft)]" aria-hidden="true" />
          ) : (
            <ArrowDown className="size-3.5 text-[var(--color-accent-teal-deep)] dark:text-[var(--color-accent-teal-soft)]" aria-hidden="true" />
          )
        ) : (
          <ChevronsUpDown
            className="size-3.5 opacity-0 transition-opacity group-hover/sort:opacity-60"
            aria-hidden="true"
          />
        )}
      </button>
    </th>
  );
}

// ----------------------------------------------------------------------------
// Verified marker (shield-seal + label), shared by table row and card
// ----------------------------------------------------------------------------

function VerifiedMark({ size = 20 }: { size?: number }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <ShieldSeal size={size} />
      <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.06em] text-[var(--color-accent-teal-deep)] dark:text-[var(--color-accent-teal-soft)]">
        Verified
      </span>
    </span>
  );
}

// ----------------------------------------------------------------------------
// Main component
// ----------------------------------------------------------------------------

export function TokenTable({ tokens }: { tokens: Token[] }) {
  const [query, setQuery] = useState("");
  const [activeChains, setActiveChains] = useState<Set<Chain>>(new Set());
  const [sortKey, setSortKey] = useState<SortKey>("launchDate");
  const [sortDir, setSortDir] = useState<SortDir>("desc");

  function handleSort(key: SortKey) {
    if (key === sortKey) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      // Sensible default direction per column: dates and counts read best
      // newest / highest first; lock status reads best clear-first.
      setSortDir(key === "lockStatus" ? "asc" : "desc");
    }
  }

  function toggleChain(chain: Chain) {
    setActiveChains((prev) => {
      const next = new Set(prev);
      if (next.has(chain)) next.delete(chain);
      else next.add(chain);
      return next;
    });
  }

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = tokens.filter((t) => {
      const chainOk = activeChains.size === 0 || activeChains.has(t.chain);
      if (!chainOk) return false;
      if (!q) return true;
      return (
        t.name.toLowerCase().includes(q) ||
        t.symbol.toLowerCase().includes(q) ||
        t.contractAddress.toLowerCase().includes(q)
      );
    });
    const sorted = [...filtered].sort((a, b) => compareTokens(a, b, sortKey));
    if (sortDir === "desc") sorted.reverse();
    return sorted;
  }, [tokens, query, activeChains, sortKey, sortDir]);

  return (
    <div>
      {/* Sticky search + filter chips. Warm paper, never glassy on scroll. */}
      <div className="sticky top-[64px] z-30 -mx-[clamp(1.25rem,5vw,3rem)] mb-[var(--space-md)] border-b border-[var(--color-border)] bg-[var(--color-ground)] px-[clamp(1.25rem,5vw,3rem)] py-[var(--space-sm)]">
        <div className="flex flex-col gap-[var(--space-xs)]">
          {/* Search input */}
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 size-[1.125rem] -translate-y-1/2 text-[var(--color-text-muted)]"
              aria-hidden="true"
            />
            <label htmlFor="token-search" className="sr-only">
              Search by token name or address
            </label>
            <input
              id="token-search"
              type="text"
              inputMode="search"
              autoComplete="off"
              spellCheck={false}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by token name or address"
              className={cn(
                "w-full rounded-[var(--radius-sm)] border border-[var(--color-border)]",
                "bg-[var(--color-panel)] py-3.5 pl-11 pr-12",
                "text-[0.9375rem] text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]",
                "outline-none transition-[border-color,box-shadow] duration-[var(--motion-duration-fast)]",
                "focus:border-[var(--color-accent-teal)] focus-visible:shadow-[var(--shadow-focus-ring)]",
              )}
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className={cn(
                  "press-scale absolute right-2 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center",
                  "rounded-[8px] text-[var(--color-text-muted)] hover:text-[var(--color-text)]",
                  "outline-none focus-visible:shadow-[var(--shadow-focus-ring)]",
                )}
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Chain filter chips + result count */}
          <div className="flex items-center gap-3">
            <div
              className="flex min-w-0 flex-1 items-center gap-2 overflow-x-auto pb-0.5"
              role="group"
              aria-label="Filter by chain"
            >
              <ChainChip
                label="All"
                active={activeChains.size === 0}
                onClick={() => setActiveChains(new Set())}
              />
              {CHAINS.map((chain) => (
                <ChainChip
                  key={chain}
                  label={chain}
                  active={activeChains.has(chain)}
                  onClick={() => toggleChain(chain)}
                />
              ))}
            </div>
            <span
              className="shrink-0 whitespace-nowrap text-[0.8125rem] text-[var(--color-text-muted)]"
              aria-live="polite"
            >
              {visible.length} {visible.length === 1 ? "launch" : "launches"}
            </span>
          </div>
        </div>
      </div>

      {visible.length === 0 ? (
        <EmptyState />
      ) : (
        <>
          {/* Desktop table (lg and up) */}
          <div className="hidden overflow-x-auto rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-panel)] shadow-[var(--shadow-resting-soft)] lg:block">
            <table className="w-full table-fixed border-collapse text-left">
              <colgroup>
                <col className="w-[24%]" />
                <col className="w-[7%]" />
                <col className="w-[7%]" />
                <col className="w-[11%]" />
                <col className="w-[13%]" />
                <col className="w-[10%]" />
                <col className="w-[10%]" />
                <col className="w-[8%]" />
                <col className="w-[10%]" />
              </colgroup>
              <thead>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-panel-sunken)]/40">
                  <th scope="col" className="px-4 py-3 text-[0.75rem] font-semibold uppercase tracking-[0.06em] text-[var(--color-text-muted)]">
                    Token
                  </th>
                  <th scope="col" className="px-4 py-3 text-[0.75rem] font-semibold uppercase tracking-[0.06em] text-[var(--color-text-muted)]">
                    Symbol
                  </th>
                  <th scope="col" className="px-4 py-3 text-[0.75rem] font-semibold uppercase tracking-[0.06em] text-[var(--color-text-muted)]">
                    Chain
                  </th>
                  <SortHeader label="Launch" columnKey="launchDate" activeKey={sortKey} dir={sortDir} onSort={handleSort} />
                  <SortHeader label="Lock status" columnKey="lockStatus" activeKey={sortKey} dir={sortDir} onSort={handleSort} />
                  <th scope="col" className="px-4 py-3 text-[0.75rem] font-semibold uppercase tracking-[0.06em] text-[var(--color-text-muted)]">
                    LP unlocks
                  </th>
                  <SortHeader label="Renounced" columnKey="renounced" activeKey={sortKey} dir={sortDir} onSort={handleSort} />
                  <SortHeader label="Snipers" columnKey="sniperWalletsCaught" activeKey={sortKey} dir={sortDir} onSort={handleSort} align="right" />
                  <th scope="col" className="px-4 py-3">
                    <span className="sr-only">View proof</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {visible.map((token) => (
                  <TokenRow key={token.id} token={token} />
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile + mid cards (below lg) */}
          <div className="grid grid-cols-1 gap-[var(--space-sm)] md:grid-cols-2 lg:hidden">
            {visible.map((token) => (
              <TokenCard key={token.id} token={token} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

// ----------------------------------------------------------------------------
// Filter chip
// ----------------------------------------------------------------------------

function ChainChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "shrink-0 rounded-[var(--radius-pill)] border px-4 py-1.5",
        "text-[0.8125rem] font-semibold tracking-[0.02em]",
        "outline-none transition-colors duration-[var(--motion-duration-fast)] [transition-timing-function:var(--motion-ease-out)]",
        "focus-visible:shadow-[var(--shadow-focus-ring)]",
        active
          ? "border-transparent bg-[var(--color-accent-teal-deep)] text-[var(--color-cream-text)]"
          : "border-[var(--color-border)] bg-[var(--color-panel)] text-[var(--color-text-muted)] hover:border-[var(--color-accent-teal)] hover:text-[var(--color-text)]",
      )}
    >
      {label}
    </button>
  );
}

// ----------------------------------------------------------------------------
// Desktop table row
// ----------------------------------------------------------------------------

function TokenRow({ token }: { token: Token }) {
  const href = `/verify/${token.slug}`;
  return (
    <tr className="group/row border-b border-[var(--color-border)] transition-colors duration-[var(--motion-duration-fast)] [transition-timing-function:var(--motion-ease-out)] last:border-0 hover:bg-[var(--color-panel-sunken)]/55">
      {/* Token name + address sub-line + verified mark */}
      <td className="px-4 py-4 align-top">
        <Link href={href} className="block outline-none focus-visible:shadow-[var(--shadow-focus-ring)] rounded-[8px]">
          <span className="flex items-center gap-2">
            <span className="truncate font-heading text-[1.0625rem] font-semibold text-[var(--color-text)] group-hover/row:text-[var(--color-accent-teal-deep)]">
              {token.name}
            </span>
            <ShieldSeal size={18} />
          </span>
          <span className="mt-0.5 block text-[0.6875rem] font-semibold uppercase tracking-[0.06em] text-[var(--color-accent-teal-deep)] dark:text-[var(--color-accent-teal-soft)]">
            Verified
          </span>
        </Link>
        <div className="mt-1.5">
          <CopyAddress address={token.contractAddress} label={token.name} />
        </div>
      </td>

      {/* Symbol */}
      <td className="px-4 py-4 align-top">
        <Link href={href} className="block">
          <span className="text-[0.8125rem] font-semibold uppercase tracking-[0.04em] text-[var(--color-text-muted)]">
            {token.symbol}
          </span>
        </Link>
      </td>

      {/* Chain */}
      <td className="px-4 py-4 align-top">
        <ChainBadge chain={token.chain} />
      </td>

      {/* Launch date */}
      <td className="px-4 py-4 align-top">
        <Link href={href} className="block text-[0.875rem] text-[var(--color-text)]">
          {formatFullDate(token.launchDate)}
        </Link>
      </td>

      {/* Lock status: badge + locker + unlock beneath */}
      <td className="px-4 py-4 align-top">
        <LockBadge />
        <span className="mt-1 block text-[0.75rem] text-[var(--color-text-muted)]">
          via {token.lpLockerName}
        </span>
      </td>

      {/* LP unlocks */}
      <td className="px-4 py-4 align-top">
        <Link href={href} className="block text-[0.875rem] text-[var(--color-text)]">
          {formatMonthYear(token.lpUnlockDate)}
        </Link>
      </td>

      {/* Renounced */}
      <td className="px-4 py-4 align-top">
        <RenouncedBadge renounced={token.ownerRenounced} />
      </td>

      {/* Snipers caught */}
      <td className="px-4 py-4 text-right align-top">
        <Link href={href} className="block">
          <span
            className={cn(
              "font-mono text-[0.9375rem]",
              token.sniperWalletsCaught > 0
                ? "text-[var(--color-text)]"
                : "text-[var(--color-text-muted)]",
            )}
          >
            {token.sniperWalletsCaught}
          </span>
        </Link>
      </td>

      {/* View proof */}
      <td className="px-4 py-4 text-right align-top">
        <Link
          href={href}
          className={cn(
            "inline-flex items-center gap-1 whitespace-nowrap text-[0.8125rem] font-semibold",
            "text-[var(--color-accent-teal-deep)] dark:text-[var(--color-accent-teal-soft)]",
            "outline-none focus-visible:shadow-[var(--shadow-focus-ring)] rounded-[6px]",
            "transition-colors duration-[var(--motion-duration-fast)] hover:text-[var(--color-accent-teal)]",
          )}
        >
          View proof
          <ArrowRight className="size-3.5 transition-transform duration-[var(--motion-duration-fast)] group-hover/row:translate-x-0.5" aria-hidden="true" />
        </Link>
      </td>
    </tr>
  );
}

// ----------------------------------------------------------------------------
// Mobile / mid card
// ----------------------------------------------------------------------------

function TokenCard({ token }: { token: Token }) {
  const href = `/verify/${token.slug}`;
  return (
    <Link
      href={href}
      className={cn(
        "hover-lift group/card flex flex-col rounded-[var(--radius-card)] border border-[var(--color-border)]",
        "bg-[var(--color-panel)] p-[var(--space-sm)]",
        "outline-none focus-visible:shadow-[var(--shadow-focus-ring)]",
      )}
    >
      {/* Header: name + symbol + chain, verified mark */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate font-heading text-[1.25rem] font-semibold text-[var(--color-text)]">
            {token.name}
          </h3>
          <div className="mt-1 flex items-center gap-2">
            <span className="text-[0.8125rem] font-semibold uppercase tracking-[0.04em] text-[var(--color-text-muted)]">
              {token.symbol}
            </span>
            <ChainBadge chain={token.chain} />
          </div>
        </div>
        <VerifiedMark size={26} />
      </div>

      {/* Prominent status, the first content block after the name. The verdict
          badge already states "Locked + ...", so no separate Locked pill. */}
      <div className="mt-[var(--space-sm)] flex flex-wrap items-center gap-2">
        <VerdictBadge renounced={token.ownerRenounced} />
      </div>

      {/* Secondary detail row */}
      <dl className="mt-[var(--space-sm)] grid grid-cols-2 gap-x-4 gap-y-3 border-t border-[var(--color-border)] pt-[var(--space-sm)] text-[0.8125rem]">
        <div>
          <dt className="text-[var(--color-text-muted)]">Launched</dt>
          <dd className="mt-0.5 font-medium text-[var(--color-text)]">{formatFullDate(token.launchDate)}</dd>
        </div>
        <div>
          <dt className="text-[var(--color-text-muted)]">LP unlocks</dt>
          <dd className="mt-0.5 font-medium text-[var(--color-text)]">{formatMonthYear(token.lpUnlockDate)}</dd>
        </div>
        <div>
          <dt className="text-[var(--color-text-muted)]">Snipers caught</dt>
          <dd
            className={cn(
              "mt-0.5 font-mono",
              token.sniperWalletsCaught > 0
                ? "text-[var(--color-text)]"
                : "text-[var(--color-text-muted)]",
            )}
          >
            {token.sniperWalletsCaught}
          </dd>
        </div>
        <div>
          <dt className="text-[var(--color-text-muted)]">Renounced</dt>
          <dd className="mt-0.5">
            <RenouncedBadge renounced={token.ownerRenounced} />
          </dd>
        </div>
      </dl>

      {/* Address + View Proof */}
      <div className="mt-[var(--space-sm)] flex items-center justify-between gap-2 border-t border-[var(--color-border)] pt-[var(--space-sm)]">
        <CopyAddress address={token.contractAddress} label={token.name} />
        <span className="inline-flex items-center gap-1 whitespace-nowrap text-[0.8125rem] font-semibold text-[var(--color-accent-teal-deep)] dark:text-[var(--color-accent-teal-soft)]">
          View proof
          <ArrowRight className="size-3.5 transition-transform duration-[var(--motion-duration-fast)] group-hover/card:translate-x-0.5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

// ----------------------------------------------------------------------------
// Empty state (no search results)
// ----------------------------------------------------------------------------

function EmptyState() {
  return (
    <div className="flex flex-col items-center rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-panel)] px-[var(--space-md)] py-[var(--space-xl)] text-center shadow-[var(--shadow-resting-soft)]">
      <ShieldSeal size={40} className="opacity-40" />
      <h2 className="mt-[var(--space-sm)] font-heading text-[1.5rem] font-semibold text-[var(--color-text)]">
        No verified launches match your search
      </h2>
      <p className="mt-2 max-w-[44ch] text-[0.9375rem] leading-relaxed text-[var(--color-text-muted)]">
        Try adjusting your filters. Token addresses start with 0x on Ethereum and
        BSC, and token names are partial-match, so a few letters is enough.
      </p>
    </div>
  );
}
