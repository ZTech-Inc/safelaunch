"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ShieldSealMark } from "./shield-seal-mark";

/** Replaces the wizard entirely on a successful submission. A settled shield-seal
 * mark, a warm confirmation, the founder's reference number in mono, and two
 * quiet routes onward. */
export function SuccessPanel({ reference }: { reference: string }) {
  return (
    <div className="mx-auto w-full max-w-[560px]">
      <div className="vault-click rounded-[var(--radius-card)] bg-[var(--color-panel)] p-8 shadow-[var(--shadow-raised)] sm:p-12">
        <ShieldSealMark size={48} className="mb-6" />

        <h1 className="font-heading text-[var(--font-size-headline)] font-semibold leading-[var(--line-height-headline)] tracking-[var(--letter-spacing-headline)] text-[var(--color-text)]">
          Your launch is in motion.
        </h1>

        <p className="mt-4 text-[var(--font-size-body-lead)] leading-[var(--line-height-body-lead)] text-[var(--color-text)]">
          Expect a message from Sasha within 4 hours. She&apos;ll confirm your
          tier, ask any clarifying questions, and send over your agreement and
          payment link.
        </p>

        <p className="mt-6 text-base text-[var(--color-text-muted)]">
          Your reference:{" "}
          <span className="font-mono text-[var(--color-text)]">{reference}</span>
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button
            render={<Link href="/verify" />}
            nativeButton={false}
            variant="ghost"
            size="sm"
          >
            See what the verification page looks like
          </Button>
          <Button
            render={<Link href="/" />}
            nativeButton={false}
            variant="ghost"
            size="sm"
          >
            Back to home
          </Button>
        </div>

        <p className="mt-6 font-sans text-[var(--font-size-label)] leading-[var(--line-height-label)] text-[var(--color-text-muted)]">
          We&apos;ll also email a copy of your submission to the address you
          provided.
        </p>
      </div>
    </div>
  );
}
