import type { Metadata } from "next";
import { getAdapter } from "@/lib/data";
import { NavBar } from "@/components/ui/nav-bar";
import { Footer } from "@/components/ui/footer";
import { Container } from "@/components/ui/container";
import { TokenTable } from "@/components/verify/token-table";

export const metadata: Metadata = {
  title: "Verified launches | SafeLaunch by Sentinel Forge",
  description:
    "Every token Sentinel Forge has launched, with its public verification record: lock status, liquidity unlock date, renounced ownership, and snipers caught. Search any token by name or address and inspect the proof.",
};

export default async function VerifyIndexPage() {
  const tokens = await getAdapter().listTokens();

  return (
    <div className="flex min-h-dvh flex-col bg-[var(--color-ground)]">
      <NavBar />
      <main className="flex-1">
        <Container className="py-[var(--space-lg)]">
          {/* Page header + plain-language "what Verified means" strip */}
          <header className="max-w-[60ch]">
            <p className="text-[0.8125rem] font-semibold uppercase tracking-[0.1em] text-[var(--color-accent-teal-deep)] dark:text-[var(--color-accent-teal-soft)]">
              Verified launches
            </p>
            <h1 className="mt-3 font-heading text-[var(--font-size-headline)] font-semibold leading-[var(--line-height-headline)] tracking-[var(--letter-spacing-headline)] text-[var(--color-text)]">
              Every token we have launched, open for anyone to check
            </h1>
            <p className="mt-4 text-[1.0625rem] leading-relaxed text-[var(--color-text-muted)]">
              Every token on this list was launched by Sentinel Forge with verified
              source code, confirmed-absent mint functions, and publicly locked
              liquidity. Click any token to inspect the proof yourself.
            </p>
          </header>

          {/* Searchable, sortable registry */}
          <div className="mt-[var(--space-lg)]">
            <TokenTable tokens={tokens} />
          </div>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
