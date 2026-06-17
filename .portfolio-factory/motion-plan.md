# Motion Plan: SafeLaunch (Sentinel Forge)

**Phase 3.6 deliverable.** The holistic motion and interaction layer for the SafeLaunch site, planned across all eight surfaces so the motion reads as one coherent vocabulary. Phase 3.7 (scaffold-finalize) implements the named hover/press utility classes in `app/globals.css` from Section 4. Phase 4 (build) lays down the structural markup noted per item. Phase 4.5 (motion-implement) attaches the motion, driving impeccable `animate` / `delight` for the everyday layer and loading the bundled `gsap-*` skills before writing the GSAP for the signature and scroll-driven items.

## Motion north star

The brand thesis made physical: **the vault-click.** Precise, deliberate, purposeful. Nothing bounces, nothing wobbles, nothing drifts. The whole site is calm and still by default, with one signature: the shield-seal assembly and its vault-click seat on `/verify/[token]`. Motion here lowers a frightened person's pulse, it never raises it. Restrained, not exuberant.

**Easing family (the whole site speaks one easing language):**
- Standard reveal / transition: **ease-out-quart**, `cubic-bezier(0.25, 1, 0.3, 1)`. Maps to the design token `--motion-ease-out-quart`.
- Larger, more deliberate entrances (About origin story, the shield assembly stages): **ease-out-expo**, `cubic-bezier(0.16, 1, 0.3, 1)`. Maps to `--motion-ease-out-expo`.
- Quick element-local hover / press: **ease-out**, `cubic-bezier(0.33, 0, 0.2, 1)` or the native `ease-out`. Maps to `--motion-ease-out`.
- **No bounce. No elastic. No overshoot anywhere except the one controlled vault-click snap** (1.08 to 1.0, two keyframes on a fast ease-out, not a spring). This is the single sanctioned overshoot on the site and it is mechanical, not springy.

**Duration tokens referenced throughout (Phase 3.7 sets the values in `app/globals.css`):**
- `--motion-duration-fast`: 150ms (hover, press, color shifts)
- `--motion-duration-base`: 200ms to 250ms (small reveals, accordion, demo log entries)
- `--motion-duration-slow`: 300ms to 400ms (page-load reveals, scroll reveals, verdict panel)
- `--motion-duration-deliberate`: 500ms to 600ms (About origin entrance, dot-ring delight, count-up)

**Performance and accessibility (non-negotiable, applies to every item below):**
- Animate **only `transform` and `opacity`.** Collapsibles use `grid-template-rows` (never `height`). The dot-ring delight uses `transform` and `opacity` only. No `width` / `height` / `top` / `left` / `margin` animation anywhere.
- No `filter: blur()` on any load or scroll path. The only sanctioned filter-adjacent effect is the verdict glow, expressed as an animated `box-shadow` on a bounded element, fading out, not looping.
- `prefers-reduced-motion: reduce` collapses everything to its final, seated state. Per-item the mechanism is named: Framer Motion via its built-in reducer (`useReducedMotion()`); CSS via `@media (prefers-reduced-motion: reduce)` blocks; GSAP via `gsap.matchMedia({ "(prefers-reduced-motion: no-preference)": ... })` so the animation only runs when motion is welcome and reverts automatically otherwise.
- The hero must paint fast: no multi-second hang, no blocking JS, no giant unoptimized image. The shield SVG is inline markup (no network round trip), and its assembly is gated so a reduced-motion or slow client sees a stable, seated hero immediately.
- No em dashes anywhere in code, comments, or copy.

---

## 1. Signature Element

**The shield-seal assembly and vault-click on `/verify/[token]`.** This is the emotional climax of the entire site, the moment a scared founder exhales. It is the one element the site is remembered for.

**What it is.** An original SVG shield-seal (the bespoke motif from DESIGN.md, never a stock glyph or padlock clip-art) that assembles from its component parts and then seats with a vault-click snap. The parts assemble in order, the seal ring rotates to its locked position, and the central seal stamps down with a brief mechanical scale overshoot that snaps to rest, simultaneous with a warm green-teal glow pulse. It reads as a well-machined vault door easing the last few millimeters into place and seating with quiet, secure finality.

