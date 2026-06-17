"use client";

import { useMemo, useState } from "react";
import {
  LazyMotion,
  domAnimation,
  m,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";
import { ArrowLeft, ArrowRight, AlertTriangle, Loader2 } from "lucide-react";
import type { Service } from "@/lib/data/types";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { submitInquiry } from "@/app/start/actions";
import { StepIndicator } from "./step-indicator";
import { StepTier } from "./step-tier";
import { StepToken } from "./step-token";
import { StepAntiBot } from "./step-antibot";
import { StepContact } from "./step-contact";
import { SuccessPanel } from "./success-panel";
import type { TierSlug } from "./wizard-data";
import {
  INITIAL_WIZARD_STATE,
  isContactStepValid,
  isTierStepValid,
  isTokenStepValid,
  type WizardState,
} from "./wizard-state";

const TOTAL_STEPS = 4;
const EASE_OUT_QUART = [0.25, 1, 0.3, 1] as const;

interface StartWizardProps {
  services: Service[];
  /** ?tier= slug from the URL, already normalized to a known slug or null. */
  initialTier: TierSlug | null;
}

type Status = "idle" | "submitting" | "error" | "success";

export function StartWizard({ services, initialTier }: StartWizardProps) {
  const reduce = useReducedMotion();

  const [step, setStep] = useState(0);
  // direction: +1 advancing, -1 going back. Drives the slide.
  const [direction, setDirection] = useState(1);
  const [state, setState] = useState<WizardState>({
    ...INITIAL_WIZARD_STATE,
    tier: initialTier,
  });
  const [showErrors, setShowErrors] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [reference, setReference] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // initialTier is supplied by the server component on first render and seeds
  // useState above, so step 1 pre-selects the matching tier with no effect.

  const update = <K extends keyof WizardState>(key: K, value: WizardState[K]) =>
    setState((s) => ({ ...s, [key]: value }));

  const currentStepValid = useMemo(() => {
    switch (step) {
      case 0:
        return isTierStepValid(state);
      case 1:
        return isTokenStepValid(state);
      case 2:
        return true; // anti-bot step always satisfiable (defaults / read-only)
      case 3:
        return isContactStepValid(state);
      default:
        return false;
    }
  }, [step, state]);

  const goNext = () => {
    if (!currentStepValid) {
      setShowErrors(true);
      return;
    }
    setShowErrors(false);
    setDirection(1);
    setStep((s) => Math.min(s + 1, TOTAL_STEPS - 1));
  };

  const goBack = () => {
    setShowErrors(false);
    setDirection(-1);
    setStep((s) => Math.max(s - 1, 0));
  };

  const goToStep = (target: number) => {
    setShowErrors(false);
    setDirection(target > step ? 1 : -1);
    setStep(target);
  };

  const handleSubmit = async () => {
    if (!isContactStepValid(state)) {
      setShowErrors(true);
      return;
    }
    setStatus("submitting");
    setErrorMsg(null);

    const fd = new FormData();
    fd.set("tier", state.tier ?? "");
    fd.set("tokenName", state.tokenName);
    fd.set("tokenSymbol", state.tokenSymbol);
    fd.set("chain", state.chain ?? "");
    fd.set("totalSupply", state.totalSupply);
    fd.set("priceTarget", state.priceTarget);
    fd.set("maxTxPercent", String(state.maxTxPercent));
    fd.set("cooldownBlocks", state.cooldownBlocks);
    fd.set("sniperTaxSchedule", state.sniperTaxSchedule);
    fd.set("contactName", state.contactName);
    fd.set("contactEmail", state.contactEmail);
    fd.set("contactTelegram", state.contactTelegram);
    fd.set("projectBrief", state.projectBrief);
    fd.set("referralSource", state.referralSource);

    try {
      const result = await submitInquiry(fd);
      if (result.ok) {
        setReference(result.id);
        setStatus("success");
      } else {
        setErrorMsg(result.error);
        setStatus("error");
      }
    } catch {
      setErrorMsg(
        "We couldn't submit your request. Check your email address and try again. If the problem continues, email us at hello@sentinelforge.io.",
      );
      setStatus("error");
    }
  };

  // Success replaces the indicator and card entirely.
  if (status === "success" && reference) {
    return (
      <LazyMotion features={domAnimation} strict>
        <m.div
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: EASE_OUT_QUART }}
        >
          <SuccessPanel reference={reference} />
        </m.div>
      </LazyMotion>
    );
  }

  const isLastStep = step === TOTAL_STEPS - 1;
  const isSubmitting = status === "submitting";

  // Horizontal slide variants. Reduced motion collapses to an opacity crossfade.
  const variants = {
    enter: (dir: number) => ({
      x: reduce ? 0 : dir > 0 ? 40 : -40,
      opacity: 0,
    }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({
      x: reduce ? 0 : dir > 0 ? -40 : 40,
      opacity: 0,
    }),
  };

  const stepContent = () => {
    switch (step) {
      case 0:
        return (
          <StepTier
            services={services}
            selected={state.tier}
            onSelect={(slug) => update("tier", slug)}
          />
        );
      case 1:
        return (
          <StepToken state={state} update={update} showErrors={showErrors} />
        );
      case 2:
        return (
          <StepAntiBot
            state={state}
            update={update}
            onChangeTier={() => goToStep(0)}
          />
        );
      case 3:
        return (
          <StepContact state={state} update={update} showErrors={showErrors} />
        );
      default:
        return null;
    }
  };

  return (
    <LazyMotion features={domAnimation} strict>
      <div>
        <StepIndicator current={step} total={TOTAL_STEPS} />

        {/* The active step card. mode="wait" keeps a single card mounted so the
            height is content-driven and there is no overlap-induced jump. */}
        <div className="mt-8">
          <div className="rounded-[var(--radius-card)] bg-[var(--color-panel)] p-6 shadow-[var(--shadow-raised)] sm:p-8">
            <AnimatePresence mode="wait" custom={direction} initial={false}>
              <m.div
                key={step}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.25, ease: EASE_OUT_QUART }}
              >
                {/* Fields visually mute while submitting on the last step. */}
                <div
                  className={
                    isSubmitting
                      ? "pointer-events-none select-none opacity-60"
                      : undefined
                  }
                  aria-busy={isSubmitting || undefined}
                >
                  {stepContent()}
                </div>
              </m.div>
            </AnimatePresence>

            {/* Inline submission error, above the button row. */}
            {status === "error" && errorMsg ? (
              <p
                role="alert"
                className="mt-6 flex items-start gap-2 text-base leading-[var(--line-height-body)] text-[var(--color-coral-deep)]"
              >
                <AlertTriangle
                  aria-hidden="true"
                  className="mt-1 size-4 shrink-0"
                />
                <span>{errorMsg}</span>
              </p>
            ) : null}

            {/* Button row */}
            <div className="mt-8 flex items-center justify-between gap-3 border-t border-[var(--color-border)] pt-6">
              {step > 0 && !isSubmitting ? (
                <Button variant="ghost" size="sm" onClick={goBack}>
                  <ArrowLeft className="size-4" />
                  Back
                </Button>
              ) : (
                <span aria-hidden="true" />
              )}

              {isLastStep ? (
                <Button
                  variant="primary"
                  onClick={handleSubmit}
                  // Truly disabled only while submitting; when the form is
                  // incomplete the button stays focusable and reveals what's
                  // missing on click (aria-disabled + muted treatment).
                  disabled={isSubmitting}
                  aria-disabled={isSubmitting || !currentStepValid}
                  className={cn(
                    "w-full sm:w-auto",
                    !currentStepValid &&
                      !isSubmitting &&
                      "cursor-not-allowed opacity-45 hover:translate-y-0 hover:bg-[var(--color-accent-teal-deep)] hover:text-[var(--color-cream-text)]",
                  )}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="size-4 animate-spin" />
                      <span>Submitting</span>
                    </>
                  ) : (
                    "Submit my details"
                  )}
                </Button>
              ) : (
                <Button
                  variant="primary"
                  onClick={goNext}
                  aria-disabled={!currentStepValid}
                  className={cn(
                    !currentStepValid &&
                      "cursor-not-allowed opacity-45 hover:translate-y-0 hover:bg-[var(--color-accent-teal-deep)] hover:text-[var(--color-cream-text)]",
                  )}
                >
                  Continue
                  <ArrowRight className="size-4" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </LazyMotion>
  );
}
