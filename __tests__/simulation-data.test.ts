import { describe, it, expect } from "vitest";
import {
  buildEntries,
  computeTotals,
  TOTAL_SUPPLY,
  PROTECTION_SCORE,
  SNIPER_SEEDS,
} from "@/components/demo/simulation-data";

describe("simulation math", () => {
  it("protection score is 91.3", () => {
    expect(PROTECTION_SCORE).toBe(91.3);
  });

  it("decaying mode: snipers keep exactly 8.7% of supply", () => {
    const entries = buildEntries(5, "decaying");
    const totals = computeTotals(entries);
    const snipedPercent = parseFloat(totals.keptPercentOfSupply.toFixed(1));
    expect(snipedPercent).toBe(8.7);
  });

  it("buildEntries respects walletCount", () => {
    expect(buildEntries(1, "decaying")).toHaveLength(1);
    expect(buildEntries(5, "decaying")).toHaveLength(5);
    // Asking for more than SNIPER_SEEDS.length caps to the seed count.
    expect(buildEntries(99, "decaying")).toHaveLength(SNIPER_SEEDS.length);
  });

  it("none mode: no tax applied", () => {
    const entries = buildEntries(5, "none");
    entries.forEach((e) => {
      expect(e.tokensReceived).toBe(e.tokensAttempted);
      expect(e.taxPercent).toBe(0);
    });
  });

  it("flat mode: all wallets get 20% tax", () => {
    const entries = buildEntries(5, "flat");
    entries.forEach((e) => {
      expect(e.taxPercent).toBe(20);
      expect(e.tokensReceived).toBe(Math.round(e.tokensAttempted * 0.8));
    });
  });

  it("computeTotals reconciles attempted = received + taxed", () => {
    const entries = buildEntries(5, "decaying");
    const totals = computeTotals(entries);
    expect(totals.attempted).toBe(totals.received + totals.taxed);
  });

  it("TOTAL_SUPPLY matches the simulation framing", () => {
    expect(TOTAL_SUPPLY).toBe(5_000_000);
  });
});
