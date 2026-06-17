// Pre-computed mock simulation data for the anti-bot demo (/demo).
//
// This is NOT adapter data: it is a self-contained, hardcoded simulation that
// runs entirely client-side with no blockchain connection and no real tokens.
// It lives co-located with the demo components on purpose; no other page reads
// it, and the demo brief specifies a fixed seed so the numbers stay internally
// consistent for the skeptics (Marcus, Devon) who scrutinize the supply math.
//
// All figures below are derived directly from the per-wallet records so that
// every on-screen number reconciles:
//   total attempted = 1,100,000  (22% of the 5,000,000 simulated supply)
//   intercepted by the decaying tax = 665,000  (60.5% of attempted)
//   kept by snipers after tax = 435,000  (8.7% of supply)
//   protection score = 91.3%  (100% minus 8.7%)

export type AntiBotMode = "decaying" | "flat" | "none";

export type SniperOutcome = "blocked" | "taxed" | "passed";

/** A single sniper wallet's attempt, as seeded in the brief. */
export interface SniperSeed {
  /** Truncated display address (first 6 + last 4), Spline Sans Mono. */
  readonly address: string;
  /** Full address, exposed for the copy-to-clipboard affordance. */
  readonly fullAddress: string;
  /** Block in which the wallet attempts to buy (0 through 4). */
  readonly block: number;
  /** Tokens the wallet attempts to buy. */
  readonly tokensAttempted: number;
  /** Decaying-tax rate applied at that block, as a percentage. */
  readonly decayingTaxPercent: number;
}

/** A resolved log entry for one wallet under the active mode. */
export interface SniperEntry extends SniperSeed {
  readonly taxPercent: number;
  readonly tokensReceived: number;
  readonly tokensTaxed: number;
  readonly outcome: SniperOutcome;
}

/** Total simulated token supply (used for the "% of supply" framing). */
export const TOTAL_SUPPLY = 5_000_000;

/** The flat-tax mode rate, per the brief's segmented control. */
export const FLAT_TAX_PERCENT = 20;

/**
 * The decaying sniper-tax schedule the simulation models. Shown to the user so
 * Marcus and Devon can cross-reference the per-block tax against each entry.
 */
export const DECAYING_TAX_SCHEDULE = [
  { range: "Blocks 0 to 4", rate: 85 },
  { range: "Blocks 5 to 10", rate: 50 },
  { range: "Blocks 11 to 19", rate: 20 },
  { range: "Block 20 onward", rate: 0 },
] as const;

/** Five seeded sniper wallets, fixed addresses, from the demo brief. */
export const SNIPER_SEEDS: readonly SniperSeed[] = [
  // wallet1: 200,000 attempted @ 85% -> keeps 30,000
  {
    address: "0x4f2a8e...a1d3",
    fullAddress: "0x4f2a8e1c3d7b9a0f5e82c6b1d3a4f9e2c7b0a1d3",
    block: 0,
    tokensAttempted: 200_000,
    decayingTaxPercent: 85,
  },
  // wallet2: 180,000 attempted @ 85% -> keeps 27,000
  {
    address: "0x7c9b2f...0f57",
    fullAddress: "0x7c9b2f4e1a8d3c6f0b5e9a2d7f4c1b8e3a6d0f57",
    block: 1,
    tokensAttempted: 180_000,
    decayingTaxPercent: 85,
  },
  // wallet3: 120,000 attempted @ 85% -> keeps 18,000
  {
    address: "0xb3e6d0...e3b9",
    fullAddress: "0xb3e6d0a9c4f8e2b1d7a3f5c9e0b2d4a6f8c1e3b9",
    block: 3,
    tokensAttempted: 120_000,
    decayingTaxPercent: 85,
  },
  // wallet4: 400,000 attempted @ 50% -> keeps 200,000
  {
    address: "0x2d5a9f...6d24",
    fullAddress: "0x2d5a9f1e8c4b7d3a0f6e2c8b5d1a4f7e9c3b6d24",
    block: 8,
    tokensAttempted: 400_000,
    decayingTaxPercent: 50,
  },
  // wallet5: 200,000 attempted @ 20% -> keeps 160,000
  // Total kept: 435,000 / 5,000,000 = 8.7% to snipers -> 91.3% protection score
  {
    address: "0x9e1c4b...d0e9",
    fullAddress: "0x9e1c4b7f2a5d8e3c0b6f4a9d2e8b1c5f7a3d0e9b",
    block: 14,
    tokensAttempted: 200_000,
    decayingTaxPercent: 20,
  },
] as const;

