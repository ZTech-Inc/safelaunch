/**
 * The verdict dot-ring delight (motion-plan Section 6.1). When the shield
 * assembly completes on an all-clear verdict, a brief ring of small dots
 * radiates outward from the shield center (opacity 1 to 0, scale 1 to 1.5,
 * 600ms), a quiet satisfied exhale. It fires once and does not loop.
 *
 * CSS animation only (transform + opacity, on a small bounded ring). The
 * animation is gated on the data-verdict-celebrate attribute that the GSAP
 * timeline sets on the shield-assembly wrapper at completion, so the dots stay
 * invisible and inert until the assembly seats. Suppressed entirely under
 * reduced motion (the seated verdict is its own reward).
 *
 * This is a server-safe presentational component: the keyframes are inlined in a
 * scoped style tag so the one-off delight does not need to live in globals.css.
 */
export function VerdictDotRing() {
  // Eight dots evenly spaced around the ring.
  const dots = Array.from({ length: 8 }, (_, i) => (i / 8) * 360);

  return (
    <div
      aria-hidden="true"
      className="dot-ring pointer-events-none absolute left-1/2 top-1/2 h-0 w-0 -translate-x-1/2 -translate-y-1/2"
    >
      {dots.map((deg) => (
        <span
          key={deg}
          className="dot-ring__dot"
          style={{ transform: `rotate(${deg}deg) translateY(-42px)` }}
        />
      ))}

      <style>{`
        /* The ring is hidden until the assembly seats and the GSAP timeline adds
           data-verdict-celebrate; the dots themselves are opaque so the ring's
           own animated opacity is what fades the whole group out. */
        .dot-ring {
          opacity: 0;
        }
        .dot-ring__dot {
          position: absolute;
          left: -3px;
          top: -3px;
          height: 6px;
          width: 6px;
          border-radius: 9999px;
          background: var(--color-accent-teal-soft);
        }
        [data-verdict-celebrate="true"] .dot-ring {
          animation: verdict-dot-ring 600ms var(--motion-ease-out) 1 forwards;
        }
        @keyframes verdict-dot-ring {
          0% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
          }
          100% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(1.5);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          [data-verdict-celebrate="true"] .dot-ring {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}
