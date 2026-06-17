"use client";

import { useState } from "react";
import { StepHeading } from "./step-heading";
import { TextField, TextAreaField, SelectField } from "./start-fields";
import { REFERRAL_OPTIONS } from "./wizard-data";
import { PROJECT_BRIEF_MAX, type WizardState } from "./wizard-state";
import type { ReferralSource } from "@/lib/data/types";

interface StepContactProps {
  state: WizardState;
  update: <K extends keyof WizardState>(key: K, value: WizardState[K]) => void;
  showErrors: boolean;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function StepContact({ state, update, showErrors }: StepContactProps) {
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const markTouched = (key: string) =>
    setTouched((t) => ({ ...t, [key]: true }));
  const showFor = (key: string) => touched[key] || showErrors;

  const nameError =
    showFor("contactName") && state.contactName.trim() === ""
      ? "Add your name so we know who to reply to."
      : undefined;

  const emailError =
    showFor("contactEmail") && !EMAIL_RE.test(state.contactEmail.trim())
      ? "That email doesn't look right. Check it and we'll make sure we can reach you."
      : undefined;

  const briefError =
    showFor("projectBrief") && state.projectBrief.trim() === ""
      ? "Tell us a sentence or two about your project and timeline."
      : undefined;

  return (
    <div>
      <StepHeading title="Almost done. A few details about you and your project.">
        Sasha on our team reads every submission personally. A sentence about
        your community and your timeline helps us come back with the right
        response.
      </StepHeading>

      <div className="flex flex-col gap-5">
        <TextField
          label="Your name"
          placeholder="Priya Anand"
          value={state.contactName}
          onChange={(e) => update("contactName", e.target.value)}
          onBlur={() => markTouched("contactName")}
          error={nameError}
          autoComplete="name"
        />

        <TextField
          label="Email address"
          type="email"
          placeholder="priya@example.com"
          value={state.contactEmail}
          onChange={(e) => update("contactEmail", e.target.value)}
          onBlur={() => markTouched("contactEmail")}
          error={emailError}
          autoComplete="email"
        />

        <TextField
          label="Telegram handle"
          optional
          placeholder="@priyalaunch"
          value={state.contactTelegram}
          onChange={(e) => update("contactTelegram", e.target.value)}
          helper="Most of our communication happens here once you're booked."
          autoComplete="off"
        />

        <TextAreaField
          label="Tell us about your project"
          placeholder="I have a 9,000-person art-meme community and I want to give them a token they can actually trust. I'm not technical and I need someone who can walk me through it. I'm hoping to launch within 4 to 6 weeks."
          value={state.projectBrief}
          onChange={(e) =>
            update("projectBrief", e.target.value.slice(0, PROJECT_BRIEF_MAX))
          }
          onBlur={() => markTouched("projectBrief")}
          error={briefError}
          count={{ current: state.projectBrief.length, max: PROJECT_BRIEF_MAX }}
          rows={5}
        />

        <SelectField
          label="How did you find us?"
          optional
          placeholder="Choose one"
          value={state.referralSource}
          onChange={(e) =>
            update("referralSource", e.target.value as ReferralSource)
          }
          options={REFERRAL_OPTIONS.map((o) => ({
            value: o.value,
            label: o.label,
          }))}
        />
      </div>
    </div>
  );
}
