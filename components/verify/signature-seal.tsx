type SignatureSealProps = {
  /**
   * Visual state of the seal:
   * - "verified": full green-teal, every inner part seated (the all-clear state).
   * - "partial": honey, inner parts resting in the in-progress registration.
   * - "outline": honey shell only, no inner parts (the not-found state).
   */
  state?: "verified" | "partial" | "outline";
  size?: number;
  className?: string;
};

/**
 * The large signature shield-seal for /verify/[token]. Inline SVG so the motion
 * layer (Phase 4.5, GSAP) can target the named ids; this is the markup contract:
 *   #shield-outer #lock-body #keyhole #seal-ring #verify-tick #glow-pulse
 *
 * The craft pass renders the seated, resolved state directly (no animation here),
 * so the seal reads correctly before GSAP attaches and under reduced motion. The
 * verified state shows every part at full opacity with the confirmation tick; the
 * partial state rests in honey without the tick or glow; the outline state is the
 * shell only. The motion layer re-drives the inner parts from zero under
 * no-preference and reverts to this seated state otherwise.
 *
 * This is the bigger sibling of the small registry mark in shield-seal.tsx; the
 * extract phase may later merge the two into one parameterized motif.
 */
export function SignatureSeal({
  state = "verified",
  size = 120,
  className,
}: SignatureSealProps) {
  const stroke =
    state === "verified" ? "var(--color-accent-teal)" : "var(--color-honey)";
  const showInner = state !== "outline";
  const showVerified = state === "verified";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path
        id="shield-outer"
        d="M60 10 L100 28 L100 68 Q100 95 60 110 Q20 95 20 68 L20 28 Z"
        fill="none"
        stroke={stroke}
        strokeWidth="2.5"
      />
      <rect
        id="lock-body"
        x="45"
        y="52"
        width="30"
        height="22"
        rx="4"
        fill={stroke}
        opacity={showInner ? 1 : 0}
      />
      <path
        id="keyhole"
        d="M60 58 Q63 58 63 62 L61.5 70 L58.5 70 L57 62 Q57 58 60 58Z"
        fill="var(--color-ground-dark)"
        opacity={showInner ? 1 : 0}
      />
      <circle
        id="seal-ring"
        cx="60"
        cy="60"
        r="35"
        fill="none"
        stroke={stroke}
        strokeWidth="1"
        strokeDasharray="4 4"
        opacity={showInner ? 0.55 : 0}
      />
      <path
        id="verify-tick"
        d="M47 60 L55 68 L73 50"
        stroke="var(--color-accent-teal)"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
        opacity={showVerified ? 1 : 0}
      />
      <circle
        id="glow-pulse"
        cx="60"
        cy="60"
        r="50"
        fill="none"
        stroke="var(--color-accent-teal)"
        strokeWidth="0"
        opacity="0"
      />
    </svg>
  );
}
