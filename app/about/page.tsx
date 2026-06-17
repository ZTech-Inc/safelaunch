import type { Metadata } from "next";

import { NavBar } from "@/components/ui/nav-bar";
import { Footer } from "@/components/ui/footer";
import { MissionStatement } from "@/components/about/mission-statement";
import { OriginStory } from "@/components/about/origin-story";
import { TeamGrid } from "@/components/about/team-grid";
import { CredibilityStrip } from "@/components/about/credibility-strip";
import { CountUpStats } from "@/components/about/CountUpStats";
import { ValuesSection } from "@/components/about/values-section";
import { AboutCta } from "@/components/about/about-cta";
import { getAdapter } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Sentinel Forge",
  description:
    "A small studio that builds token launches honest founders can prove are safe. The story, the team, and the record anyone can inspect.",
};

export default async function AboutPage() {
  const team = await getAdapter().listTeam();

  return (
    <div
      data-theme="dark"
      className="flex min-h-screen flex-col bg-[var(--color-ground)] text-[var(--color-text)]"
    >
      <NavBar />
      <main className="flex-1">
        <MissionStatement />
        <OriginStory />
        <TeamGrid members={team} />
        <CredibilityStrip />
        {/* Imperative count-up: animates the stat spans by id when the strip
            enters view, respecting reduced motion. Renders nothing. */}
        <CountUpStats />
        <ValuesSection />
        <AboutCta />
      </main>
      <Footer />
    </div>
  );
}
