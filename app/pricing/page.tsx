import type { Metadata } from "next";
import Link from "next/link";
import { getAdapter } from "@/lib/data";
import type { Service } from "@/lib/data/types";
import { Container } from "@/components/ui/container";
import { NavBar } from "@/components/ui/nav-bar";
import { Footer } from "@/components/ui/footer";
import { PricingTiers } from "@/components/pricing/pricing-tiers";
import { RetainerSection } from "@/components/pricing/retainer-section";
import { ComparisonTable } from "@/components/pricing/comparison-table";
import { LaunchChecklist } from "@/components/pricing/launch-checklist";
import { PricingFaq } from "@/components/pricing/pricing-faq";
import { Reveal } from "@/components/pricing/reveal";

export const metadata: Metadata = {
  title: "Pricing and Tiers | Sentinel Forge",
  description:
    "Four tiers, plainly priced. Verified Token, Fair Launch, Guarded Launch, and a lock-status monitoring retainer. See the full launch checklist before you commit.",
};

const TIER_ORDER: Service["slug"][] = ["basic", "standard", "premium"];

export default async function PricingPage() {
  const services = await getAdapter().listServices();

  const launchTiers = TIER_ORDER.map((slug) =>
    services.find((s) => s.slug === slug),
  ).filter((s): s is Service => Boolean(s));
  const retainer = services.find((s) => s.slug === "retainer") ?? null;

  return (
    <div className="flex min-h-dvh flex-col bg-[var(--color-ground)]">
      <NavBar />
      <main className="flex-1">
        {/* Hero: leads with proof value, not price. Warm and direct. */}
        <section className="pt-[var(--space-xl)] pb-[var(--space-lg)]">
          <Container>
            <div className="max-w-[40ch]">
              <p className="text-[var(--font-size-label)] font-semibold uppercase tracking-[0.04em] text-[var(--color-honey-text)]">
                Pricing and tiers
              </p>
              <h1 className="mt-3 font-heading text-[var(--font-size-display)] font-semibold leading-[var(--line-height-display)] tracking-[var(--letter-spacing-display)] text-[var(--color-text)] text-balance">
                Pick the protection your launch needs.
              </h1>
            </div>
            <p className="mt-[var(--space-sm)] max-w-[58ch] text-[var(--font-size-body-lead)] leading-[var(--line-height-body-lead)] text-[var(--color-text-muted)]">
              Every tier ships a token your community can verify for themselves,
              with the dangerous parts never built in. The price is the honest
              answer to what it costs, not the reason to choose. Start with what
              protects you.
            </p>
          </Container>
        </section>

        {/* Tier cards: BASIC, STANDARD (highlighted), PREMIUM */}
        <section className="pb-[var(--space-lg)]">
          <Container className="max-w-[1200px]">
            {launchTiers.length > 0 ? (
              <PricingTiers tiers={launchTiers} />
            ) : (
              <EmptyTiers />
            )}
          </Container>
        </section>

        {/* Retainer: separated by a generous gap and a soft warm hairline */}
        {retainer && (
          <section className="pb-[var(--space-xl)]">
            <Container className="max-w-[1200px]">
              <Reveal>
                <RetainerSection service={retainer} />
              </Reveal>
            </Container>
          </section>
        )}

        {/* Feature comparison */}
        <section className="pb-[var(--space-xl)]">
          <Container className="max-w-[1200px]">
            <SectionHead
              eyebrow="Side by side"
              title="Compare the three launch tiers."
              lead="Retainer is a monthly add-on, not a launch tier, so it sits on its own above. Everything else is here, line by line."
            />
            <Reveal className="mt-[var(--space-md)]">
              <ComparisonTable />
            </Reveal>
          </Container>
        </section>

        {/* Launch checklist */}
        <section className="pb-[var(--space-xl)]">
          <Container className="max-w-[1100px]">
            <SectionHead
              eyebrow="Before you pay"
              title="Every launch goes through the same checklist."
              lead="You see this before you pay. These are the exact steps Sentinel Forge completes on your launch, in launch order."
            />
            <Reveal className="mt-[var(--space-lg)]">
              <LaunchChecklist />
            </Reveal>
          </Container>
        </section>

        {/* Why not a cheaper gig */}
        <section className="pb-[var(--space-xl)]">
          <Container>
            <Reveal className="mx-auto max-w-[68ch]">
              <h2 className="font-heading text-[var(--font-size-headline)] font-semibold leading-[var(--line-height-headline)] text-[var(--color-text)] text-balance">
                Why not just use a cheaper gig?
              </h2>
              <div className="mt-[var(--space-md)] flex flex-col gap-[var(--space-sm)] text-[var(--color-text)] [text-wrap:pretty]">
                <p>
                  A $50 token gig on a freelance marketplace delivers a contract.
                  What it almost never delivers is a contract you can prove is
                  safe: source code publicly matched to the bytecode, ownership
                  actually renounced, and an auditable LP lock your community can
                  check. Most cheap contracts ship a default template, sometimes
                  with small changes the founder never notices and the community
                  later finds. The question is not whether a cheap gig can write
                  Solidity. It is whether you can hand your community a page that
                  answers every trust question before they have to ask it.
                </p>
                <p>
                  The second thing cheap gigs almost always skip is sniper
                  protection. On most launches with no bot protection, a cluster
                  of bots hits the first one to five blocks and takes a large
                  share of supply before any real buyer gets a trade through, and
                  then dumps on your holders within minutes. That outcome is not
                  a scam. It is just what happens when you launch without
                  preparation. Our anti-bot configuration (max-tx, cooldown, and
                  a decaying sniper tax) makes that scenario technically
                  difficult rather than accidentally easy.
                </p>
                <p>
                  The real difference is the verify page and the checklist. If
                  something goes wrong and your community accuses you, the
                  question they are actually asking is, can you show me proof that
                  you did not do this on purpose? A verify page with a working
                  explorer link, a confirmed renounced owner address, a confirmed
                  absent mint function, and a live LP lock countdown is that
                  proof. A screenshot of your contract is not. We build the page
                  that makes that proof legible to someone checking it at midnight
                  on their phone who is not an engineer.
                </p>
              </div>
            </Reveal>
          </Container>
        </section>

        {/* FAQ + on-page contact line (the retainer CTA anchors here) */}
        <section className="pb-[var(--space-xl)]">
          <Container>
            <SectionHead
              eyebrow="Common questions"
              title="The answers, before you ask."
              align="center"
            />
            <Reveal className="mt-[var(--space-lg)]">
              <PricingFaq />
            </Reveal>

            <div
              id="contact"
              className="mx-auto mt-[var(--space-lg)] max-w-[760px] scroll-mt-24 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-panel)] p-[clamp(1.5rem,2.4vw,2.5rem)] text-center shadow-[var(--shadow-resting-soft)]"
            >
              <h3 className="font-heading text-[var(--font-size-title)] font-semibold text-[var(--color-text)]">
                Still deciding, or want a retainer quote?
              </h3>
              <p className="mx-auto mt-2 max-w-[52ch] text-[var(--color-text-muted)]">
                Tell us about your launch and we will give you a direct tier
                recommendation, no sales call. For retainer pricing, mention your
                launch tier and we will scope it.
              </p>
              <div className="mt-[var(--space-md)] flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link
                  href="/start?tier=standard"
                  className="inline-flex w-full items-center justify-center rounded-[var(--radius-pill)] bg-[var(--color-accent-teal-deep)] px-7 py-3.5 text-sm font-semibold text-[var(--color-cream-text)] outline-none transition-colors duration-[var(--motion-duration-fast)] hover:bg-[var(--color-accent-teal)] hover:text-[var(--color-ground-dark)] focus-visible:shadow-[var(--shadow-focus-ring)] sm:w-auto"
                >
                  Start My Fair Launch
                </Link>
                <a
                  href="mailto:hello@sentinelforge.io"
                  className="text-sm font-semibold text-[var(--color-text)] underline-offset-4 hover:text-[var(--color-accent-teal)] hover:underline"
                >
                  hello@sentinelforge.io
                </a>
              </div>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </div>
  );
}

