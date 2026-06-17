// Domain types for SafeLaunch, derived from briefs/*.md

import type { ImageSlot } from "@/lib/images";

export type Chain = "ETH" | "BSC" | "SOL";

export interface AdminFunction {
  name: string;
  present: boolean;
  dangerous: boolean;
  description: string;
}

export interface SniperLogEntry {
  walletAddress: string;
  blockNumber: number;
  tokensAttempted: number;
  taxApplied: number; // percent, 0-100
  tokensReceived: number;
}

export interface Token {
  id: string;
  slug: string;
  name: string;
  symbol: string;
  chain: Chain;
  contractAddress: string;
  totalSupply: number; // whole tokens, e.g. 100_000_000
  ownerAddress: string; // the null address when ownership is renounced
  launchDate: string; // ISO date
  lpLockDate: string;
  lpUnlockDate: string; // ISO datetime the live countdown targets
  lpLockedPercent: number;
  lpLockedAmount: number; // LP tokens locked, whole tokens
  lpLockerName: string;
  lpLockerUrl: string; // deep link to the locker's public lock page
  explorerUrl: string; // working explorer deep link for the contract
  ownerRenounced: boolean;
  verifiedAt: string; // ISO date
  sniperWalletsCaught: number;
  sniperTokensProtected: number; // whole tokens redirected from snipers to real buyers
  adminFunctions: AdminFunction[];
  sniperLog: SniperLogEntry[];
}

export interface ServiceFeature {
  label: string;
  included: boolean;
}

export interface Service {
  id: string;
  slug: "basic" | "standard" | "premium" | "retainer";
  name: string;
  priceMin: number;
  priceMax: number;
  priceIsMonthly: boolean;
  tagline: string;
  features: string[];
  comparisonFeatures: ServiceFeature[];
  isHighlighted: boolean;
  deliveryDays: number;
}

export interface Testimonial {
  id: string;
  authorName: string;
  authorRole: string;
  authorCompany?: string;
  tokenName: string;
  tokenSymbol: string;
  chain: Chain;
  quote: string;
  outcome: string;
  date: string; // ISO date
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  location: string;
  bio: string;
  photoSlot: ImageSlot; // key into lib/images.ts
  credentials: string;
}

export type SniperTaxSchedule = "steep-decay" | "moderate-decay" | "light-decay" | "custom";
export type ReferralSource = "twitter-x" | "telegram" | "friend" | "reddit" | "google" | "other";

export interface InquiryInput {
  tier: Service["slug"];
  tokenName: string;
  tokenSymbol: string;
  chain: Chain;
  totalSupply: number;
  priceLow?: number;
  priceHigh?: number;
  maxTxPercent?: number;
  cooldownBlocks?: number;
  sniperTaxSchedule?: SniperTaxSchedule;
  contactName: string;
  contactEmail: string;
  contactTelegram?: string;
  projectBrief: string;
  referralSource: ReferralSource;
}

// Launch case study (kept for adapter compatibility; populated in content phase)
export interface Launch {
  id: string;
  slug: string;
  tokenName: string;
  chain: Chain;
  supplyProtected: number; // percent 0-100
  snipersBlocked: number;
  launchDate: string; // ISO date
  summary: string;
}
