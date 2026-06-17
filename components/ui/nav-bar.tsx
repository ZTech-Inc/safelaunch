"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/verify", label: "Verify" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
];

interface NavBarProps { className?: string; }

export function NavBar({ className }: NavBarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 w-full",
          "border-b border-[var(--color-border)] bg-[var(--color-ground)]",
          className
        )}
      >
        <div className="mx-auto flex max-w-[1280px] items-center justify-between px-[clamp(1.25rem,5vw,3rem)] py-4">
          <Link
            href="/"
            className="text-lg font-bold tracking-tight text-[var(--color-text)]"
            style={{ fontFamily: "var(--font-petrona)" }}
          >
            SafeLaunch
          </Link>
          <nav className="hidden items-center gap-6 md:flex" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="hover-shift-color text-sm font-medium"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <Link
            href="/start"
            className="hover-lift hidden rounded-[var(--radius-pill)] bg-[var(--color-accent-teal-deep)] px-5 py-2.5 text-sm font-semibold text-[var(--color-cream-text)] md:inline-flex"
          >
            Start My Launch
          </Link>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileOpen}
            className="press-scale flex items-center p-2 text-[var(--color-text)] md:hidden"
          >
            {mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </header>

      {/* Mobile sheet backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-[var(--color-text)]/30 md:hidden"
          aria-hidden="true"
          onClick={() => setMobileOpen(false)}
          style={{
            animation: "mobile-backdrop-in 200ms ease-out both",
          }}
        />
      )}

      {/* Mobile sheet panel */}
      <div
        aria-hidden={!mobileOpen}
        className={cn(
          "fixed left-0 right-0 top-[57px] z-50 md:hidden",
          "bg-[var(--color-ground)] border-b border-[var(--color-border)]",
          "overflow-hidden transition-[max-height,opacity]",
          mobileOpen
            ? "max-h-[500px] opacity-100"
            : "max-h-0 opacity-0 pointer-events-none"
        )}
        style={{
          transitionDuration: "200ms",
          transitionTimingFunction: "ease-out",
        }}
      >
        <nav
          aria-label="Mobile navigation"
          className="flex flex-col px-[clamp(1.25rem,5vw,3rem)] py-2 pb-4"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hover-shift-color flex min-h-[52px] items-center border-b border-[var(--color-border)] text-sm font-medium last:border-0"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/start"
            className="mt-4 flex items-center justify-center rounded-[var(--radius-pill)] bg-[var(--color-accent-teal-deep)] px-5 py-3 text-sm font-semibold text-[var(--color-cream-text)]"
            onClick={() => setMobileOpen(false)}
          >
            Start My Launch
          </Link>
        </nav>
      </div>

      <style>{`
        @keyframes mobile-backdrop-in {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @media (prefers-reduced-motion: reduce) {
          @keyframes mobile-backdrop-in {
            from { opacity: 1; }
            to   { opacity: 1; }
          }
        }
      `}</style>
    </>
  );
}
