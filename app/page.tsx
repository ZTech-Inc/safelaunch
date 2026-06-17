import type { Metadata } from "next";
import { Suspense } from "react";
import { NavBar } from "@/components/ui/nav-bar";
import { Hero } from "@/components/home/hero";
import { ServiceTiers } from "@/components/home/service-tiers";
import { HowItWorks } from "@/components/home/how-it-works";
import { Testimonials, TestimonialsSkeleton } from "@/components/home/testimonials";
import { SiteFooter } from "@/components/home/site-footer";
import { getAdapter } from "@/lib/data";

export const metadata: Metadata = {
  title: "SafeLaunch by Sentinel Forge",
  description:
    "Launch a token your community can verify is clean, before they have to ask. Sentinel Forge builds the proof into the token itself, and puts it on a page anyone can inspect.",
};

export default async function HomePage() {
  const services = await getAdapter().listServices();

  return (
    // Home is dark-default (warm safe-room register). data-theme resolves every
    // theme-aware token to its warm-deep value across this whole surface.
    <div
      data-theme="dark"
      className="flex min-h-screen flex-col bg-[var(--color-ground-dark)] text-[var(--color-cream-text)]"
    >
      <NavBar />
      <main className="flex-1">
        <h1 className="sr-only">
          SafeLaunch by Sentinel Forge: token launch safety, proof not promises
        </h1>
        <Hero />
        <ServiceTiers services={services} />
        <HowItWorks />
        <Suspense fallback={<TestimonialsSkeleton />}>
          <Testimonials />
        </Suspense>
      </main>
      <SiteFooter />
    </div>
  );
}
