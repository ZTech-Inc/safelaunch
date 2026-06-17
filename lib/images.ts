// Image manifest for SafeLaunch. The Creative Director (Phase 3.5) fills
// the `images` object; the build phase imports from here and never hardcodes
// an image URL, so "prefer generated, fall back to stock" and "light vs dark"
// are resolved once, in this file.
//
// Entry shapes:
//   Static:  { src: string; alt: string; width: number; height: number }
//   Themed:  { light: string; dark: string; alt: string; width: number; height: number }
//
// `src` (or `light`/`dark`) is either a /generated/... path (custom-generated
// art committed to the repo) or a valid Unsplash URL in the form:
//   https://images.unsplash.com/photo-{id}?auto=format&fit=crop&w={width}&q=80
// A made-up photo ID will 404 and show a broken image, which is a bug. Every
// fallback ID below was verified to resolve at plan time; images.unsplash.com
// is whitelisted in next.config.ts.
//
// Every entry initially points at its stock FALLBACK. After the image-gen
// batches deliver (see .portfolio-factory/imagery-plan.md), the orchestrator
// repoints delivered slots to their /generated/... path; failed generations
// stay on the fallback.
//
// The signature shield/lock/seal motif is deliberately NOT in this manifest:
// it is a hand-drawn animated SVG owned by the motion-designer / craft runner
// (build-as-css-svg), not a raster asset.
//
// ThemedImage client component lives in components/ui/themed-image.tsx
// (imported from there; do not put JSX in a .ts file).

export type StaticImageEntry = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type ThemedImageEntry = {
  light: string;
  dark: string;
  alt: string;
  width: number;
  height: number;
};

export type ImageEntry = StaticImageEntry | ThemedImageEntry;

// Phase 3.5 (Creative Director) filled these entries. Statuses and the
// where-rendered placement contract for each live in
// .portfolio-factory/imagery-plan.md.
export const images = {
  // --- About team portraits (cohesion group: team-portraits) -------------
  // Rendered on /about, team grid, each as a fully opaque 1:1 cover image
  // inside a rounded 20px card (~320 to 400px). A framed face reads correctly
  // on both the warm-dark and warm-light card, so these are static (no dark
  // variant). To-generate; on the verified Unsplash fallback until delivered.
  "about.team.portrait.halvard": {
    // where-rendered: /about team grid, lead card, opaque 1:1 cover.
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
    alt: "Halvard Brun, founder and lead Solidity engineer at Sentinel Forge.",
    width: 800,
    height: 800,
  },
  "about.team.portrait.mireille": {
    // where-rendered: /about team grid, opaque 1:1 cover.
    src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80",
    alt: "Mireille Okonkwo, smart-contract engineer at Sentinel Forge, who owns the anti-bot logic.",
    width: 800,
    height: 800,
  },
  "about.team.portrait.dorin": {
    // where-rendered: /about team grid, opaque 1:1 cover.
    src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80",
    alt: "Dorin Crandall, Rust engineer at Sentinel Forge, who owns the Solana and liquidity-locker work.",
    width: 800,
    height: 800,
  },
  "about.team.portrait.yuki": {
    // where-rendered: /about team grid, opaque 1:1 cover.
    src: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=800&q=80",
    alt: "Yuki Tanabe, front-end engineer at Sentinel Forge, who builds the verification pages and the caught-sniper dashboard.",
    width: 800,
    height: 800,
  },
  "about.team.portrait.sasha": {
    // where-rendered: /about team grid, opaque 1:1 cover.
    src: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80",
    alt: "Sasha Veidt, launch-ops lead at Sentinel Forge, the calm human point of contact for scared founders.",
    width: 800,
    height: 800,
  },

  // --- Home hero ambient (themed: light + dark) --------------------------
  // where-rendered: / hero section, full-bleed background of the hero band
  // behind the content, under a warm gradient scrim at ~28 to 38 percent
  // effective visibility; cream headline, subline, CTAs, and the shield-seal
  // sit on top. Paired light/dark so a dark texture never sits on the cream
  // ground when the theme is toggled. To-generate (light+dark); on verified
  // Unsplash fallbacks until delivered.
  "home.hero.ambient": {
    light:
      "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=2560&q=80",
    dark: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=2560&q=80",
    alt: "A warm, dim, lamp-lit craftsman's back room, soft and out of focus, giving the page a quiet safe place to sit.",
    width: 2560,
    height: 1440,
  },

  // --- Brand / social card (static) --------------------------------------
  // where-rendered: Open Graph / Twitter card image referenced from the root
  // metadata (the link-preview thumbnail when the site or a verify page is
  // shared into Discord, Telegram, or X). A fixed social card, never rendered
  // on a themed page surface, so no dark variant. To-generate; on a safe
  // non-text warm-workshop fallback until delivered.
  "site.og.default": {
    src: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1536&q=80",
    alt: "SafeLaunch by Sentinel Forge. Proof, not promises.",
    width: 1536,
    height: 864,
  },
} satisfies Record<string, ImageEntry>;

export type ImageSlot = keyof typeof images;

/**
 * Resolve an image entry to a concrete src for the given theme.
 * Falls back to `light` if theme is unresolvable.
 */
export function getImage(
  entry: ImageEntry,
  theme: "light" | "dark" = "light"
): { src: string; alt: string; width: number; height: number } {
  if ("src" in entry) {
    return entry;
  }
  return {
    src: theme === "dark" ? entry.dark : entry.light,
    alt: entry.alt,
    width: entry.width,
    height: entry.height,
  };
}

// ThemedImage is a client component; see components/ui/themed-image.tsx.
