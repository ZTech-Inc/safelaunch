import type {
  Chain,
  ReferralSource,
  Service,
  SniperTaxSchedule,
} from "@/lib/data/types";

export type TierSlug = Service["slug"];

/** A tier card's compact, scannable content for step 1. Long prose stays out of
 * cards; these are the brief's plain-language bullets (section 5). Price ranges
 * are read from the adapter at render time so they stay consistent with /pricing. */
export interface TierCardContent {
  slug: TierSlug;
  name: string;
  /** Two or three short bullets, what protection you get. */
  bullets: string[];
}

export const TIER_CARDS: TierCardContent[] = [
  {
    slug: "basic",
    name: "Verified Token",
    bullets: [
      "Clean, hardened ERC-20, BEP-20, or SPL contract",
      "Source verified on Etherscan or BscScan",
      "No hidden mint, no honeypot sell-block",
    ],
  },
  {
    slug: "standard",
    name: "Fair Launch",
    bullets: [
      "Everything in Verified Token",
      "Max-tx cap, cooldown blocks, and a decaying sniper tax tuned for your launch",
      "Liquidity locked with a public unlock-date verification page",
    ],
  },
  {
    slug: "premium",
    name: "Guarded Launch",
    bullets: [
      "Everything in Fair Launch",
      "Basic security review by a senior Solidity engineer",
      "Caught-sniper dashboard live after launch",
    ],
  },
  {
    slug: "retainer",
    name: "Post-Launch Monitoring",
    bullets: [
      "Verification page hosted and kept live",
      "Liquidity lock-status monitored and alerted",
      "Pairs with any launch tier",
    ],
  },
];

export interface ChainOption {
  value: Chain;
  label: string;
}

export const CHAIN_OPTIONS: ChainOption[] = [
  { value: "ETH", label: "Ethereum" },
  { value: "BSC", label: "BNB Smart Chain" },
  { value: "SOL", label: "Solana" },
];

export interface SniperTaxOption {
  value: SniperTaxSchedule;
  name: string;
  description: string;
}

/** Sniper tax schedules. Note: colons, not dashes (house style, no double-hyphen). */
export const SNIPER_TAX_OPTIONS: SniperTaxOption[] = [
  {
    value: "steep-decay",
    name: "Steep decay (recommended)",
    description:
      "85% on block 0, 50% by block 5, 20% by block 20, 0% after block 50. Strong early protection: snipers pay most of the tax, while normal buyers in the first few minutes pay a moderate tax that disappears quickly.",
  },
  {
    value: "moderate-decay",
    name: "Moderate decay",
    description:
      "50% on block 0, 25% by block 10, 0% after block 30. Balanced, and appropriate for tokens expecting an active early market.",
  },
  {
    value: "light-decay",
    name: "Light decay",
    description:
      "30% on block 0, 10% by block 5, 0% after block 20. Minimal disruption for experienced communities where whale protection matters more than sniper resistance.",
  },
  {
    value: "custom",
    name: "Custom (Sentinel Forge will finalize with you)",
    description:
      "If your launch has specific parameters, select this and note your requirements in the next step.",
  },
];

export interface ReferralOption {
  value: ReferralSource;
  label: string;
}

export const REFERRAL_OPTIONS: ReferralOption[] = [
  { value: "twitter-x", label: "Twitter / X" },
  { value: "telegram", label: "Telegram" },
  { value: "friend", label: "Friend or referral" },
  { value: "reddit", label: "Reddit" },
  { value: "google", label: "Google search" },
  { value: "other", label: "Other" },
];

export const STEP_LABELS = [
  "Choose your tier",
  "Token details",
  "Anti-bot setup",
  "Your details",
] as const;

/** Format a service's price range for a tier card, e.g. "$600 to $1,500" or
 * "$900 / mo". Reads from the adapter-sourced Service so it never drifts. */
export function formatPriceRange(service: Service): string {
  const fmt = (n: number) => `$${n.toLocaleString("en-US")}`;
  if (service.priceIsMonthly) {
    return service.priceMin === service.priceMax
      ? `${fmt(service.priceMin)} / mo`
      : `${fmt(service.priceMin)} to ${fmt(service.priceMax)} / mo`;
  }
  return service.priceMin === service.priceMax
    ? fmt(service.priceMin)
    : `${fmt(service.priceMin)} to ${fmt(service.priceMax)}`;
}

/** Group digits in threes with commas, stripping non-digits. Returns "" for no
 * digits. Caps at 1 quadrillion (16 digits) per the brief. */
export function formatSupply(raw: string): string {
  const digits = raw.replace(/\D/g, "").slice(0, 16);
  if (digits === "") return "";
  return Number(digits).toLocaleString("en-US");
}

/** Strip commas back to the raw integer string for state/submission. */
export function stripSupply(formatted: string): string {
  return formatted.replace(/\D/g, "");
}
