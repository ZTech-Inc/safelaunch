import type { Chain, SniperTaxSchedule } from "@/lib/data/types";
import type { ReferralSource } from "@/lib/data/types";
import type { TierSlug } from "./wizard-data";

/** All wizard form values, held in one place by the orchestrator. Supply is
 * stored as the raw digit string (commas stripped); the input renders the
 * formatted version. */
export interface WizardState {
  tier: TierSlug | null;
  tokenName: string;
  tokenSymbol: string;
  chain: Chain | null;
  totalSupply: string; // raw digit string
  priceTarget: string; // free text, optional
  maxTxPercent: number; // percent, 0.1 - 5
  cooldownBlocks: string; // number as string for input control
  sniperTaxSchedule: SniperTaxSchedule;
  contactName: string;
  contactEmail: string;
  contactTelegram: string;
  projectBrief: string;
  referralSource: ReferralSource | "";
}

export const INITIAL_WIZARD_STATE: WizardState = {
  tier: null,
  tokenName: "",
  tokenSymbol: "",
  chain: null,
  totalSupply: "",
  priceTarget: "",
  maxTxPercent: 1,
  cooldownBlocks: "20",
  sniperTaxSchedule: "steep-decay",
  contactName: "",
  contactEmail: "",
  contactTelegram: "",
  projectBrief: "",
  referralSource: "",
};

export const PROJECT_BRIEF_MAX = 1000;

/** Whether the selected tier includes configurable anti-bot protection. */
export function tierHasAntiBotConfig(tier: TierSlug | null): boolean {
  return tier === "standard" || tier === "premium";
}

/** Step 1 is satisfied once a tier is selected. */
export function isTierStepValid(state: WizardState): boolean {
  return state.tier !== null;
}

/** Step 2 needs name, symbol, chain, and a positive supply. */
export function isTokenStepValid(state: WizardState): boolean {
  return (
    state.tokenName.trim() !== "" &&
    state.tokenSymbol.trim() !== "" &&
    state.chain !== null &&
    state.totalSupply !== "" &&
    Number(state.totalSupply) > 0
  );
}

/** Step 3 is always satisfiable: read-only for basic/retainer, and the
 * configurable tiers ship with valid defaults. */
export function isAntiBotStepValid(): boolean {
  return true;
}

/** Step 4 needs name, a plausible email, and a project brief within the cap. */
export function isContactStepValid(state: WizardState): boolean {
  return (
    state.contactName.trim() !== "" &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.contactEmail.trim()) &&
    state.projectBrief.trim() !== "" &&
    state.projectBrief.length <= PROJECT_BRIEF_MAX
  );
}
