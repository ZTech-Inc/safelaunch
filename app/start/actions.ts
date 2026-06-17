"use server";

import { getAdapter } from "@/lib/data";
import type {
  Chain,
  InquiryInput,
  ReferralSource,
  Service,
  SniperTaxSchedule,
} from "@/lib/data/types";

export type SubmitResult =
  | { ok: true; id: string }
  | { ok: false; error: string };

const TIER_SLUGS: ReadonlyArray<Service["slug"]> = [
  "basic",
  "standard",
  "premium",
  "retainer",
];
const CHAINS: ReadonlyArray<Chain> = ["ETH", "BSC", "SOL"];
const TAX_SCHEDULES: ReadonlyArray<SniperTaxSchedule> = [
  "steep-decay",
  "moderate-decay",
  "light-decay",
  "custom",
];
const REFERRAL_SOURCES: ReadonlyArray<ReferralSource> = [
  "twitter-x",
  "telegram",
  "friend",
  "reddit",
  "google",
  "other",
];

const GENERIC_ERROR =
  "We couldn't submit your request. Check your email address and try again. If the problem continues, email us at hello@sentinelforge.io.";

function readString(data: FormData, key: string): string {
  const value = data.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function readOptionalNumber(data: FormData, key: string): number | undefined {
  const raw = readString(data, key).replace(/,/g, "");
  if (raw === "") return undefined;
  const parsed = Number(raw);
  return Number.isFinite(parsed) ? parsed : undefined;
}

function looksLikeEmail(value: string): boolean {
  // Plausible shape only: a local part, an @, and a dotted domain segment.
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

/**
 * Server action for the /start intake wizard. Validates the four step payloads,
 * then submits through the data adapter. The mock adapter resolves with an
 * inquiry id; here we surface a founder-facing SL-XXXX reference. A real
 * implementation would persist the record and trigger the confirmation email.
 */
export async function submitInquiry(data: FormData): Promise<SubmitResult> {
  // Give the founder a beat of "submitting" so the action feels deliberate,
  // matching the brief's 1.2s submitting state.
  await new Promise((resolve) => setTimeout(resolve, 1200));

  const tier = readString(data, "tier") as Service["slug"];
  const chain = readString(data, "chain") as Chain;
  const tokenName = readString(data, "tokenName");
  const tokenSymbol = readString(data, "tokenSymbol").toUpperCase();
  const totalSupply = readOptionalNumber(data, "totalSupply");
  const contactName = readString(data, "contactName");
  const contactEmail = readString(data, "contactEmail");
  const projectBrief = readString(data, "projectBrief");

  // Required-field and enum validation. The client disables submit until these
  // pass, but the action revalidates so the adapter never sees a bad payload.
  if (!TIER_SLUGS.includes(tier)) return { ok: false, error: GENERIC_ERROR };
  if (!CHAINS.includes(chain)) return { ok: false, error: GENERIC_ERROR };
  if (tokenName === "" || tokenSymbol === "") {
    return { ok: false, error: GENERIC_ERROR };
  }
  if (totalSupply === undefined || totalSupply <= 0) {
    return { ok: false, error: GENERIC_ERROR };
  }
  if (contactName === "" || !looksLikeEmail(contactEmail)) {
    return { ok: false, error: GENERIC_ERROR };
  }
  if (projectBrief === "") return { ok: false, error: GENERIC_ERROR };

  const referralRaw = readString(data, "referralSource") as ReferralSource;
  const referralSource: ReferralSource = REFERRAL_SOURCES.includes(referralRaw)
    ? referralRaw
    : "other";

  // Anti-bot config only applies to the tiers that include it.
  const isConfigurable = tier === "standard" || tier === "premium";
  const sniperRaw = readString(data, "sniperTaxSchedule") as SniperTaxSchedule;
  const sniperTaxSchedule: SniperTaxSchedule | undefined = isConfigurable
    ? TAX_SCHEDULES.includes(sniperRaw)
      ? sniperRaw
      : "steep-decay"
    : undefined;

  const input: InquiryInput = {
    tier,
    tokenName,
    tokenSymbol,
    chain,
    totalSupply,
    priceLow: readOptionalNumber(data, "priceLow"),
    priceHigh: readOptionalNumber(data, "priceHigh"),
    maxTxPercent: isConfigurable
      ? readOptionalNumber(data, "maxTxPercent")
      : undefined,
    cooldownBlocks: isConfigurable
      ? readOptionalNumber(data, "cooldownBlocks")
      : undefined,
    sniperTaxSchedule,
    contactName,
    contactEmail,
    contactTelegram: readString(data, "contactTelegram") || undefined,
    projectBrief,
    referralSource,
  };

  try {
    const result = await getAdapter().submitInquiry(input);
    if (!result.ok) return { ok: false, error: GENERIC_ERROR };
    // Surface a calm, human reference number (the real system would return one).
    const reference = `SL-${Math.floor(1000 + Math.random() * 9000)}`;
    return { ok: true, id: reference };
  } catch {
    return { ok: false, error: GENERIC_ERROR };
  }
}
