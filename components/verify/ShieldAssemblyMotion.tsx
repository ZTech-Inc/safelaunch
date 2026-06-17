"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

type ShieldAssemblyMotionProps = {
  /**
   * True when every check passed. Only the all-clear state earns the celebratory
   * vault-click overshoot, the warm green glow, and the dot-ring delight. The
   * partial state seats its parts calmly in the honey registration with no
   * celebration (motion-plan Section 1: "never coral", "no celebratory glow").
   */
  allClear: boolean;
};

/**
 * The signature shield-seal assembly (motion-plan Section 1 + Section 2). This
 * client component mounts inside the data-motion="shield-assembly" wrapper in
 * VerdictPanel and drives the SignatureSeal's named SVG ids with a GSAP timeline:
 *
 *   #shield-outer  outer shell draws in (scale from center)
 *   #lock-body     the lock body materializes and settles
 *   #keyhole       the keyhole appears
 *   #seal-ring     the registration ring rotates to its locked position
 *   #verify-tick   the confirmation tick strokes in (all-clear only)
 *   #glow-pulse    a one-shot warm green-teal glow that fades out (all-clear)
 *
 * The whole panel performs the vault-click seat (1.08 to 1.0, two keyframes on a
 * fast ease-out, the single sanctioned overshoot on the site) on completion, and
 * the dot-ring delight radiates once. Nothing loops or fidgets afterward.
 *
 * All motion is gated on gsap.matchMedia so prefers-reduced-motion collapses to
 * the seated, resolved state (a single soft opacity fade-in, no sequence). The
 * scope ref attaches to the wrapper so selectors resolve to the sibling SVG.
 */
export function ShieldAssemblyMotion({ allClear }: ShieldAssemblyMotionProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // The wrapper this component is mounted into (its parent), which carries
      // the data-motion="shield-assembly" hook and holds the SignatureSeal SVG.
      const wrapper = containerRef.current?.parentElement ?? undefined;

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // The vault-click seat and the dot-ring delight fire once when the whole
        // timeline completes (all-clear only). Using onComplete (rather than an
        // inline .add cue) keeps the celebration tied to the real end of the
        // sequence and survives the dev Strict-Mode double-invoke, since the
        // surviving instance's timeline runs to completion.
        const celebrate = () => {
          if (!wrapper || !allClear) return;
          // The CSS @keyframes vault-click one-shot (globals.css utilities).
          wrapper.classList.add("vault-click");
          wrapper.addEventListener(
            "animationend",
            () => wrapper.classList.remove("vault-click"),
            { once: true },
          );
          // The dot-ring delight radiates once (motion-plan Section 6.1).
          wrapper.setAttribute("data-verdict-celebrate", "true");
        };

        const tl = gsap.timeline({ delay: 0.3, onComplete: celebrate });

        // Stage 1: the outer protective shell arrives and establishes the ground.
        tl.fromTo(
          "#shield-outer",
          { opacity: 0, scale: 0.92, transformOrigin: "center" },
          { opacity: 1, scale: 1, duration: 0.4, ease: "expo.out" },
        )
          // Stage 2: the lock body materializes and rises into place.
          .fromTo(
            "#lock-body",
            { opacity: 0, y: 6 },
            { opacity: 1, y: 0, duration: 0.3, ease: "power3.out" },
            "-=0.1",
          )
          // Stage 3: the keyhole appears.
          .fromTo(
            "#keyhole",
            { opacity: 0 },
            { opacity: 1, duration: 0.25, ease: "power3.out" },
          )
          // Stage 4: the seal ring rotates to its seated registration. It rests
          // at 0.55 opacity (the seated value the SVG renders statically).
          .fromTo(
            "#seal-ring",
            { opacity: 0, rotation: -18, transformOrigin: "center" },
            { opacity: 0.55, rotation: 0, duration: 0.4, ease: "expo.out" },
            "-=0.1",
          );

        if (allClear) {
          // Stage 5: the verification tick strokes in.
          tl.fromTo(
            "#verify-tick",
            { opacity: 1, strokeDasharray: 40, strokeDashoffset: 40 },
            { strokeDashoffset: 0, duration: 0.4, ease: "power3.out" },
          )
            // Stage 6: the vault-click. The whole seal seats with a brief
            // mechanical overshoot (1.08 to 1.0), the single sanctioned snap.
            .fromTo(
              wrapper ?? "#shield-outer",
              { scale: 1 },
              { scale: 1.08, duration: 0.09, ease: "power2.out", transformOrigin: "center" },
            )
            .to(wrapper ?? "#shield-outer", {
              scale: 1,
              duration: 0.09,
              ease: "power2.in",
            })
            // Simultaneously the one-shot warm green-teal glow blooms and fades
            // out completely. It does not loop (motion-plan: a safe is settled).
            .fromTo(
              "#glow-pulse",
              { opacity: 0, strokeWidth: 0, scale: 1, transformOrigin: "center" },
              {
                opacity: 0.35,
                strokeWidth: 8,
                scale: 1.15,
                duration: 0.3,
                ease: "sine.out",
              },
              "<",
            )
            .to("#glow-pulse", {
              opacity: 0,
              strokeWidth: 0,
              duration: 0.3,
              ease: "sine.in",
            });
          // The vault-click seat and dot-ring delight fire from the timeline's
          // onComplete (set above), so they land exactly when the seal seats.
        }

        return () => {
          tl.kill();
          // Tear down only the transient one-shot class; the celebrate flag is
          // left to unmount with the subtree (navigating away removes it).
          if (wrapper) wrapper.classList.remove("vault-click");
        };
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        // Reduced motion: render directly to the fully seated state, with a
        // single soft opacity fade so nothing pops in jarringly. No sequence,
        // no rotation, no overshoot, no glow.
        gsap.fromTo(
          ["#shield-outer", "#lock-body", "#keyhole"],
          { opacity: 0 },
          { opacity: 1, duration: 0.3, ease: "power1.out" },
        );
        gsap.fromTo(
          "#seal-ring",
          { opacity: 0 },
          { opacity: 0.55, duration: 0.3, ease: "power1.out" },
        );
        if (allClear) {
          gsap.set("#verify-tick", { opacity: 1 });
        }
        return () => {};
      });

      return () => mm.revert();
    },
    { scope: containerRef, dependencies: [allClear] },
  );

  return (
    <div
      ref={containerRef}
      data-gsap-shield
      aria-hidden
      className="pointer-events-none absolute inset-0"
    />
  );
}
