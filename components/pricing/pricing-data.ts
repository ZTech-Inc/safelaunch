import type { Service } from "@/lib/data/types";

// Presentation helpers for the /pricing surface. These derive page-specific
// display values from the adapter's Service records and from the confirmed
// pricing brief. Kept JSX-free so both the server page and the client tier/table
// components can import them.

/** Format a USD figure with no cents: 1500 -> "$1,500". */
export function formatUsd(n: number): string {
  return `$${n.toLocaleString("en-US")}`;
}

/**
 * The price range exactly as the brief wants it read: "$200 to $400", or
 * "$99 to $199 / mo" for the recurring retainer. A single-value price collapses
 * to one figure.
 */
export function priceRange(service: Service): string {
  const suffix = service.priceIsMonthly ? " / mo" : "";
  if (service.priceMin === service.priceMax) {
    return `${formatUsd(service.priceMin)}${suffix}`;
  }
  return `${formatUsd(service.priceMin)} to ${formatUsd(service.priceMax)}${suffix}`;
}

/**
 * The canonical delivery label per the confirmed brief, keyed by tier slug so
 * it stays correct independent of the shared deliveryDays field (which other
 * surfaces tune for their own copy). BASIC 48h, STANDARD 72h, PREMIUM 5 days.
 */
const DELIVERY_BY_SLUG: Record<Service["slug"], string> = {
  basic: "48 hours",
  standard: "72 hours",
  premium: "5 days",
  retainer: "Ongoing, monthly",
};

export function deliveryLabel(service: Service): string {
  return DELIVERY_BY_SLUG[service.slug];
}

/** Route a tier card's CTA to the intake wizard with the tier pre-selected. */
export function startHref(slug: Service["slug"]): string {
  return `/start?tier=${slug}`;
}

/** The CTA label per tier, verb + object, matching the brief. */
const CTA_BY_SLUG: Record<Service["slug"], string> = {
  basic: "Start My Verified Launch",
  standard: "Start My Fair Launch",
  premium: "Start My Guarded Launch",
  retainer: "Talk to us about retainer pricing",
};

export function ctaLabel(slug: Service["slug"]): string {
  return CTA_BY_SLUG[slug];
}

// --- Feature comparison matrix (from the confirmed brief) -------------------
// The brief specifies 15 comparison rows across BASIC / STANDARD / PREMIUM
// (RETAINER is a recurring add-on and is excluded). Fourteen rows are
// include/exclude booleans; the "Delivery time" row carries the per-tier label.
// This lives on the page rather than in shared data so the table reads exactly
// as the brief wrote it, regardless of how the shared comparisonFeatures shape
// is tuned for other surfaces.

export type ComparisonCell =
  | { kind: "bool"; included: boolean }
  | { kind: "text"; value: string };

export interface ComparisonRow {
  feature: string;
  basic: ComparisonCell;
  standard: ComparisonCell;
  premium: ComparisonCell;
}

const yes: ComparisonCell = { kind: "bool", included: true };
const no: ComparisonCell = { kind: "bool", included: false };

export const COMPARISON_ROWS: ComparisonRow[] = [
  { feature: "Hardened OpenZeppelin template", basic: yes, standard: yes, premium: yes },
  { feature: "ETH, BSC, and Solana support", basic: yes, standard: yes, premium: yes },
  { feature: "Source-verified on chain explorer", basic: yes, standard: yes, premium: yes },
  { feature: "Renounce-ownership option", basic: yes, standard: yes, premium: yes },
  { feature: "No-mint and no-honeypot proof page", basic: yes, standard: yes, premium: yes },
  { feature: "Max-tx per block anti-bot cap", basic: no, standard: yes, premium: yes },
  { feature: "Cooldown period between buys", basic: no, standard: yes, premium: yes },
  { feature: "Decaying sniper tax (configurable)", basic: no, standard: yes, premium: yes },
  { feature: "LP lock via UNCX or Team Finance", basic: no, standard: yes, premium: yes },
  { feature: "Public unlock countdown page", basic: no, standard: yes, premium: yes },
  { feature: "Basic Slither and Mythril security scan", basic: no, standard: no, premium: yes },
  { feature: "Caught-sniper dashboard (post-launch)", basic: no, standard: no, premium: yes },
  { feature: "Presale configuration support", basic: no, standard: no, premium: yes },
  {
    feature: "Delivery time",
    basic: { kind: "text", value: "48 hours" },
    standard: { kind: "text", value: "72 hours" },
    premium: { kind: "text", value: "5 days" },
  },
  { feature: "Add-on: Ongoing retainer available", basic: yes, standard: yes, premium: yes },
];

