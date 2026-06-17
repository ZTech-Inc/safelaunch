import { cn } from "@/lib/utils";

/**
 * The SafeLaunch shield-seal in its resolved / seated (fully-closed) state.
 * Original handcrafted SVG, warm and substantial, never a stock glyph. On /start
 * it is a still, settled mark at the top of the success panel (the Verify page
 * owns the animated vault-click). Decorative: marked aria-hidden, with the
 * meaning carried by the surrounding heading and copy.
 */
export function ShieldSealMark({
  size = 48,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      {/* Outer shield body, deep protective green */}
      <path
        d="M32 4.5 54 12.5v18.2c0 14.1-8.9 24.1-22 29.3C18.9 54.8 10 44.8 10 30.7V12.5L32 4.5Z"
        fill="var(--color-accent-teal-deep)"
      />
      {/* Inset shield face, soft warm tint to give the seal depth */}
      <path
        d="M32 10.6 48.6 16.6v14.1c0 11-6.9 18.8-16.6 23-9.7-4.2-16.6-12-16.6-23V16.6L32 10.6Z"
        fill="var(--color-accent-teal-soft)"
        fillOpacity="0.32"
      />
      {/* Lock body, seated closed */}
      <rect
        x="23"
        y="30"
        width="18"
        height="14"
        rx="3.2"
        fill="var(--color-cream-text)"
      />
      {/* Lock shackle, fully down / closed */}
      <path
        d="M27 30v-4.5a5 5 0 0 1 10 0V30"
        stroke="var(--color-cream-text)"
        strokeWidth="2.6"
        strokeLinecap="round"
        fill="none"
      />
      {/* Keyhole, in the deep green so the lock reads as solid */}
      <circle cx="32" cy="35.5" r="2.4" fill="var(--color-accent-teal-deep)" />
      <path
        d="M32 37.4v3.2"
        stroke="var(--color-accent-teal-deep)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
