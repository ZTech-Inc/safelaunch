import Image from "next/image";

import { Container } from "@/components/ui/container";
import { images, getImage } from "@/lib/images";
import type { TeamMember } from "@/lib/data/types";

/**
 * Section 3: Team grid.
 * Four real people, each in a warm-dark raised card with a fully opaque 1:1
 * portrait from lib/images.ts. 4 columns wide, 2 mid, 1 narrow.
 */
export function TeamGrid({ members }: { members: TeamMember[] }) {
  return (
    <section className="py-[clamp(3.5rem,7vw,6rem)]">
      <Container>
        <header className="max-w-[40rem]">
          <h2 className="text-balance font-heading text-[length:var(--font-size-headline)] font-semibold leading-[var(--line-height-headline)] tracking-[var(--letter-spacing-headline)] text-[var(--color-cream-text)]">
            The people behind it
          </h2>
          <p className="mt-[var(--space-sm)] text-pretty font-sans text-[length:var(--font-size-body-lead)] leading-[var(--line-height-body-lead)] text-[var(--color-cream-text-muted)]">
            A small team. Real backgrounds. Three years of launches.
          </p>
        </header>

        {members.length === 0 ? (
          <p className="mt-[var(--space-lg)] max-w-[40rem] font-sans text-[length:var(--font-size-body)] leading-[var(--line-height-body)] text-[var(--color-cream-text-muted)]">
            The team page is being updated right now. In the meantime you can see the
            record on the verify pages, or reach us at hello@sentinelforge.io.
          </p>
        ) : (
          <ul
            role="list"
            className="mt-[var(--space-lg)] grid grid-cols-1 gap-[var(--space-md)] min-[640px]:grid-cols-2 min-[1024px]:grid-cols-4"
          >
            {members.map((member, index) => (
              <TeamCard key={member.id} member={member} priority={index < 2} />
            ))}
          </ul>
        )}
      </Container>
    </section>
  );
}

function TeamCard({ member, priority }: { member: TeamMember; priority?: boolean }) {
  // Team portraits are static (no dark variant); getImage handles both shapes
  // and is type-safe across the full slot keyset. This page is dark, so request
  // the dark resolution; for these static entries it returns the same src.
  const portrait = getImage(images[member.photoSlot], "dark");

  return (
    <li className="hover-lift flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] bg-[var(--color-ground-dark-raised)] p-[clamp(1.25rem,2vw,1.5rem)]">
      <div className="relative aspect-square w-full overflow-hidden rounded-[var(--radius-base)]">
        <Image
          src={portrait.src}
          alt={portrait.alt}
          fill
          sizes="(max-width:639px) 100vw, (max-width:1023px) 50vw, 25vw"
          className="object-cover"
          priority={priority}
        />
      </div>

      <div className="mt-[var(--space-sm)] flex flex-1 flex-col">
        <h3 className="font-heading text-[length:var(--font-size-title)] font-semibold leading-[var(--line-height-title)] text-[var(--color-cream-text)]">
          {member.name}
        </h3>
        <p className="mt-1 font-sans text-[length:var(--font-size-label)] font-semibold uppercase tracking-[var(--letter-spacing-label)] text-[var(--color-accent-teal-soft)]">
          {member.role}
        </p>
        <p className="mt-0.5 font-sans text-[length:var(--font-size-label)] text-[var(--color-cream-text-muted)]">
          {member.location}
        </p>

        <p className="mt-[var(--space-sm)] text-pretty font-sans text-[0.9375rem] leading-[1.6] text-[var(--color-cream-text)]/90">
          {member.bio}
        </p>

        <p className="mt-[var(--space-sm)] flex items-start gap-2 border-t border-[var(--color-border-dark)] pt-[var(--space-sm)] font-sans text-[0.8125rem] leading-[1.45] text-[var(--color-honey)]">
          <span aria-hidden="true" className="mt-[0.15em] inline-block size-1.5 shrink-0 rounded-full bg-[var(--color-honey)]" />
          {member.credentials}
        </p>
      </div>
    </li>
  );
}
