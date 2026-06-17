"use client";

import Image from "next/image";
import Link from "next/link";
import { LazyMotion, domAnimation, m, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { getImage, images } from "@/lib/images";
import { ShieldSeal } from "@/components/home/shield-seal";

// Page-load reveal: headline, then subline, then CTA stagger in. ease-out-quart
// (the expo-flavored [0.16, 1, 0.3, 1] curve the motion plan names for Framer).
const REVEAL_EASE = [0.16, 1, 0.3, 1] as const;
const revealVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const VERIFY_TOKEN = "0xA3f4B1c9e27dD8F0a1bC3E5d6F7A8B9C0D2E3F4";
const VERIFY_HREF = `/verify/${VERIFY_TOKEN}`;
const VERIFY_DISPLAY = `safelaunch.io/verify/${VERIFY_TOKEN}`;

// Home is dark-default: resolve the dark ambient so the dark variant shows on
// the dark surface (never a light texture on the warm-deep ground).
const ambient = getImage(images["home.hero.ambient"], "dark");

export function Hero() {
  const reduce = useReducedMotion();
  // Under reduced motion, start at the resting state so there is no transform
  // to play. Framer's reducer also strips the y, but pinning initial keeps the
  // hero painted immediately with no flash.
  const initial = reduce ? "visible" : "hidden";

  return (
    <LazyMotion features={domAnimation} strict>
      <section className="relative isolate overflow-hidden">
      {/* Ambient warm-dim back-room atmosphere, full-bleed behind the content. */}
      <Image
        src={ambient.src}
        alt={ambient.alt}
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 -z-10 h-full w-full object-cover opacity-[0.32]"
      />
      {/* Warm-dark gradient scrim: keeps cream text AAA over the photo and
          settles the room into the deep ground at the section edges. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(180deg, oklch(0.21 0.022 60 / 0.78) 0%, oklch(0.21 0.022 60 / 0.86) 46%, oklch(0.21 0.022 60 / 0.97) 100%)",
        }}
      />

      <div className="mx-auto w-full max-w-[1280px] px-[clamp(1.25rem,5vw,3rem)] pt-[clamp(3rem,7vw,6.5rem)] pb-[clamp(2.5rem,4vw,4rem)]">
        <div className="grid grid-cols-1 items-center gap-[clamp(2.5rem,5vw,4.5rem)] lg:grid-cols-12">
          {/* Right column (shield) renders first in DOM on mobile so it sits
              above the copy at narrow/mid, per the brief. */}
          <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
            <div className="rounded-[var(--radius-hero)] bg-[var(--color-ground-dark-raised)] p-[clamp(1.5rem,3vw,2.75rem)] shadow-[var(--shadow-seated)]">
              <ShieldSeal className="h-[200px] w-[185px] sm:h-[280px] sm:w-[258px] lg:h-[420px] lg:w-[386px]" />
            </div>
          </div>

          {/* Left column: eyebrow, headline, subline, CTAs, address pill. */}
          <div className="order-2 lg:order-1 lg:col-span-7">
            <p className="font-sans text-[var(--font-size-label)] font-semibold uppercase tracking-[var(--letter-spacing-label)] text-[var(--color-accent-teal-soft)]">
              Token launch safety by Sentinel Forge
            </p>

            <m.h1
              data-motion="hero-headline"
              initial={initial}
              animate="visible"
              variants={revealVariants}
              transition={{ duration: 0.5, ease: REVEAL_EASE, delay: 0.1 }}
              className="mt-[var(--space-sm)] max-w-[16ch] font-heading font-semibold text-[var(--color-cream-text)]"
              style={{
                fontSize: "var(--font-size-display)",
                lineHeight: "var(--line-height-display)",
                letterSpacing: "var(--letter-spacing-display)",
                textWrap: "balance",
              }}
            >
              Launch a token your community can verify is clean, before they have to ask.
            </m.h1>

            <m.p
              data-motion="hero-subline"
              initial={initial}
              animate="visible"
              variants={revealVariants}
              transition={{ duration: 0.5, ease: REVEAL_EASE, delay: 0.25 }}
              className="mt-[var(--space-md)] max-w-[54ch] font-sans text-[var(--color-cream-text-muted)]"
              style={{
                fontSize: "var(--font-size-body-lead)",
                lineHeight: "var(--line-height-body-lead)",
              }}
            >
              We have seen what happens when a hidden mint or a bot feeding frenzy kills
              an honest launch before it starts. Sentinel Forge builds the proof into the
              token itself, and puts it on a page anyone can inspect.
            </m.p>

            <m.div
              data-motion="hero-cta"
              initial={initial}
              animate="visible"
              variants={revealVariants}
              transition={{ duration: 0.5, ease: REVEAL_EASE, delay: 0.4 }}
              className="mt-[var(--space-md)] flex flex-col items-stretch gap-[var(--space-sm)] sm:flex-row sm:items-center"
            >
              <Button
                render={<Link href="/start" />}
                nativeButton={false}
                variant="primary"
                size="lg"
                className="w-full sm:w-auto"
              >
                Start my launch
              </Button>
              <Link
                href={VERIFY_HREF}
                className="underline-draw self-center font-sans text-[1.0625rem] font-semibold text-[var(--color-cream-text-muted)] hover:text-[var(--color-cream-text)] sm:self-auto"
              >
                See a live example
              </Link>
            </m.div>

            {/* On-chain-style address pill for the sample verification page. */}
            <div className="mt-[var(--space-md)] flex flex-wrap items-center gap-[var(--space-2xs)]">
              <span className="font-sans text-[var(--font-size-label)] font-semibold uppercase tracking-[var(--letter-spacing-label)] text-[var(--color-cream-text-muted)]">
                Live, inspectable
              </span>
              <Link
                href={VERIFY_HREF}
                aria-label={`Open the live verification page at ${VERIFY_DISPLAY}`}
                className="press-scale inline-flex max-w-full items-center gap-2 overflow-hidden rounded-[var(--radius-floor)] border border-[var(--color-border-dark)] bg-[var(--color-ground-dark-sunken)] px-3 py-1.5 font-mono text-[var(--font-size-mono)] text-[var(--color-cream-text)]"
              >
                <span
                  aria-hidden="true"
                  className="inline-block h-2 w-2 shrink-0 rounded-full bg-[var(--color-accent-teal-soft)]"
                />
                <span className="truncate">{VERIFY_DISPLAY}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
      </section>
    </LazyMotion>
  );
}
