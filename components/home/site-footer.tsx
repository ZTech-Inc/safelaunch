import Link from "next/link";
import { ShieldMark } from "@/components/home/shield-seal";

// Home footer, dark surface. Richer than the shared Footer stub per the brief
// (shield mark, three nav columns, social, studio line). Candidate to promote
// to the shared components/ui/footer.tsx in Phase 5 (extract).

const columns: { heading: string; links: { href: string; label: string }[] }[] = [
  {
    heading: "Service",
    links: [
      { href: "/", label: "Home" },
      { href: "/how-it-works", label: "How It Works" },
      { href: "/pricing", label: "Pricing" },
      { href: "/start", label: "Start My Launch" },
    ],
  },
  {
    heading: "Tools",
    links: [
      { href: "/verify", label: "Token Verification" },
      { href: "/demo", label: "Anti-Bot Demo" },
    ],
  },
  {
    heading: "Studio",
    links: [
      { href: "/about", label: "About Sentinel Forge" },
      { href: "/start", label: "Contact" },
    ],
  },
];

const social: { href: string; label: string }[] = [
  { href: "https://t.me/sentinelforge", label: "Telegram" },
  { href: "https://x.com/sentinelforge", label: "X / Twitter" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--color-border-dark)] bg-[var(--color-ground-dark-sunken)] text-[var(--color-cream-text)]">
      <div className="mx-auto w-full max-w-[1280px] px-[clamp(1.25rem,5vw,3rem)] py-[clamp(2.5rem,5vw,4rem)]">
        <div className="grid grid-cols-1 gap-[var(--space-lg)] md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div className="max-w-[34ch]">
            <div className="flex items-center gap-3">
              <ShieldMark className="h-8 w-7 shrink-0" />
              <span className="font-heading text-lg font-semibold text-[var(--color-cream-text)]">
                Sentinel Forge
              </span>
            </div>
            <p className="mt-[var(--space-sm)] font-sans text-[0.9375rem] leading-[1.6] text-[var(--color-cream-text-muted)]">
              We build the proof into the token itself, and put it on a page anyone
              can inspect. Proof, not promises.
            </p>
          </div>

          {columns.map((col) => (
            <nav key={col.heading} aria-label={col.heading}>
              <h2 className="font-sans text-[var(--font-size-label)] font-semibold uppercase tracking-[var(--letter-spacing-label)] text-[var(--color-cream-text-muted)]">
                {col.heading}
              </h2>
              <ul className="mt-[var(--space-sm)] flex flex-col gap-[var(--space-xs)]">
                {col.links.map((link) => (
                  <li key={`${col.heading}-${link.label}`}>
                    <Link
                      href={link.href}
                      className="underline-draw font-sans text-[0.9375rem] text-[var(--color-cream-text-muted)] hover:text-[var(--color-cream-text)]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-[var(--space-lg)] flex flex-col gap-[var(--space-sm)] border-t border-[var(--color-border-dark)] pt-[var(--space-md)] sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-[var(--space-md)] gap-y-[var(--space-2xs)]">
            <p className="font-sans text-[0.875rem] text-[var(--color-cream-text-muted)]">
              Built by Sentinel Forge. Proof, not promises.
            </p>
            <p className="font-sans text-[0.8125rem] text-[var(--color-cream-text-muted)] opacity-80">
              Sentinel Forge Labs, registered in Tallinn.
            </p>
          </div>
          <ul className="flex items-center gap-[var(--space-md)]">
            {social.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-draw font-sans text-[0.875rem] font-semibold text-[var(--color-cream-text-muted)] hover:text-[var(--color-cream-text)]"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
