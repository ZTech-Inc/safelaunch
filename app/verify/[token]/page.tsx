import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { getAdapter } from "@/lib/data";
import type { Token } from "@/lib/data";
import { NavBar } from "@/components/ui/nav-bar";
import { Footer } from "@/components/ui/footer";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

import { VerdictPanel } from "@/components/verify/VerdictPanel";
import { VerifyNotFound } from "@/components/verify/VerifyNotFound";
import { WhatThisMeans } from "@/components/verify/WhatThisMeans";
import { LpLockCard } from "@/components/verify/LpLockCard";
import { OwnerStatusCard } from "@/components/verify/OwnerStatusCard";
import { AdminFunctionsTable } from "@/components/verify/AdminFunctionsTable";
import { AntiBotLog } from "@/components/verify/AntiBotLog";
import { formatDate } from "@/components/verify/format";

type Props = {
  params: Promise<{ token: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { token: slug } = await params;
  const token = await getAdapter().getTokenBySlug(slug);
  if (!token) {
    return {
      title: "Token not found | SafeLaunch",
      description:
        "We could not find a verified token at this address. Check the address and try again, or browse the tokens with a public proof page.",
    };
  }
  return {
    title: `${token.name} (${token.symbol}) verified safe | SafeLaunch`,
    description: `Independent, inspectable proof for ${token.name} (${token.symbol}): no mint function, ownership renounced, liquidity locked with ${token.lpLockerName}, and the anti-bot record. Verify every line on the explorer.`,
  };
}

/** Whether the token cleared every safety check (the all-clear verdict). */
function isAllClear(token: Token): boolean {
  const noDangerousPresent = token.adminFunctions.every(
    (fn) => !(fn.present && fn.dangerous),
  );
  return token.ownerRenounced && noDangerousPresent && token.lpLockedPercent > 0;
}

/** The plain-language verdict lines shown inside the dark panel. All 8 checks
 *  are rendered: each confirmed check gets a green tick; pending steps get an
 *  honest honey dash (never a green tick on unfinished work). */
function verdictLines(token: Token): { text: string; ok: boolean }[] {
  const has = (name: string) =>
    token.adminFunctions.some((fn) => fn.name === name && fn.present);

  const mintAbsent = !has("Mint");
  const blacklistAbsent = !has("Blacklist");
  const feeChangeAbsent = !has("Fee Change");
  const honeypotAbsent = !has("Hidden Sell Block");

  return [
    {
      text: mintAbsent ? "No mint function" : "Mint function present",
      ok: mintAbsent,
    },
    {
      text: token.ownerRenounced ? "Owner renounced" : "Owner not yet renounced",
      ok: token.ownerRenounced,
    },
    {
      text: token.lpLockedPercent > 0
        ? `LP locked ${token.lpLockedPercent}% with ${token.lpLockerName}`
        : "LP not locked",
      ok: token.lpLockedPercent > 0,
    },
    {
      text: "Source verified on explorer",
      ok: Boolean(token.verifiedAt),
    },
    {
      text: honeypotAbsent ? "No honeypot function" : "Honeypot function present",
      ok: honeypotAbsent,
    },
    {
      text: blacklistAbsent ? "No blacklist function" : "Blacklist function present",
      ok: blacklistAbsent,
    },
    {
      text: feeChangeAbsent ? "Fee unchangeable" : "Fee can be changed",
      ok: feeChangeAbsent,
    },
    {
      text: "Trading unrenounceable after renouncement",
      ok: token.ownerRenounced,
    },
  ];
}

/** A warm-light data section with a serif title and an optional anchor id. */
function DataSection({
  id,
  title,
  children,
}: {
  id?: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="hover-lift scroll-mt-24 rounded-[var(--radius-card)] bg-[var(--color-panel)] p-[clamp(1.5rem,3vw,2.25rem)] shadow-[var(--shadow-raised)]"
    >
      <h2 className="mb-5 font-heading text-[length:var(--font-size-title)] font-semibold leading-[var(--line-height-title)] text-[var(--color-text)]">
        {title}
      </h2>
      {children}
    </section>
  );
}

export default async function TokenVerifyPage({ params }: Props) {
  const { token: slug } = await params;
  const token = await getAdapter().getTokenBySlug(slug);

  if (!token) {
    return (
      <div className="flex min-h-screen flex-col bg-[var(--color-ground)] text-[var(--color-text)]">
        <NavBar />
        <main className="flex-1">
          <VerifyNotFound query={slug} />
        </main>
        <Footer />
      </div>
    );
  }

  const allClear = isAllClear(token);
  const lines = verdictLines(token);
  const unlockFallback = formatDate(token.lpUnlockDate);

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-ground)] text-[var(--color-text)]">
      <NavBar />
      <main className="flex-1">
        {/* Breadcrumb */}
        <Container className="pt-[clamp(1.25rem,2.5vw,2rem)]">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-[var(--color-text-muted)]">
              <li>
                <Link
                  href="/verify"
                  className="underline-draw rounded-[var(--radius-floor)] font-medium outline-none focus-visible:shadow-[var(--shadow-focus-ring)]"
                >
                  Verification
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="size-3.5" />
              </li>
              <li className="font-medium text-[var(--color-text)]" aria-current="page">
                {token.name} ({token.symbol})
              </li>
            </ol>
          </nav>
        </Container>

        {/* Verdict panel: the dark sanctuary island */}
        <div className="mt-[clamp(1.5rem,3vw,2.5rem)]">
          <VerdictPanel
            token={token}
            verdictLines={lines}
            allClear={allClear}
            unlockFallback={unlockFallback}
          />
        </div>

        {/* What does this mean? plain-language explainer (prose, not cards) */}
        <Container className="py-[clamp(3rem,6vw,5rem)]">
          <div className="mx-auto max-w-[720px]">
            <h2 className="font-heading text-[length:var(--font-size-headline)] font-semibold leading-[var(--line-height-headline)] tracking-[var(--letter-spacing-headline)] text-[var(--color-text)]">
              What does this mean?
            </h2>
            <p className="mb-10 mt-3 text-[length:var(--font-size-body-lead)] leading-[var(--line-height-body-lead)] text-[var(--color-text-muted)]">
              Three plain-language answers, with the on-chain detail underneath
              each one for anyone who wants to check it.
            </p>
            <WhatThisMeans token={token} />
          </div>
        </Container>

        {/* The data sections. LP lock and owner status pair on one row; the
            admin audit and the wide anti-bot table take the full measure so the
            table never has to clip inside a half-width card. */}
        <Container className="pb-[clamp(3rem,6vw,5rem)]">
          <div className="flex flex-col gap-[clamp(1.25rem,2.5vw,1.75rem)]">
            <div className="grid grid-cols-1 gap-[clamp(1.25rem,2.5vw,1.75rem)] lg:grid-cols-2">
              <DataSection id="lp-lock" title="Liquidity lock">
                <LpLockCard token={token} />
              </DataSection>
              <DataSection id="owner-status" title="Owner status">
                <OwnerStatusCard token={token} />
              </DataSection>
            </div>
            <DataSection id="admin-functions" title="Admin functions audit">
              <AdminFunctionsTable functions={token.adminFunctions} />
            </DataSection>
            <DataSection id="anti-bot-log" title="Anti-bot log">
              <AntiBotLog token={token} />
            </DataSection>
          </div>
        </Container>

        {/* CTA */}
        <Container className="pb-[clamp(4rem,8vw,7rem)]">
          <div className="mx-auto flex max-w-[720px] flex-col items-center gap-5 rounded-[var(--radius-hero)] bg-[var(--color-panel)] p-[clamp(2rem,5vw,3.5rem)] text-center shadow-[var(--shadow-raised)]">
            <h2 className="font-heading text-[length:var(--font-size-headline)] font-semibold leading-[var(--line-height-headline)] tracking-[var(--letter-spacing-headline)] text-[var(--color-text)]">
              Want a proof page like this for your token?
            </h2>
            <p className="max-w-[52ch] text-[length:var(--font-size-body)] leading-[var(--line-height-body)] text-[var(--color-text-muted)]">
              We build the safety into the contract itself, then put it on a page
              your community can read and check, before anyone has to ask.
            </p>
            <Button
              render={<Link href="/start" />}
              nativeButton={false}
              variant="primary"
              size="lg"
            >
              Start your safe launch
            </Button>
          </div>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
