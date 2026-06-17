import { cn } from "@/lib/utils";

/**
 * The Sentinel Forge shield-seal mark, rendered small and static.
 *
 * This is the smallest, resolved instance of the brand's signature motif (the
 * one that assembles and performs the vault-click on /verify/[token]). The
 * named inner ids (#shield-outer, #lock-body, #keyhole, #seal-ring,
 * #verify-tick) match the motion plan's markup contract so the detail page can
 * reuse the same drawing and animate it; here it is seated and silent, a quiet
 * "this is a Sentinel Forge launch" stamp beside each verified token.
 *
 * Hand-drawn SVG, never a stock glyph or padlock clip-art. Decorative at this
 * scale, so it carries aria-hidden and the meaning is conveyed by the adjacent
 * "Verified" label.
 */
export function ShieldSeal({
  className,
  size = 22,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      // currentColor carries the mark's green: deep on the cream proof surface,
      // soft (brighter) when the global toggle puts the page on warm-dark, so
      // the seal never sinks into a dark panel.
      className={cn(
        "shrink-0 text-[var(--color-accent-teal-deep)] dark:text-[var(--color-accent-teal-soft)]",
        className,
      )}
    >
      {/* Outer protective shell */}
      <g id="shield-outer">
        <path
          d="M24 3.5l15 5.2v11.1c0 9.7-6.2 18.4-15 21.7-8.8-3.3-15-12-15-21.7V8.7l15-5.2z"
          fill="var(--color-accent-teal-soft)"
          fillOpacity="0.22"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </g>
      {/* Seal ring: the seated registration circle */}
      <g id="seal-ring">
        <circle
          cx="24"
          cy="22"
          r="10.5"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeOpacity="0.55"
          fill="none"
        />
      </g>
      {/* Lock body */}
      <g id="lock-body">
        <rect
          x="18"
          y="21"
          width="12"
          height="9.5"
          rx="2"
          fill="currentColor"
        />
        {/* Shackle */}
        <path
          d="M20.5 21v-2.2a3.5 3.5 0 017 0V21"
          stroke="currentColor"
          strokeWidth="1.7"
          fill="none"
          strokeLinecap="round"
        />
      </g>
      {/* Keyhole: a single path so the detail page can stroke-draw it */}
      <path
        id="keyhole"
        d="M24 24.2v3.2"
        stroke="var(--color-panel)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Verify tick: the seated confirmation */}
      <g id="verify-tick">
        <path
          d="M30.5 12.5l3.4 3.4 5.3-5.6"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </g>
    </svg>
  );
}