**Mechanism: GSAP timeline.** Multi-cue, five-plus stages. This is the high-craft custom work that earns GSAP. Phase 4.5 loads `gsap-core`, `gsap-timeline`, and `gsap-react` (the code lives in a React client component) before writing it. Stages, in order:
1. **Outer shell fades in.** `#shield-outer` from `opacity: 0, scale: 0.92` to `opacity: 1, scale: 1.0` over ~400ms ease-out-expo. The protective shell arrives first and establishes the ground.
2. **Inner parts sequence in.** `#lock-body` then the surrounding inner layers fade and rise into place, staggered ~120ms apart, each ~300ms ease-out-quart, `opacity 0 to 1` with a small `y` settle (6px to 0).
3. **Keyhole draws.** `#keyhole` reveals via a stroke-draw (animate `strokeDashoffset` from full length to 0) over ~350ms ease-out-quart, or a clip-based reveal if the keyhole is a filled shape. Transform/opacity-safe; no layout.
4. **Seal ring rotates to lock position.** `#seal-ring` rotates a small fixed amount (for example -18deg to 0deg) into its seated registration over ~400ms ease-out-expo. This is the "turning the mechanism" beat.
5. **The vault-click.** `#verify-tick` (the verification tick) settles in, and the whole seal performs the click: a brief scale overshoot **1.08 to 1.0** expressed as two keyframes on a fast ease-out (~180ms total), not a spring, not an elastic. Simultaneously `#glow-pulse` runs a one-shot warm green-teal glow (opacity 0 to ~0.35 to 0, scale 1.0 to ~1.15 to 1.0) over ~600ms and fades out completely. The Seated shadow token deepens on the panel at this beat. Then the seal is still. It does not loop, pulse, or fidget afterward; a safe is reassuring because it is settled.

**Trigger.** On the `/verify/[token]` page, the timeline plays once the verdict data has loaded, when the verdict panel is in view (IntersectionObserver-style gate at ~0.2 threshold, or immediately on mount if already in view). It is replayable on demand but does not re-fire on scroll-up. On a partial token it seats only partway and rests in a calm honey state (never coral): stages 1 to 3 complete, the seal ring and tick hold in the honey "in progress" registration, and there is no celebratory glow. On a not-found / 404-within-page state the shield renders as a honey outline with no assembly.

**Structural markup Phase 4 must lay down.** A wrapper with a motion hook and a clean SVG with named ids the GSAP selectors resolve to:

```html
<div data-motion="shield-assembly">
  <svg ...>
    <g id="shield-outer">...</g>
    <g id="lock-body">...</g>
    <path id="keyhole" ... />
    <g id="seal-ring">...</g>
    <g id="verify-tick">...</g>
    <circle id="glow-pulse" ... />  <!-- or a bounded element for the box-shadow / opacity glow -->
  </svg>
</div>
```

The SVG must be inline (not an `<img>` or background) so GSAP can target the inner ids. Each id is a transform-able element (a `<g>`, `<path>`, `<circle>`). The keyhole is a single `<path>` so a stroke-draw is available. The whole assembly is wrapped in the `data-motion="shield-assembly"` container that the `useGSAP` scope ref attaches to. The same SVG markup, at smaller scale and in a resolved/static state, is reused as the header/footer mark and the `/verify` index badges; only the `/verify/[token]` instance gets the timeline.

**Imagery dependency.** None external. The shield-seal is bespoke inline SVG built by the craft runner per DESIGN.md's signature-component spec; it is not an imagery-plan slot and needs no delegation to the Creative Director. (Phase 3.5 imagery is still pending; this item does not block on it.)

**Performance.** Transform and opacity only on the main path, plus the bounded one-shot `box-shadow`/opacity glow on `#glow-pulse`. The scale overshoot is two keyframes (1.08 to 1.0) on a fast ease-out, not a spring. No `filter: blur()` on the animation path. The SVG is lightweight inline markup; the page is light-first and the verdict panel is a dark island, so there is no heavy asset to load. The timeline total runs ~1.8 to 2.4s, calm and unhurried, and never blocks interaction (the countdown, copy buttons, and explorer link are live immediately).

**prefers-reduced-motion.** Skip the assembly entirely. The shield renders directly to its fully seated, resolved state, then a single 300ms opacity fade-in (`opacity 0 to 1`) so it does not pop in jarringly. No stage sequence, no rotation, no overshoot, no glow. Gated via `gsap.matchMedia({ "(prefers-reduced-motion: no-preference)": ... })`; the no-preference branch owns the full timeline, and when the query does not match GSAP reverts to the seated state automatically.