// --- Launch checklist (from the confirmed brief) ---------------------------
// Ten steps in launch order, each with a plain-language label and a one-line
// "why this protects you". Static content: a plan the founder reads and can
// screenshot before paying.

export interface ChecklistItem {
  label: string;
  why: string;
}

export const LAUNCH_CHECKLIST: ChecklistItem[] = [
  {
    label: "Template hardened and reviewed.",
    why: "Owner-only mint functions, honeypot sell-blocks, and other dangerous patterns are removed before a line of custom code is written.",
  },
  {
    label: "Source verified on the chain explorer.",
    why: "The deployed bytecode is matched to the Solidity source on Etherscan, BscScan, or Solscan, so any holder can read exactly what was deployed.",
  },
  {
    label: "Ownership renounced or time-locked.",
    why: "The owner address is moved to the zero address, or set on a timelock, so nobody (not even you) can change the supply or the tax rules after launch.",
  },
  {
    label: "Mint function confirmed absent.",
    why: "The absence of any mint function is documented on the no-mint proof page, so your community has a direct answer, not just your word for it.",
  },
  {
    label: "Anti-bot parameters configured (Standard and above).",
    why: "Max-tx per block, the cooldown period, and the decaying sniper tax are set and tested on a fork before mainnet deployment.",
  },
  {
    label: "LP locked via a verified locker.",
    why: "Liquidity is deposited into UNCX or Team Finance, with the lock amount, the percent of supply, and the unlock date recorded on-chain.",
  },
  {
    label: "Unlock date set and publicly visible.",
    why: "The unlock date lives in the locker contract and shows as a live countdown on your verify page, so holders can see it without asking you.",
  },
  {
    label: "Verification page published and shared.",
    why: "Your verify page is live, tested on mobile, and ready to share into your community chat before the launch announcement goes out.",
  },
  {
    label: "Launch checklist reviewed with you.",
    why: "Sasha, our launch-ops lead, walks through every completed step with you before the public launch, so you can answer questions confidently.",
  },
  {
    label: "Lock-status monitoring on (Retainer).",
    why: "For retainer clients, automated monitoring begins at launch and continues monthly, with an alert if anything on the locker or the contract changes.",
  },
];

// --- FAQ (from the confirmed brief) ----------------------------------------

export interface FaqItem {
  question: string;
  answer: string;
}

export const PRICING_FAQ: FaqItem[] = [
  {
    question: "How long does it take?",
    answer:
      "Verified Token launches are delivered within 48 hours of a signed scope and deposit. Fair Launch is 72 hours. Guarded Launch is 5 days, which includes time for the Slither and Mythril scan and a review of the results with you. Timelines begin when you submit your intake form and confirm the deposit, not from when you first contact us. If you have a hard launch date, mention it in the intake form and we will tell you honestly whether it is achievable.",
  },
  {
    question: "Which chains do you support?",
    answer:
      "Ethereum mainnet, BNB Smart Chain mainnet, and Solana mainnet. Testnets (Sepolia, BSC Testnet, Solana Devnet) are included at no extra cost for testing before the mainnet launch. If you are targeting a chain not on this list, reach out using the contact at the bottom of the page and we will tell you whether we can scope it.",
  },
  {
    question: "Can I upgrade tiers after my launch?",
    answer:
      "Yes, with some limits. You can add the retainer at any time after a launch. You can upgrade from Verified Token to Fair Launch if you want anti-bot logic on an already-deployed contract, but that requires a new deployment, because the existing contract cannot be modified. Guarded Launch features like the security scan and the caught-sniper dashboard can be added to an existing Fair Launch as a scoped add-on. If you are unsure which tier to start with, the intake form asks, and we will give you a direct recommendation.",
  },
  {
    question: "Do you offer a refund if I change my mind?",
    answer:
      "If you cancel before work begins, we refund the deposit in full. Once work has started, we refund the unused portion based on the work completed at the point of cancellation, and we will tell you exactly where we are so you can decide. We do not refund after the contract is deployed and source-verified, because that work is completed and on-chain. If you are unhappy for any reason, talk to us before the deployment step and we will sort it out.",
  },
  {
    question: "Do you hold any tokens or take a percent of supply?",
    answer:
      "No. We never hold tokens from a client launch, and we never take a percent of supply, a fee token, or any position in the project. Our only compensation is the flat service fee. Any token allocation we held would be a conflict of interest, and a conflict of interest is the opposite of a verification service people can trust. The contract is yours, the supply is yours, and we never touch it.",
  },
];
