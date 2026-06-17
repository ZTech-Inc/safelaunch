import { cn } from "@/lib/utils";

/**
 * The SafeLaunch shield-seal motif: a bespoke, handcrafted shield with an
 * integrated lock and a surrounding seal ring. NOT a stock glyph or padlock
 * clip-art. Warm green-teal on the deep ground.
 *
 * This is the lightweight HERO placeholder (the full five-stage vault-click
 * assembly lives on /verify/[token]). It carries the motion-plan structural
 * markup so Phase 4.5 can attach the GSAP assembly:
 *   - wrapper:        data-motion="shield-hero"
 *   - outer path id:  shield-hero-outer
 *   - inner part ids: shield-hero-ring, shield-hero-lock, shield-hero-glow
 *
 * Rendered seated/still by default (a safe is reassuring because it is settled).
 * Phase 4.5 owns the one calm page-load assembly; reduced-motion and slow
 * clients keep this stable, fully-seated state.
 */
export function ShieldSeal({
  className,
  decorative = false,
}: {
  className?: string;
  decorative?: boolean;
}) {
  return (
    <div
      data-motion="shield-hero"
      className={cn("relative inline-flex items-center justify-center", className)}
    >
      <svg
        viewBox="0 0 220 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role={decorative ? undefined : "img"}
        aria-hidden={decorative ? true : undefined}
        aria-label={
          decorative ? undefined : "The SafeLaunch shield-seal, a protected and verified mark"
        }
        className="h-full w-full"
      >
        {/* One-shot confirmation glow (Phase 4.5 animates; static + invisible at rest) */}
        <circle
          id="shield-hero-glow"
          cx="110"
          cy="116"
          r="92"
          fill="var(--color-accent-teal)"
          opacity="0"
        />

        {/* Outer protective shield body, warm green-teal with a soft inner step */}
        <path
          id="shield-hero-outer"
          d="M110 14
             C146 30 170 38 196 40
             C196 96 192 152 158 196
             C140 219 124 228 110 234
             C96 228 80 219 62 196
             C28 152 24 96 24 40
             C50 38 74 30 110 14 Z"
          fill="var(--color-ground-dark-raised)"
          stroke="var(--color-accent-teal)"
          strokeWidth="4"
          strokeLinejoin="round"
        />

        {/* Inner seal ring: the registration that "turns" on assembly */}
        <g id="shield-hero-ring">
          <path
            d="M110 36
               C140 49 160 55 180 57
               C180 100 176 146 150 182
               C136 201 122 209 110 214
               C98 209 84 201 70 182
               C44 146 40 100 40 57
               C60 55 80 49 110 36 Z"
            fill="none"
            stroke="var(--color-accent-teal-soft)"
            strokeWidth="2"
            strokeOpacity="0.55"
            strokeLinejoin="round"
          />
          {/* Seal notches around the ring, the handcrafted "stamped" detail */}
          <g
            stroke="var(--color-accent-teal-soft)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeOpacity="0.5"
          >
            <line x1="110" y1="44" x2="110" y2="52" />
            <line x1="150" y1="54" x2="155" y2="61" />
            <line x1="66" y1="55" x2="61" y2="62" />
            <line x1="168" y1="92" x2="176" y2="90" />
            <line x1="52" y1="92" x2="44" y2="90" />
            <line x1="150" y1="160" x2="156" y2="166" />
            <line x1="70" y1="160" x2="64" y2="166" />
          </g>
        </g>

        {/* Integrated lock at the center: shackle + body + keyhole */}
        <g id="shield-hero-lock">
          {/* Shackle, seated closed */}
          <path
            d="M88 104
               C88 88 96 78 110 78
               C124 78 132 88 132 104
               L132 116
               L120 116
               L120 104
               C120 96 116 90 110 90
               C104 90 100 96 100 104
               L100 116
               L88 116 Z"
            fill="var(--color-accent-teal-soft)"
          />
          {/* Lock body */}
          <rect
            x="80"
            y="116"
            width="60"
            height="52"
            rx="12"
            fill="var(--color-accent-teal)"
          />
          {/* Keyhole, in the warm ground so it reads as cut into the body */}
          <circle cx="110" cy="136" r="7" fill="var(--color-ground-dark)" />
          <path
            d="M107 140 H113 L115 154 H105 Z"
            fill="var(--color-ground-dark)"
          />
        </g>
      </svg>
    </div>
  );
}

/**
 * A compact, fully-static version of the same shield-seal mark, for the
 * social-proof strip and other small placements. No motion markup, no
 * assembly: it is the resolved/seated mark.
 */
export function ShieldMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("block", className)}
    >
      <path
        d="M110 14
           C146 30 170 38 196 40
           C196 96 192 152 158 196
           C140 219 124 228 110 234
           C96 228 80 219 62 196
           C28 152 24 96 24 40
           C50 38 74 30 110 14 Z"
        fill="var(--color-ground-dark-raised)"
        stroke="var(--color-accent-teal)"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <path
        d="M88 104 C88 88 96 78 110 78 C124 78 132 88 132 104 L132 116 L120 116
           L120 104 C120 96 116 90 110 90 C104 90 100 96 100 104 L100 116 L88 116 Z"
        fill="var(--color-accent-teal-soft)"
      />
      <rect x="80" y="116" width="60" height="52" rx="12" fill="var(--color-accent-teal)" />
      <circle cx="110" cy="136" r="7" fill="var(--color-ground-dark)" />
      <path d="M107 140 H113 L115 154 H105 Z" fill="var(--color-ground-dark)" />
    </svg>
  );
}