/**
 * The protection score for the canonical run (5 wallets, decaying tax).
 * Computed from the seed data so it cannot drift if seeds change.
 */
function computeProtectionScore(): number {
  const kept = SNIPER_SEEDS.reduce((sum, seed) => {
    return sum + Math.round(seed.tokensAttempted * (1 - seed.decayingTaxPercent / 100));
  }, 0);
  return parseFloat(((1 - kept / TOTAL_SUPPLY) * 100).toFixed(1));
}

export const PROTECTION_SCORE = computeProtectionScore();

/** Round to whole tokens; the simulation never shows fractional tokens. */
function roundTokens(value: number): number {
  return Math.round(value);
}

/**
 * Classify an outcome from the effective tax. Per the brief: an entry is
 * "Blocked by Tax" when its receipt falls below 30% of the attempt (the tax
 * took the majority), "Heavily Taxed" for mid-range outcomes, and
 * "Passed Through" only in the no-protection comparison mode.
 */
function classify(taxPercent: number, mode: AntiBotMode): SniperOutcome {
  if (mode === "none") return "passed";
  const receivedFraction = 1 - taxPercent / 100;
  return receivedFraction < 0.3 ? "blocked" : "taxed";
}

/** Resolve one seed into a log entry under the active anti-bot mode. */
export function resolveEntry(seed: SniperSeed, mode: AntiBotMode): SniperEntry {
  const taxPercent =
    mode === "none" ? 0 : mode === "flat" ? FLAT_TAX_PERCENT : seed.decayingTaxPercent;
  const tokensReceived = roundTokens(seed.tokensAttempted * (1 - taxPercent / 100));
  const tokensTaxed = seed.tokensAttempted - tokensReceived;
  return {
    ...seed,
    taxPercent,
    tokensReceived,
    tokensTaxed,
    outcome: classify(taxPercent, mode),
  };
}

/**
 * Build the ordered list of entries for a run of `walletCount` wallets under
 * `mode`. Wallets are taken in seeded order (first N), per the brief: "Below 5,
 * the first N are shown." The slider is capped to the seed count so the data
 * stays fixed and believable rather than synthesised.
 */
export function buildEntries(walletCount: number, mode: AntiBotMode): SniperEntry[] {
  const count = Math.max(1, Math.min(walletCount, SNIPER_SEEDS.length));
  return SNIPER_SEEDS.slice(0, count).map((seed) => resolveEntry(seed, mode));
}

/** Aggregate totals for a resolved run, computed from the entries themselves. */
export interface RunTotals {
  readonly attempted: number;
  readonly received: number;
  readonly taxed: number;
  /** Percentage of attempted volume the tax intercepted (0 to 100). */
  readonly interceptedPercentOfAttempted: number;
  /** Snipers' kept tokens as a percentage of total supply. */
  readonly keptPercentOfSupply: number;
  /** Snipers' attempted tokens as a percentage of total supply. */
  readonly attemptedPercentOfSupply: number;
}

export function computeTotals(entries: readonly SniperEntry[]): RunTotals {
  const attempted = entries.reduce((sum, e) => sum + e.tokensAttempted, 0);
  const received = entries.reduce((sum, e) => sum + e.tokensReceived, 0);
  const taxed = attempted - received;
  return {
    attempted,
    received,
    taxed,
    interceptedPercentOfAttempted: attempted === 0 ? 0 : (taxed / attempted) * 100,
    keptPercentOfSupply: (received / TOTAL_SUPPLY) * 100,
    attemptedPercentOfSupply: (attempted / TOTAL_SUPPLY) * 100,
  };
}

/** Format a token count with thousands separators (en-US, stable for SSR). */
export function formatTokens(value: number): string {
  return value.toLocaleString("en-US");
}

/** Format a percentage to one decimal place. */
export function formatPercent(value: number): string {
  return `${value.toFixed(1)}%`;
}