---

## 2. Page-load Orchestration

One well-staged first-paint reveal per page. Never a dozen scattered fade-ins; the hero is visible and stable fast. Each entry states mechanism, timing, performance note.

### Home (`/`)
- **Sequence.** Hero headline (Petrona display) fades and rises: `opacity 0 to 1`, `translateY 16px to 0` over **350ms ease-out-quart**. Then the subline and the primary CTA + "See a live example" ghost link stagger in **100ms apart** after the headline. The shield SVG (right column) begins a **lightweight** assembly at a **200ms offset** from first paint: the outer protective shape settles and the lock seats with a single soft vault-click micro-settle (0.98 to 1.0, brief warm-green confirmation that fades), then stills. This is the home variant, not the full five-stage `/verify/[token]` assembly: just the outer shape plus the central seat, in roughly 1.2 to 1.5s total.
- **Mechanism.** Headline / subline / CTA stagger: Framer Motion (a single 1-to-2-cue stagger). The shield assembly: GSAP timeline (it is the signature element's home-page variant; Phase 4.5 loads `gsap-core` / `gsap-timeline` / `gsap-react`). Same `data-motion="shield-assembly"` markup contract as Section 1, fewer stages.
- **Performance.** Transform and opacity only. The shield is inline SVG (no asset load). The headline is the LCP element and paints immediately; its 350ms rise starts from `opacity` near 1 is avoided by keeping the reveal short and transform-based. Nothing competes with the seal for the first 1.5s, then the page is calm.

### How-it-works (`/how-it-works`)
- **Sequence.** Nothing dramatic. The first section heading and the one-paragraph orientation intro fade in over **250ms ease-out-quart** (`opacity 0 to 1`, optional `translateY 12px to 0`). The reading begins immediately; this is a reading-first surface.
- **Mechanism.** Framer Motion (single cue) or CSS reveal. No GSAP on load.
- **Performance.** Transform and opacity only. Light-first surface, no heavy hero asset.

### Verify index (`/verify`)
- **Sequence.** The list skeleton shimmers while data loads (warm shimmer, hue ~60, never cold), then the token list items fade in **sequentially with a 40ms stagger** (`opacity 0 to 1`, small `translateY` rise) once resolved.
- **Mechanism.** Framer Motion list stagger (`staggerChildren`), with the loading skeleton as a CSS shimmer (`@keyframes`, warm gradient sweep, paused under reduced motion).
- **Performance.** Transform and opacity for the item reveal; the shimmer animates `background-position` on a bounded element (acceptable, no layout). Skeleton card dimensions match real cards so there is no layout shift on resolution.

### Verify detail (`/verify/[token]`)
- **Sequence.** The verdict panel is the hero. It animates in **as a whole**: `scale 0.97 to 1.0`, `opacity 0 to 1` over **400ms ease-out-quart**. Then the shield assembly begins inside it (the full five-stage signature timeline from Section 1). The surrounding data cards below use the standard scroll-reveal vocabulary (Section 3), not the load orchestration.
- **Mechanism.** Verdict panel whole-panel entrance: GSAP (it sequences directly into the signature timeline, so it lives in the same `useGSAP` scope as the shield rather than splitting mechanisms mid-beat). Phase 4.5 loads `gsap-core` / `gsap-timeline` / `gsap-react`.
- **Performance.** Transform and opacity only for the panel entrance. The scale-from-0.97 is GPU-friendly. The countdown ticker, copy buttons, and explorer link are interactive immediately regardless of animation state.

### Demo (`/demo`)
- **Sequence.** The controls panel slides in from the left (`translateX -20px to 0`, **300ms ease-out-quart**), the log panel slides in from the right (`translateX 20px to 0`, 300ms), **simultaneously**. The hero header line above them fades in first (~250ms). The protection counter shows a static 0.0% in the idle state (no count animation until the simulation runs, see Section 6).
- **Mechanism.** Framer Motion (two simple directional reveals, fired together on mount). No GSAP on this page (all demo motion is within Framer Motion scope per the demo brief).
- **Performance.** Transform and opacity only. Warm-deep surface, no heavy asset; the log is empty on load so there is nothing expensive to paint.

### Pricing (`/pricing`)
- **Sequence.** The tier cards stagger in from the bottom: `translateY 24px to 0`, `opacity 0 to 1`, **200ms each, staggered 80ms apart.** The page heading and intro fade in first (~250ms).
- **Mechanism.** Framer Motion (whileInView or on-mount stagger via `staggerChildren` with the 80ms delay).
- **Performance.** Transform and opacity only. Light-first reading surface.

### About (`/about`)
- **Sequence.** The origin-story heading gets a larger, more deliberate entrance: `translateY 32px to 0`, `opacity 0 to 1` over **500ms ease-out-expo.** Then the rest of the content scrolls in normally via the standard scroll-reveal vocabulary (Section 3). The larger entrance signals this is the warm, human "why" page.
- **Mechanism.** Origin heading: GSAP (a deliberate, larger entrance that pairs with a subtle ScrollTrigger pin on the origin story, see Section 3). Phase 4.5 loads `gsap-core` / `gsap-scrolltrigger` / `gsap-react`. The remaining content reveals: Framer Motion whileInView.
- **Performance.** Transform and opacity only. About is a warm-deep emotional surface; team portraits load via `next/image` with sensible `sizes` and are below the entrance, so the heading paints fast.

### Start (`/start`)
- **Sequence.** The step indicator and the first step card fade in over **350ms ease-out-quart** (`opacity 0 to 1`, small `translateY` rise). Calm and unhurried, so the wizard never feels like a gauntlet.
- **Mechanism.** Framer Motion (single cue). Subsequent step transitions are the wizard micro-state in Section 5, not the load.
- **Performance.** Transform and opacity only. Light-first surface, no heavy asset.

---

## 3. Scroll-reveal Vocabulary

The shared recipe for sections rising in as they enter the viewport. Subtle, ease-out, once (never re-animate on scroll-up).

**Standard recipe (every section that rises in on scroll):**
- Transform: `translateY 20px to 0`
- Opacity: `0 to 1`
- Easing: **ease-out-quart**, `cubic-bezier(0.25, 1, 0.3, 1)` (`--motion-ease-out-quart`)
- Duration: **400ms**
- Threshold: **0.1** (10% visible)
- Once-only: **yes** (no re-trigger on scroll-up)
- Mechanism: **Framer Motion `whileInView`** with `viewport={{ once: true, amount: 0.1 }}` (preferred for simple reveals). Each section reveals **as a unit**, not as a cascade of one-by-one staggered children, unless that section's load orchestration explicitly stages a stagger (Pricing cards, Verify index items).

**The one exception: the About origin story uses GSAP ScrollTrigger.** A larger, more deliberate reveal with a subtle pin: the origin-story block pins briefly while the heading and first paragraph resolve, giving Halvard's "two catastrophes" origin the weight the About page wants. `scrub` is not used (this is a discrete reveal, not a scrubbed scene); the pin is short and releases cleanly. Phase 4.5 loads `gsap-scrolltrigger` (plus `gsap-core` / `gsap-react`), registers `ScrollTrigger` once at module scope, and gates it on `gsap.matchMedia()`.

**Per-page list of sections using the standard recipe:**

- **Home:** tier cards strip, "how it works" four-step strip, social proof / testimonials strip, footer. (Hero is load-orchestrated, Section 2, not scroll.)
- **How-it-works:** Phase 1 (Contract Architecture), Phase 2 (Anti-Bot Logic), Phase 3 (LP Lock), Phase 4 (Source Verification), each with its SVG diagram revealing as part of the section unit; the Technical Specification accordion block; the FAQ accordion block; the bottom CTA strip. (First heading + intro are load-orchestrated.)
- **Verify index (`/verify`):** any section below the list (intro / explainer, CTA) reveals on scroll; the list itself is load-orchestrated with the 40ms stagger (Section 2).
- **Verify detail (`/verify/[token]`):** the "What does this mean?" explanation section, the LP Lock card, Owner Status card, Admin Functions Audit card, Anti-Bot Log section, and the bottom "Start your safe launch" CTA each reveal on scroll with the standard recipe. (The verdict panel is load-orchestrated and owns the signature timeline, Section 2 / Section 1.)
- **Demo (`/demo`):** the controls and log panels are load-orchestrated (Section 2); any explanatory section or the page's lower CTA reveals on scroll. The summary panel reveal on simulation-complete is a micro-state (Section 5), not a scroll reveal.
- **Pricing:** the launch checklist surface, the "which tier is right for me?" helper, the FAQ / fine-print section, and the bottom CTA reveal on scroll. (Tier cards are load-orchestrated with the 80ms stagger, Section 2.)
- **About:** the origin story uses the GSAP ScrollTrigger exception above; the team-bio grid, the stance/values section, and the credibility-markers section use the standard Framer Motion recipe.
- **Start:** minimal scroll content (the wizard is mostly above the fold); any reassurance copy below reveals with the standard recipe.

**prefers-reduced-motion.** Every reveal renders at full opacity with no transform, immediately visible. Framer Motion items use the built-in reducer (`useReducedMotion()` makes `initial` and `whileInView` identical). The GSAP About origin story gates on `gsap.matchMedia({ "(prefers-reduced-motion: no-preference)": ... })`; under reduced motion the pin and reveal are skipped and the content sits resolved.

---

## 4. Named Hover/Press Utility Classes

This is the contract with Phase 3.7 (scaffold-finalize). Each class is fully specified (selector, properties, values, all states) so it can be implemented mechanically in `app/globals.css`. Colors and shadows reference DESIGN.md tokens by name. These read as `CSS transition` mechanism in the decision audit even though Framer Motion is in the stack, because they are element-local and implemented in CSS, not orchestrated.

### `.hover-lift`
For cards, tier cards, dashboard tiles, the verify data cards, any liftable surface.
```css
.hover-lift {
  transform: translateY(0);
  box-shadow: var(--shadow-resting-soft); /* 0 2px 8px oklch(0.15 0.02 58 / 0.10) */
  transition: transform 200ms var(--motion-ease-out-quart),
              box-shadow 200ms var(--motion-ease-out-quart);
}
.hover-lift:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-raised); /* 0 8px 24px oklch(0.15 0.02 58 / 0.14) */
}
.hover-lift:active {
  transform: translateY(-1px);
}
@media (pointer: coarse) {
  .hover-lift { transition: box-shadow 200ms var(--motion-ease-out-quart); }
  .hover-lift:hover { transform: none; } /* no transform on touch; shadow change only */
}
```

### `.hover-shift-color`
For nav links and text links in the nav bar.
```css
.hover-shift-color {
  color: var(--color-text-secondary); /* cream-text-muted on dark, ink-light-muted on light */
  transition: color 150ms var(--motion-ease-out);
}
.hover-shift-color:hover {
  color: var(--color-accent-teal); /* primary-green on the active theme */
}
```

### `.press-scale`
For icon buttons, copy-address buttons, the theme toggle, small interactive elements.
```css
.press-scale {
  transition: transform 150ms var(--motion-ease-out);
}
.press-scale:hover {
  transform: scale(1.05);
}
.press-scale:active {
  transform: scale(0.97);
}
@media (pointer: coarse) {
  .press-scale:hover { transform: none; } /* press feedback only on touch */
}
```

### `.underline-draw`
For inline text links in body copy and the "See a live example" ghost link.
```css
.underline-draw {
  background-image: linear-gradient(var(--color-accent-teal), var(--color-accent-teal));
  background-size: 0% 1px;
  background-repeat: no-repeat;
  background-position: left bottom;
  text-decoration: none;
  transition: background-size 250ms var(--motion-ease-out);
}
.underline-draw:hover {
  background-size: 100% 1px;
}
```

### `.vault-click`
For the final state of an interactive completion (a one-shot, applied once, not a persistent hover).
```css
@keyframes vault-click {
  0%   { transform: scale(1); }
  55%  { transform: scale(1.06); } /* ease-out to the peak */
  100% { transform: scale(1.0); }  /* ease-in back to rest */
}
.vault-click {
  animation: vault-click 200ms var(--motion-ease-out) 1;
}
```
Applied as a one-time class addition on a completion event (for example when a form submit resolves to success, or the demo simulation finishes seating). Removed after the animation ends so it can re-fire. Not a hover state.

### Reduced-motion block (covers the transition-based utilities)
```css
@media (prefers-reduced-motion: reduce) {
  .hover-lift,
  .hover-shift-color,
  .press-scale,
  .underline-draw {
    transition: none;
  }
  .vault-click {
    animation: none;
  }
}
```
(`.vault-click` is added to the reduced-motion block so the one-shot scale does not fire under reduced motion; the completion still resolves to its final state, just without the snap.)

### Surface-to-class map (which class applies where)
- **Cards / tier cards / verify data cards / dashboard tiles / pricing cards:** `.hover-lift`.
- **Nav links / footer nav links:** `.hover-shift-color`.
- **Icon buttons / copy-address buttons / theme toggle / segmented-control affordances:** `.press-scale`.
- **Inline text links in body copy / the "See a live example" and "How does the decaying tax work?" ghost links:** `.underline-draw`.
- **Primary and secondary pill buttons (`Button`):** the DESIGN.md button hover is a color warm (green-deep to green, 150ms ease-out) plus a gentle `translateY(-2px)` on hover and `translateY(0)` on press, with the warm green-teal focus ring. This is a Button-component-local transition (the same family as `.hover-lift` but tuned for the pill: -2px not -3px, no shadow swap), specified on the Button itself; it carries the focus ring token `--shadow-focus-ring` (`0 0 0 3px oklch(0.62 0.085 168 / 0.45)`), never a default browser outline.
- **Completion moments (form submit success, demo finish):** `.vault-click` added once on resolve.

---

## 5. Micro-state Recipes

The specific interactive state machines this site needs, from the briefs. Each: mechanism, trigger, performance note.

### Form submit (Start page)
- **States.** idle to submitting to success / error. On submit: the button shows a quiet inline spinner (or the house "three honey dots cycling" treatment, not a hard spinner) and the fields disable (greyed to muted, not hidden). On success: the current step / form card slides out and a confirmation card slides in (horizontal slide, same direction language as the wizard). On error: a calm, in-voice inline error message fades in below the relevant field (the house standard, "That address does not look complete yet. Token addresses are 42 characters and start with 0x. Paste the whole thing and we will check it."), with the field carrying a coral-deep border (never a full-red alarm field).
- **Mechanism.** Framer Motion `AnimatePresence` for the card slide-out / confirmation slide-in; the inline error fade is Framer Motion (or a CSS transition on opacity). The success card may carry a one-shot `.vault-click` on its confirmation mark.
- **Trigger.** Server-action resolve (success or error) from the adapter.
- **Performance.** Transform and opacity only. No layout animation; the confirmation card replaces the form card via presence, not a height transition.

### Wizard step transition (Start page)
- **Recipe.** The current step card slides left (`translateX 0 to -100%`, fading) as the next step card slides in from the right (`translateX 100% to 0`), **300ms ease-out-quart.** Going back reverses direction (current slides right, previous slides in from the left).
- **Mechanism.** Framer Motion `AnimatePresence` with a direction-aware variant (a `direction` state drives whether the incoming card starts at +100% or -100%).
- **Trigger.** Next / Back control, or a valid step completion.
- **Performance.** `transform: translateX` and opacity only. The wizard container has a fixed or content-driven height so the slide does not thrash layout; cards are absolutely positioned during the transition if needed to avoid reflow.

### Anti-bot demo log entries (Demo page)
- **Recipe.** Each new log entry slides in from the bottom: `translateY 16px to 0`, `opacity 0 to 1`, **200ms ease-out**, with a **200ms stagger between entries** (Framer Motion `staggerChildren: 0.2`). The protection counter increments as each "Blocked by Tax" / "Heavily Taxed" entry resolves.
- **Mechanism.** Framer Motion list animation (`staggerChildren` on the `<ul>` container, `initial`/`animate` on each `<li>`). No GSAP on this page.
- **Trigger.** "Launch!" click starts the feed; changing the slider or mode after a completed run resets the log to idle.
- **Performance.** Transform and opacity only. The log is a semantic `<ul>`/`<li>`; entries are added to state and animated on mount via presence.

### Countdown timer (Verify detail page)
- **Recipe.** Just a number that ticks. **No animation on the number itself.** It is data, not decoration: the days/hours/minutes/seconds update calmly every 1000ms via `setInterval` in a `"use client"` component, no digit flip, no flash, no slide.
- **Mechanism.** Plain React (`useEffect` + `setInterval`, cleanup on unmount). Not Framer Motion, not GSAP. Static formatted date string during SSR / before hydration, then the live ticker.
- **Trigger.** Mount (client-side).
- **Performance.** No animation cost. Under reduced motion it behaves identically (a calmly ticking number is not "motion" to suppress); the brief's reduced-motion note is satisfied by there being no digit-transition animation to begin with.

### FAQ accordion (How-it-works page; Pricing if it uses one)
- **Recipe.** Disclosure opens via `grid-template-rows: 0fr to 1fr`, **300ms ease-out.** Never `height: 0 to auto`. The chevron / indicator rotates with a 150ms ease-out transform.
- **Mechanism.** CSS transition on `grid-template-rows` (the disclosure body is a grid child with `overflow: hidden`); open/closed toggled by a class or `aria-expanded`-driven attribute. Optionally Framer Motion, but the `grid-template-rows` CSS recipe is the committed mechanism (cheaper, no JS measure).
- **Trigger.** Click / Enter / Space on the disclosure header (a real `<button>`).
- **Performance.** `grid-template-rows` is the sanctioned collapsible technique (no `height`/layout-property animation). Content inside the body fades with opacity in tandem.

---

## 6. Delight Moments

Two specific touches, at meaningful spots, not everywhere.

### 1. Verdict dot-ring (Verify detail, all checks pass)
- **What.** On `/verify/[token]`, when the verdict passes all checks, **after the shield assembly completes**, a brief ring of small dots radiates outward from the shield center: `opacity 1 to 0`, `scale 1 to 1.5`, **600ms.** Celebratory but not silly, the visual equivalent of a quiet, satisfied exhale, fully in keeping with the calm register. It fires once, does not loop.
- **Mechanism.** **CSS animation** (a `@keyframes` on a ring of small dot elements, or a single pseudo-element ring, trivial to implement inline). Sequenced to start on the GSAP timeline's completion (the timeline calls a callback that adds the animating class, or the dots are a final timeline cue, but expressed as CSS keyframes either way).
- **Trigger.** Shield assembly timeline completion, all-checks-pass state only (never on partial or not-found).
- **Performance.** `transform: scale` and `opacity` only, on a small bounded ring. No `filter`. One-shot.
- **Reduced motion.** Suppressed entirely (`@media (prefers-reduced-motion: reduce)` sets `animation: none`); the seated verdict is the reward on its own.

### 2. Protection counter count-up (Demo, simulation complete)
- **What.** On `/demo`, after the simulation completes, the protection counter (**91.3%**) counts up from 0 with a slight **ease-out-expo** curve, taking **~800ms**, then the "Your supply is protected" label fades in. Calm and earned, the protected-supply number climbing the way the brief describes a real protected launch.
- **Mechanism.** **GSAP ticker or a simple `requestAnimationFrame`** count loop (brief, no orchestration; GSAP's `gsap.to({ val: 0 }, { val: 91.3, ... onUpdate })` against a number, or a hand-rolled RAF). If GSAP is used here, Phase 4.5 loads `gsap-core`. A manual RAF is acceptable and avoids pulling GSAP onto a page the demo brief otherwise keeps GSAP-free; either satisfies the plan.
- **Trigger.** Last log entry settles / simulation reaches the complete state. Pairs with the brief's brief warm-green confirmation glow on the number (a one-shot `box-shadow` pulse that fades, not looping) and the summary panel's upward-fade reveal.
- **Performance.** Updates a text node only (no layout animation on the number's container); the confirmation glow is a bounded one-shot `box-shadow`. The count is gated so it does not run during the entry feed, only on completion.
- **Reduced motion.** The counter jumps directly to 91.3% (Framer Motion `useReducedMotion()` / the RAF guard short-circuits to the final value); the label appears immediately, no glow.

---

## 7. Decision Audit

For each motion item, the committed mechanism and a one-line why. Mechanism is one of: CSS transition, CSS animation, Framer Motion (via impeccable animate), GSAP core, GSAP timeline, GSAP ScrollTrigger.

- **Shield-seal assembly + vault-click (`/verify/[token]`):** **GSAP timeline** (`gsap-core` + `gsap-timeline` + `gsap-react`). Five-plus cues, multi-stage sequence with a rotation and a controlled overshoot snap; it is the signature element and the site's emotional climax, which is exactly GSAP's job.
- **Home shield assembly (lightweight variant):** **GSAP timeline.** It is the same signature element's home-page page-load moment (outer shape + central seat), so it shares the GSAP path and the `data-motion="shield-assembly"` markup rather than splitting mechanisms.
- **Page-load hero reveals (headline / subline / CTA stagger; demo panels; pricing cards; start step card):** **Framer Motion (via impeccable animate).** Simple 1-to-2-cue staggers and directional reveals; impeccable's `animate` handles this surface cleanly with no orchestration.
- **Verdict panel whole-panel entrance (`/verify/[token]`):** **GSAP timeline.** It sequences directly into the signature shield timeline, so it lives in the same `useGSAP` scope rather than handing off mid-beat from Framer Motion.
- **About origin-story entrance (larger 500ms ease-out-expo + subtle pin):** **GSAP ScrollTrigger** (`gsap-scrolltrigger` + `gsap-core` + `gsap-react`). A more deliberate, pinned reveal; the only pin on the site, which is ScrollTrigger's domain. No `scrub` (discrete reveal).
- **Standard scroll reveals (all other sections, every page):** **Framer Motion `whileInView`.** Standard single-cue `translateY 20px to 0` + opacity, once-only; impeccable covers this idiom and it needs no GSAP.
- **Hover/press utilities (`.hover-lift`, `.hover-shift-color`, `.press-scale`, `.underline-draw`):** **CSS transition.** Element-local single-property changes, no orchestration; implemented in `app/globals.css` by Phase 3.7.
- **`.vault-click` one-shot completion:** **CSS animation.** A trivial two-to-three-keyframe scale, applied once on resolve; no orchestration.
- **Form wizard step transitions (Start):** **Framer Motion** (`AnimatePresence`, direction-aware horizontal slide). Enter/exit presence is exactly what AnimatePresence is for.
- **Form submit states (idle / submitting / success / error):** **Framer Motion** (`AnimatePresence` for the card swap, opacity for the inline error). Micro-state transitions are impeccable's `animate` surface.
- **Demo log feed (staggered entry slide-in):** **Framer Motion** list animation (`staggerChildren` via the delay prop). A list-presence stagger, no GSAP needed; the demo brief keeps GSAP off this page.
- **Dot-ring delight (`/verify/[token]`):** **CSS animation.** A `@keyframes` scale + opacity ring, trivial to implement inline, sequenced off the timeline completion.
- **Protection-counter count-up (`/demo`):** **GSAP core ticker or `requestAnimationFrame`.** A brief numeric count with an ease-out-expo curve, no orchestration; a manual RAF keeps the demo page GSAP-light, GSAP core is the alternative if preferred.
- **Countdown timer (`/verify/[token]`):** **No animation.** It is live data; a plain `setInterval` ticks the number with no digit-transition motion by design.
- **FAQ / disclosure accordion (How-it-works, Pricing):** **CSS transition** on `grid-template-rows` (`0fr to 1fr`). The sanctioned collapsible technique, never a `height` animation.

---

## Notes for Phase 3.7, Phase 4, and Phase 4.5

- **Phase 3.7 (scaffold-finalize)** implements Section 4 verbatim in `app/globals.css`, and sets the motion duration / easing tokens (`--motion-ease-out`, `--motion-ease-out-quart`, `--motion-ease-out-expo`, `--motion-duration-fast` / `-base` / `-slow` / `-deliberate`) plus the shadow tokens the utilities reference (`--shadow-resting-soft`, `--shadow-raised`, `--shadow-seated`, `--shadow-focus-ring`). The token names above are the contract; if Phase 3.7 chose different token identifiers when filling DESIGN.md values, map these to those, do not invent new visual values.
- **Phase 4 (build / craft runners)** lays down the `data-motion="shield-assembly"` wrapper and the named-id inline SVG on Home and `/verify/[token]` exactly as Section 1 specifies, applies the utility class names from Section 4 to the surfaces in the surface-to-class map, structures the verdict panel and the demo log/controls as the load orchestration expects, and builds the FAQ disclosure as a `grid-template-rows` collapsible. Craft runners do a light motion pass only; the holistic layer is Phase 4.5.
- **Phase 4.5 (motion-implement)** walks this plan item by item: drives impeccable `animate` / `delight` for the Framer Motion and CSS items, and **loads `gsap-core` / `gsap-timeline` / `gsap-scrolltrigger` / `gsap-react` (only what each item-group needs, once per group) before writing any GSAP** for the shield assembly, the verdict panel entrance, and the About origin story. GSAP code lives in `"use client"` components, uses `useGSAP(() => {...}, { scope: ref })` for cleanup, registers `ScrollTrigger` once at module scope, binds durations/easings to the tokens, and gates non-essential motion on `gsap.matchMedia({ "(prefers-reduced-motion: no-preference)": ... })`. After implementation: `tsc --noEmit` clean, browser-checked at narrow / mid / wide in light and dark, the hero fast, reduced-motion honored across every mechanism.