function SectionHead({
  eyebrow,
  title,
  lead,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-[60ch] text-center" : "max-w-[60ch]"}>
      <p className="text-[var(--font-size-label)] font-semibold uppercase tracking-[0.04em] text-[var(--color-honey-text)]">
        {eyebrow}
      </p>
      <h2 className="mt-2 font-heading text-[var(--font-size-headline)] font-semibold leading-[var(--line-height-headline)] text-[var(--color-text)] text-balance">
        {title}
      </h2>
      {lead && (
        <p className="mt-3 text-[var(--font-size-body-lead)] leading-[var(--line-height-body-lead)] text-[var(--color-text-muted)]">
          {lead}
        </p>
      )}
    </div>
  );
}

function EmptyTiers() {
  return (
    <div className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-panel)] p-[var(--space-lg)] text-center">
      <h3 className="font-heading text-[var(--font-size-title)] font-semibold text-[var(--color-text)]">
        Tiers are being updated.
      </h3>
      <p className="mx-auto mt-2 max-w-[48ch] text-[var(--color-text-muted)]">
        Our launch packages are not loading right now. This is on us, not you.
        Reach out and we will walk you through the options directly.
      </p>
      <a
        href="mailto:hello@sentinelforge.io"
        className="mt-[var(--space-sm)] inline-flex items-center justify-center rounded-[var(--radius-pill)] bg-[var(--color-accent-teal-deep)] px-7 py-3.5 text-sm font-semibold text-[var(--color-cream-text)] hover:bg-[var(--color-accent-teal)] hover:text-[var(--color-ground-dark)]"
      >
        Email us about pricing
      </a>
    </div>
  );
}
