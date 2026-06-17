import type { Metadata } from "next";
import { NavBar } from "@/components/ui/nav-bar";
import { Footer } from "@/components/ui/footer";
import { Container } from "@/components/ui/container";
import { AntiBotDemo } from "@/components/demo/anti-bot-demo";

export const metadata: Metadata = {
  title: "Anti-Bot Demo | Sentinel Forge",
  description:
    "Watch a launch's protection work. This simulation runs the opening blocks of a token launch: sniper bots attempt to grab supply, the decaying sniper tax catches them, and the log shows what reached real buyers. Mock data, no blockchain connection.",
};

export default function DemoPage() {
  return (
    <div
      data-theme="dark"
      className="flex min-h-screen flex-col bg-[var(--color-ground)] text-[var(--color-text)]"
    >
      <NavBar />
      <main className="flex-1">
        <Container className="py-[clamp(2.5rem,6vw,5rem)]">
          {/* Hero header */}
          <header className="max-w-[60ch]">
            <p className="text-[var(--font-size-label)] font-semibold tracking-[var(--letter-spacing-label)] text-[var(--color-honey)]">
              Mock simulation, no blockchain connection, no real tokens
            </p>
            <h1 className="mt-[var(--space-sm)] font-heading text-[var(--font-size-display)] font-semibold leading-[var(--line-height-display)] tracking-[var(--letter-spacing-display)] text-[var(--color-cream-text)]">
              Watch your launch protection work.
            </h1>
            <p className="mt-[var(--space-sm)] text-[var(--font-size-body-lead)] leading-[var(--line-height-body-lead)] text-[var(--color-cream-text-muted)]">
              A sniper bot tries to buy tokens the instant a launch goes live,
              before your real community can, and then dumps on them. Here is what
              the protection does about it.
            </p>
          </header>

          {/* Interactive simulation */}
          <div className="mt-[var(--space-lg)]">
            <AntiBotDemo />
          </div>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
