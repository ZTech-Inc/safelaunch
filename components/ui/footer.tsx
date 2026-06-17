import Link from "next/link";
import { ShieldMark } from "@/components/home/shield-seal";

// Shared footer, warm-light surface. Used by verify, how-it-works, pricing,
// demo, about, and start (six pages). Home ships its own dark SiteFooter.
// Three-column layout: brand + tagline, nav links, contact.

const navLinks = [
  { href: "/how-it-works", label: "How It Works" },
  { href: "/verify", label: "Verify a Token" },
  { href: "/demo", label: "Anti-Bot Demo" },
  { href: "/about", label: "About" },
  { href: "/pricing", label: "Pricing" },
  { href: "/start", label: "Start My Launch" },
];

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-ground)] py-[clamp(2.5rem,5vw,4rem)]">
      <div className="mx-auto max-w-[1280px] px-[clamp(1.25rem,5vw,3rem)]">
        <div className="grid grid-cols-1 gap-[var(--space-lg)] sm:grid-cols-3">
          {/* Column 1: Brand */}
          <div>
            <div className="flex items-center gap-2.5">
              {/* ShieldMark is dark-palette only; wrap in a dark micro-island
                  so the teal stroke reads against the light footer ground. */}
              <span
                data-theme="dark"
                className="inline-flex shrink-0 items-center justify-center rounded-[var(--radius-base)] bg-[var(--color-ground-dark-raised)] p-1.5"
              >
                <ShieldMark className="h-6 w-5" />
              </span>
              <span className="font-heading text-base font-semibold text-[var(--color-text)]">
                Sentinel Forge
              </span>
            </div>
            <p className="mt-[var(--space-sm)] text-sm leading-relaxed text-[var(--color-text-muted)]">
              Token launch safety since 2023.
            </p>
          </div>

          {/* Column 2: Navigation */}
          <nav aria-label="Footer navigation">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
              Navigation
            </p>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="underline-draw text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 3: Contact */}
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
              Contact
            </p>
            <p className="text-sm text-[var(--color-text-muted)]">
              <a
                href="mailto:hello@sentinelforge.io"
                className="underline-draw hover:text-[var(--color-text)]"
              >
                hello@sentinelforge.io
              </a>
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">
              Audit reports available on request.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-[var(--space-lg)] border-t border-[var(--color-border)] pt-[var(--space-md)]">
          <p className="text-xs text-[var(--color-text-muted)]">
            &copy; 2026 Sentinel Forge. All launches independently verified.
          </p>
        </div>
      </div>
    </footer>
  );
}
