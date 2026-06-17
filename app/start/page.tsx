import type { Metadata } from "next";
import Link from "next/link";
import { getAdapter } from "@/lib/data";
import type { Service } from "@/lib/data/types";
import { StartWizard } from "@/components/start/start-wizard";

export const metadata: Metadata = {
  title: "Start My Launch | Sentinel Forge",
  description:
    "Begin your safe token launch. Choose a tier, tell us about your token and anti-bot setup, and reach our launch-ops team. No sales call required.",
};

const TIER_SLUGS: ReadonlyArray<Service["slug"]> = [
  "basic",
  "standard",
  "premium",
  "retainer",
];

function normalizeTier(raw: string | string[] | undefined): Service["slug"] | null {
  if (typeof raw !== "string") return null;
  const candidate = raw.toLowerCase() as Service["slug"];
  return TIER_SLUGS.includes(candidate) ? candidate : null;
}

export default async function StartPage({
  searchParams,
}: {
  searchParams: Promise<{ tier?: string | string[] }>;
}) {
  const [services, params] = await Promise.all([
    getAdapter().listServices(),
    searchParams,
  ]);
  const initialTier = normalizeTier(params.tier);

  return (
    <div className="flex min-h-dvh flex-col bg-[var(--color-ground)]">
      {/* Quiet page-level eyebrow: wordmark + context label, not a full nav.
          The founder is focused; a full nav would distract. */}
      <header className="w-full px-[clamp(1.5rem,5vw,3rem)] pt-[max(1.5rem,env(safe-area-inset-top))]">
        <div className="mx-auto flex w-full max-w-[640px] items-center justify-between gap-4">
          <Link
            href="/"
            className="hover-shift-color font-heading text-lg font-bold tracking-tight text-[var(--color-text)]"
          >
            SafeLaunch
          </Link>
          <p className="font-sans text-[var(--font-size-label)] font-semibold tracking-[var(--letter-spacing-label)] text-[var(--color-text-muted)]">
            Start your SafeLaunch
          </p>
        </div>
      </header>

      {/* The centered wizard. max-640px, horizontally centered, full-width
          minus safe-area padding on mobile. */}
      <main className="w-full flex-1 px-[clamp(1.5rem,5vw,3rem)] py-[clamp(2rem,5vw,4rem)]">
        <div className="mx-auto w-full max-w-[640px]">
          <StartWizard services={services} initialTier={initialTier} />
        </div>
      </main>

      {/* Minimal footer line: a quiet contact for questions only. */}
      <footer className="w-full px-[clamp(1.5rem,5vw,3rem)] pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-4">
        <div className="mx-auto w-full max-w-[640px]">
          <p className="text-sm text-[var(--color-text-muted)]">
            Questions before you start?{" "}
            <a
              href="mailto:hello@sentinelforge.io"
              className="underline-draw text-[var(--color-text)]"
            >
              hello@sentinelforge.io
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
