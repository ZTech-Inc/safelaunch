import { cn } from "@/lib/utils";
import { CopyButton } from "./CopyButton";
import { truncateAddress } from "./format";

type AddressPillProps = {
  /** The full address copied to the clipboard. */
  address: string;
  /** Accessible name for the copy control, e.g. "Copy owner address". */
  copyLabel: string;
  /** Render on a dark surface (the verdict island) instead of the light page. */
  tone?: "light" | "dark";
  className?: string;
};

/**
 * The on-chain address pill: a rounded, held mono chip showing the truncated
 * address, with a copy control beside it. The full address is exposed to
 * screen readers and to the clipboard; the truncation is purely visual.
 */
export function AddressPill({
  address,
  copyLabel,
  tone = "light",
  className,
}: AddressPillProps) {
  const dark = tone === "dark";
  return (
    <span className={cn("inline-flex items-center gap-1", className)}>
      <span
        className={cn(
          "inline-flex items-center rounded-[var(--radius-floor)] px-2.5 py-1",
          "font-mono text-[length:var(--font-size-mono)] leading-[var(--line-height-mono)]",
          dark
            ? "bg-[var(--color-ground-dark-sunken)] text-[var(--color-cream-text)]"
            : "bg-[var(--color-panel-sunken)] text-[var(--color-text)]",
        )}
      >
        {/* Full address for assistive tech; truncated glyphs shown visually. */}
        <span className="sr-only">{address}</span>
        <span aria-hidden="true">{truncateAddress(address)}</span>
      </span>
      <CopyButton value={address} label={copyLabel} />
    </span>
  );
}
