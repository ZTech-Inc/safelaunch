---
name: SafeLaunch
description: A warm, human, anti-crypto-casino service site that lets a scared founder verify a token is safe and watch snipers get caught.
colors:
  ground-dark: "oklch(0.21 0.022 60)"
  ground-dark-raised: "oklch(0.26 0.024 62)"
  ground-dark-sunken: "oklch(0.17 0.020 58)"
  primary-green: "oklch(0.62 0.085 168)"
  primary-green-deep: "oklch(0.48 0.075 168)"
  primary-green-soft: "oklch(0.70 0.06 168)"
  honey: "oklch(0.78 0.115 75)"
  honey-deep: "oklch(0.62 0.12 70)"
  honey-text: "oklch(0.55 0.115 68)"
  coral: "oklch(0.60 0.16 32)"
  coral-deep: "oklch(0.50 0.155 32)"
  coral-soft: "oklch(0.72 0.12 33)"
  cream-text: "oklch(0.94 0.012 75)"
  cream-text-muted: "oklch(0.74 0.015 72)"
  page-light: "oklch(0.96 0.012 80)"
  panel-light: "oklch(0.985 0.008 85)"
  panel-light-sunken: "oklch(0.93 0.013 80)"
  ink-light: "oklch(0.26 0.018 60)"
  ink-light-muted: "oklch(0.46 0.016 64)"
  border-light: "oklch(0.89 0.012 78)"
  border-dark: "oklch(0.34 0.022 62)"
typography:
  display:
    fontFamily: "Petrona, Georgia, 'Times New Roman', serif"
    fontSize: "clamp(2.6rem, 6vw, 5rem)"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Petrona, Georgia, serif"
    fontSize: "clamp(1.9rem, 3.4vw, 3rem)"
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: "-0.005em"
  title:
    fontFamily: "Petrona, Georgia, serif"
    fontSize: "clamp(1.3rem, 1.8vw, 1.6rem)"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "normal"
  body:
    fontFamily: "'Hanken Grotesk', system-ui, sans-serif"
    fontSize: "clamp(1.0625rem, 1.1vw, 1.1875rem)"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "normal"
  body-lead:
    fontFamily: "'Hanken Grotesk', system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 1.6vw, 1.5rem)"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "normal"
  label:
    fontFamily: "'Hanken Grotesk', system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "0.04em"
  mono:
    fontFamily: "'Spline Sans Mono', ui-monospace, 'SF Mono', monospace"
    fontSize: "0.9375rem"
    fontWeight: 500
    lineHeight: 1.45
    letterSpacing: "normal"
rounded:
  floor: "10px"
  sm: "12px"
  base: "16px"
  card: "20px"
  hero: "28px"
  pill: "9999px"
spacing:
  3xs: "clamp(0.25rem, 0.3vw, 0.375rem)"
  2xs: "clamp(0.5rem, 0.6vw, 0.75rem)"
  xs: "clamp(0.75rem, 1vw, 1rem)"
  sm: "clamp(1rem, 1.4vw, 1.5rem)"
  md: "clamp(1.5rem, 2.4vw, 2.5rem)"
  lg: "clamp(2.5rem, 4vw, 4rem)"
  xl: "clamp(4rem, 7vw, 7rem)"
  2xl: "clamp(6rem, 10vw, 10rem)"
components:
  button-primary:
    backgroundColor: "{colors.primary-green-deep}"
    textColor: "{colors.cream-text}"
    rounded: "{rounded.pill}"
    padding: "16px 32px"
  button-primary-hover:
    backgroundColor: "{colors.primary-green}"
    textColor: "{colors.ground-dark}"
  button-secondary:
    backgroundColor: "{colors.honey}"
    textColor: "{colors.ground-dark}"
    rounded: "{rounded.pill}"
    padding: "16px 32px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.cream-text}"
    rounded: "{rounded.pill}"
    padding: "14px 28px"
  card:
    backgroundColor: "{colors.panel-light}"
    textColor: "{colors.ink-light}"
    rounded: "{rounded.card}"
    padding: "clamp(1.5rem, 2.4vw, 2.5rem)"
  card-dark:
    backgroundColor: "{colors.ground-dark-raised}"
    textColor: "{colors.cream-text}"
    rounded: "{rounded.card}"
    padding: "clamp(1.5rem, 2.4vw, 2.5rem)"
  badge-clear:
    backgroundColor: "{colors.primary-green-soft}"
    textColor: "{colors.ground-dark}"
    rounded: "{rounded.pill}"
    padding: "6px 14px"
  badge-partial:
    backgroundColor: "{colors.honey}"
    textColor: "{colors.ground-dark}"
    rounded: "{rounded.pill}"
    padding: "6px 14px"
  badge-danger:
    backgroundColor: "{colors.coral}"
    textColor: "{colors.page-light}"
    rounded: "{rounded.pill}"
    padding: "6px 14px"
  address-pill:
    backgroundColor: "{colors.panel-light-sunken}"
    textColor: "{colors.ink-light}"
    typography: "{typography.mono}"
    rounded: "{rounded.floor}"
    padding: "6px 10px"
  input:
    backgroundColor: "{colors.panel-light}"
    textColor: "{colors.ink-light}"
    rounded: "{rounded.sm}"
    padding: "14px 16px"
---

# Design System: SafeLaunch

## 1. Overview

**Creative North Star: "The locksmith's quiet back room, where the proof is already on the table."**

SafeLaunch is the warm, lamp-lit opposite of a crypto casino. The whole system exists to lower one specific person's heart rate: a non-technical, first-time founder, alone on her couch at night, terrified of launching a token and terrified of not launching it. So the surfaces feel like a trusted craftsperson's workshop and a private bank's quiet consultation room: deep warm grounds with a clay-and-brown undertone for the emotional rooms (Home, About, Demo), warm clay-cream light for the rooms where you read and inspect proof (Verify, Pricing, How It Works, Start). Heading type is a sturdy humanist serif that feels stamped by a person, not extruded by a machine. The corners are generously, confidently rounded everywhere, because rounded reads as safe and kind, and that rounding is doing real emotional work. The protective green-teal says "all clear" the way a good locksmith says it: calmly, without selling you anything.

The mood is calm, generous, and human, never dense and never hyped. Color is committed, not timid: a warm deep ground, a grown-up protective green-teal that earns its place by being correct rather than loud, a honey-amber for the human and highlight moments, and a single warm coral reserved strictly for real danger (a caught sniper, a hazard named). The argument surfaces breathe with editorial whitespace; the proof surfaces tighten into clean, well-aligned rounded panels that stay warm and never go clinical. One signature moment carries the brand: the verification reveal, where a clean token's checks seat into place like a well-machined vault door easing closed, and the founder finally exhales.

This system explicitly rejects every crypto-launchpad reflex: neon-on-black, glowing terminals, rocket emojis, animated coins, and urgency timers. It rejects the Linear / Vercel dark-startup look (slate, glow, glassy floating cards on charcoal). It rejects fintech-blue trust theater, padlock clip-art, and template three-up feature-card pages. It is deliberately not its four sibling studios: no ink-on-graph-paper datasheet, no certificate-of-authenticity ledger, no network-ops field manual, no riso record sleeve, no sharp corners, no mono-as-the-brand-voice. Trust here comes from real, inspectable proof delivered warmly, never from looking like a bank.

**Key Characteristics:**
- Warm-deep for feeling, warm-light for reading; the theme follows the mood of each surface, both fully designed.
- Generously rounded everywhere (pill buttons, 20px cards, nothing below a 10px floor); the rounding is the brand's primary physical signal.
- A three-voice type system in strict lanes: humanist serif speaks, humanist sans reads, warm mono tells the literal on-chain truth.
- Committed warm palette: deep clay ground, grown-up protective green-teal, honey-amber, and a rare coral that earns its loudness.
- Calm and still by default, with one signature: the vault-click verification reveal that makes a scared person exhale.

## 2. Colors

A committed warm palette where every neutral carries a brown-to-honey hue (60 to 85) at low chroma, the protective green stays grown-up rather than neon, and one rare coral does all the danger work.

### Primary
- **Protective Green-Teal** (oklch(0.62 0.085 168), #4d977c): The "all clear" voice. Used for resolved safety checks, the verified verdict, primary affordance accents, the protected-supply line on the demo, and the seated-vault confirmation glow. Deliberately lower in chroma than DeFi-mint so it reads as calm safety, not a casino go-button.
- **Protective Green Deep** (oklch(0.48 0.075 168), #2b6b55): The text-and-fill-safe variant. Used for primary button fills (with cream label), green text on light surfaces, borders on the verify panels, and any small green element that must clear contrast. Pairs cream-on-deep-green at AA for button labels.
- **Protective Green Soft** (oklch(0.70 0.06 168), #7aab97): A gentle tint for the "clear" verification badge fill on dark and for check icons on the deep ground, where the deeper greens would sink.

### Secondary
- **Honey** (oklch(0.78 0.115 75), #e2ac5e): The warmth and the human moments. Secondary CTA fills (with dark label), hover warmth, large highlight numbers, and the "in progress / partial" verification state (a partial token is not a danger, it is not finished yet). On dark it clears AAA; as a fill it carries a dark label.
- **Honey Deep** (oklch(0.62 0.12 70), #b47825) and **Honey Text** (oklch(0.55 0.115 68), #9d6311): Deeper honey for large amber emphasis and for honey-colored text on light surfaces where the bright honey would fail contrast. Honey Text is for small amber labels on the cream page.

### Tertiary
- **Coral** (oklch(0.60 0.16 32), #ce533e): The only high-chroma color on the site, reserved strictly for real danger: a caught sniper in the demo, a hazard being named, the "protection off" comparison where snipers eat supply. It earns its loudness by being rare. Never decorative, never a hover, never a stylistic accent.
- **Coral Deep** (oklch(0.50 0.155 32), #a93622) and **Coral Soft** (oklch(0.72 0.12 33), #e58773): Coral Deep for danger text on light surfaces; Coral Soft for danger text and icons on the deep ground. These keep the alarm legible without going neon.

### Neutral
- **Ground Dark** (oklch(0.21 0.022 60), #20160e): The safe-room dark. The page background for the emotional surfaces (Home, About, Demo). A warm near-charcoal with a clay-brown undertone, never slate, never pure black. There is visible warmth in it.
- **Ground Dark Raised** (oklch(0.26 0.024 62), #2d2118) and **Ground Dark Sunken** (oklch(0.17 0.020 58)): The raised value lifts cards and panels off the dark ground; the sunken value recedes wells and code blocks. Same warm family, stepped lightness.
- **Cream Text** (oklch(0.94 0.012 75), #f0eae3): Warm off-white body and heading text on dark, a clay-cream cast, never blue-white, never pure #fff. Clears AAA on the ground. **Cream Text Muted** (oklch(0.74 0.015 72), #b1a9a1) for secondary text on dark, still AAA on the ground.
- **Page Light** (oklch(0.96 0.012 80), #f6f1e9): Warm clay-cream paper, the background for the reading-and-proof surfaces (Verify, Pricing, How It Works, Start), never white. **Panel Light** (oklch(0.985 0.008 85), #fdfaf4) for raised cards and the verify token panel; **Panel Light Sunken** (oklch(0.93 0.013 80)) for address pills and inset wells.
- **Ink Light** (oklch(0.26 0.018 60), #2b221b): Warm near-black body and heading text on light, never pure #000; clears AAA on the cream page. **Ink Light Muted** (oklch(0.46 0.016 64)) for secondary text on light.
- **Border Light** (oklch(0.89 0.012 78), #dfdad2) and **Border Dark** (oklch(0.34 0.022 62)): Soft warm hairlines, used sparingly; structure comes from rounding and tonal layering more than from lines.

### Named Rules
**The Unbroken Warmth Rule.** Every neutral on this site carries a warm hue between 60 and 85 at low chroma, in both themes. If any grey reads slate or blue, it is wrong and it is a send-back. The warmth is the thesis; a single cold grey abandons it.

**The Earned Coral Rule.** Coral appears only where a real danger lives (a caught sniper, a hazard named, the protection-off comparison). It is never a hover, never a stylistic accent, never decoration. Its rarity is exactly what gives the danger states their weight.

**The No-Pure-Extremes Rule.** Pure black (#000) and pure white (#fff) are both forbidden. We use warm near-black (ink-light) and warm clay-cream (page-light, panel-light). Pure black or white reads as default and unconsidered, the opposite of "a trustworthy brand chose this on purpose."

## 3. Typography

**Display Font:** Petrona (with Georgia, serif)
**Body Font:** Hanken Grotesk (with system-ui, sans-serif)
**Mono Font:** Spline Sans Mono (with ui-monospace, monospace), scoped strictly to on-chain data

**Character:** Three voices, each strictly in its lane. Petrona is a warm humanist serif with moderate contrast, sturdy bracketed serifs, generous x-height, and old-style figures; at large sizes it feels like a craftsperson's stamped mark or a fine book jacket, trustworthy and human, never a cold luxury-fashion Didone and never a rigid slab. Hanken Grotesk is a sturdy humanist sans with open apertures, high x-height, and a little warmth in the terminals; it is what a scared founder reads to calm down, so it favors legibility and warmth over personality-for-its-own-sake. Spline Sans Mono is a rounded, humanist monospace that signals "this is the real, literal, inspectable truth" without the cold-terminal scream of a developer console; it sits comfortably inside rounded address pills.

### Hierarchy
- **Display** (Petrona, 600, clamp(2.6rem, 6vw, 5rem), line-height 1.04): The brand voice speaking. Hero headlines, the verify-page verdict ("This token is safe to trust"), the one big statement per emotional section. A person is talking to you here.
- **Headline** (Petrona, 600, clamp(1.9rem, 3.4vw, 3rem), line-height 1.12): Section headings and major panel titles. Serif throughout, never handed to the sans.
- **Title** (Petrona, 600, clamp(1.3rem, 1.8vw, 1.6rem), line-height 1.2): Card titles, tier names, the team-member names on About, dashboard panel headers.
- **Body Lead** (Hanken Grotesk, 400, clamp(1.25rem, 1.6vw, 1.5rem), line-height 1.5): The reassuring sub-headline under a hero, the plain-language promise. Larger, calmer, set short.
- **Body** (Hanken Grotesk, 400, clamp(1.0625rem, 1.1vw, 1.1875rem), line-height 1.65): All reading copy, explanations, plain-language glossary asides, checklist steps. Measure capped at 62 to 70ch; a frightened person reads a calm, well-set line more easily.
- **Label** (Hanken Grotesk, 600, 0.8125rem, letter-spacing 0.04em): Small UI labels, badge text, eyebrow kickers, form field labels. Sentence case or short caps; never all-caps body.
- **Mono / Data** (Spline Sans Mono, 500, 0.9375rem, line-height 1.45): Contract addresses, owner addresses, transaction hashes, unlock timestamps, max-tx and cooldown parameters, block numbers, sniper wallet addresses. Nothing else, ever.

### Named Rules
**The Three Lanes Rule.** Serif speaks, sans reads, mono tells the literal truth. The serif never does long body copy; the sans never does a hero headline; the mono never does anything except on-chain data. Crossing a lane breaks the system.

**The Mono-Is-An-Instrument Rule.** Monospace is forbidden as the brand voice, as body copy, as labels, or as decoration. It appears only on literal, inspectable on-chain values, where its presence means "this is the real thing you can verify." Mono used for vibe is costume, and costume is a send-back.

**The Sturdy-Not-Thin Rule.** Display and headline weight floor is 600; body floor is 400. Hairline and thin weights are forbidden as a dominant texture. Thin reads as fragile, and fragile is the enemy of "protected and reassured."

## 4. Elevation

Depth is warm and gentle, built mostly from tonal layering plus soft, low, warm-tinted shadows; never the cold, hard, large-blur drop shadows of a 2014 app and never the glowing or glassy edges of the crypto-SaaS look. On dark surfaces, panels lift by stepping the warm ground lighter (ground-dark to ground-dark-raised) and carry only a faint, deep, warm shadow so they sit on the surface rather than float above it. On light surfaces, cards lift by going slightly brighter than the page (page-light to panel-light) with a soft warm shadow. The signature exception is the verification panel and the shield-seal, which seat with a slightly deeper, more deliberate shadow at the moment of resolution, the visual equivalent of a vault door settling closed. If a shadow ever reads as a glow, a frost, or a hard grey edge, it is wrong.

### Shadow Vocabulary
- **Resting Soft** (`box-shadow: 0 2px 8px oklch(0.15 0.02 58 / 0.10)`): The default for cards and panels at rest, a barely-there warm contact shadow. Keeps surfaces grounded, not floating.
- **Raised** (`box-shadow: 0 8px 24px oklch(0.15 0.02 58 / 0.14)`): For the verify token panel, pricing cards, and dashboard tiles; a soft, generous, warm lift that still feels weighted.
- **Seated** (`box-shadow: 0 14px 36px oklch(0.13 0.02 56 / 0.20)`): The signature depth, applied to the shield-seal and the verdict block at the moment the vault-click resolves; deeper and more deliberate, the feeling of something heavy settling securely into place.
- **Focus Ring** (`box-shadow: 0 0 0 3px oklch(0.62 0.085 168 / 0.45)`): A warm green-teal focus ring on interactive controls, never a default browser blue, never a coral.

### Named Rules
**The Grounded-Not-Floating Rule.** Surfaces sit on their background with a soft warm contact shadow; they do not hover, drift, or float on a glow. Backdrop-blur glass, frosted cards, and glowing edges are forbidden (that is the Linear / Vercel cliché and it reads as crypto-SaaS).

**The Warm-Shadow Rule.** Every shadow is tinted warm (hue 56 to 58) and low-opacity, never a neutral or cool grey. A cool or pure-black shadow on this site is a defect; the warmth must be unbroken even in the shadows.

## 5. Components

Every primitive is generously rounded, warm, and sturdy. Components lead with character, then shape, color, and behavior. Motion is calm and earned; the only signature is the vault-click reveal.

### Buttons
- **Shape:** Pill (border-radius 9999px) for primary and secondary CTAs. This is welcome and on-brand; the pill is the most direct physical signal of the safe-and-kind thesis.
- **Primary:** Deep protective green fill (green-deep, #2b6b55) with a cream-text label, padding 16px 32px, label in Hanken Grotesk 600. Routes the scared founder forward (to tiers, to Start). On hover it warms to the brighter green (#4d977c) with a dark label and a gentle 150ms color ease; no lift jump, no bounce.
- **Secondary:** Honey fill (#e2ac5e) with a dark (ground) label, same pill and padding; carries the warmer, more human secondary actions.
- **Ghost / Tertiary:** Transparent with a cream (on dark) or ink (on light) label and a soft warm hairline, padding 14px 28px; for quieter routes like "see a live verify page." On hover the hairline warms toward green.
- **Focus:** The warm green-teal focus ring (Focus Ring token) on every button; visible, never the default blue.

### Badges (verification state)
- **Style:** Pill, padding 6px 14px, Label type. State is never carried by color alone: each badge pairs a fill with an icon and a text label and a distinct shape cue.
- **Clear:** Soft-green fill (#7aab97) with a dark label and a check mark, the "all clear" state.
- **Partial / In progress:** Honey fill (#e2ac5e) with a dark label and a half-seated mark, for a token not yet renounced or a lock pending; reassuring, never alarming.
- **Danger:** Coral fill (#ce533e) with a light label and a clear hazard mark, used only where a real danger is present.

### Cards / Containers
- **Corner Style:** 20px (the card radius), substantial and holdable; large hero containers and the shield enclosure go to 28px.
- **Background:** Panel-light (#fdfaf4) on light surfaces, ground-dark-raised (#2d2118) on dark surfaces; never a light texture on a dark ground.
- **Shadow Strategy:** Resting Soft at rest, Raised for the proof panels and pricing cards (see Elevation). No glow, no glass.
- **Border:** Optional soft warm hairline (border-light or border-dark); structure leans on rounding and tonal lift more than on lines.
- **Internal Padding:** clamp(1.5rem, 2.4vw, 2.5rem); cards breathe, never cramped.

### Inputs / Fields
- **Style:** Panel-light background, warm soft hairline, 12px radius (sm); generous 14px 16px padding and a 44px minimum touch height. Field labels in Label type sit above, never as disappearing placeholder-only labels.
- **Focus:** The warm green-teal focus ring plus a slight border shift toward green; calm, never a hard blue outline.
- **Error:** Coral-deep border and a calm, kind, in-voice helper message below (the house standard: "That address does not look complete yet. Token addresses are 42 characters and start with 0x. Paste the whole thing and we will check it."). Never an alarming all-red field, never a bare "Invalid input."
- **Address pill (mono data):** Panel-light-sunken background, Spline Sans Mono, 10px radius (the floor), padding 6px 10px; even the literal on-chain data is rounded and held, with a copy affordance.

### Navigation
- **Style:** Quiet warm bar, generous height, the small static shield-seal mark at the left, links in Hanken Grotesk; the theme toggle is a warm, quiet control, never a neon switch.
- **States:** Default cream (on dark) or ink (on light); hover warms slightly; the active route carries a soft green underline or a warm green dot, never a heavy box.
- **Mobile:** Collapses to a calm sheet with large 44px-plus touch targets; the Verify surface is designed mobile-first at 375px, not shrunk from desktop.

### Footer
- **Style:** Warm, calm, generous; the static shield-seal mark, plain-language navigation, the real explorers and locker names (Etherscan, BscScan, Solscan, UNCX, Team Finance) where natural, and the lightweight contact for premium and retainer scoping. No logo wall, no marketing bombast.

### Modal / Dialog
- **Style:** Centered, 20px radius, panel-light (or ground-dark-raised on dark), Raised-to-Seated shadow, padding generous; a calm warm scrim behind (warm-dark at low opacity, never a cold black-out). Used for the Start intake if it opens as a modal off Pricing, and for focus-demanding confirmations. Focus is trapped, Escape closes, the close control is a 44px target.

### Signature Component: The Shield-Seal and the Verification Reveal
- An original SVG shield-seal with an integrated lock, warm and handcrafted, with gentle depth and warm shadow, drawn by us and never a stock glyph or padlock clip-art. It anchors the Home hero (full scale), recurs as the verification badge motif on Verify (medium), and sits as a quiet static mark in the header and footer (small).
- On Home it performs one calm orchestrated page-load: the protective layers settle into place and the central lock seats gently closed, finishing still and secured with a brief warm-green confirmation that fades. Once seated it does not loop, pulse, or fidget; a safe is reassuring because it is settled.
- On Verify it performs the vault-click resolution: the checks settle in sequence (verified, no mint, no honeypot, renounced, LP locked), each landing with a small, confident, mechanical-but-soft settle, then the overall verdict seats itself like a well-machined vault door easing the last few millimeters into place (a gentle 0.98 to 1.0 scale with a soft ease, a brief warm-green glow, no bounce, no overshoot). On a partial token it seats only partway and rests in a calm honey state, never coral. It honors prefers-reduced-motion by rendering directly to the seated state.

## 6. Do's and Don'ts

### Do:
- **Do** keep every neutral warm (hue 60 to 85, low chroma) in both themes; the warmth must be unbroken from the cream text to the deepest shadow.
- **Do** round everything generously: pill CTAs (9999px), 20px cards, 28px hero containers, 10px floor on even the mono address pills; never go below 10px anywhere.
- **Do** keep the three type lanes strict: Petrona serif speaks, Hanken Grotesk sans reads, Spline Sans Mono appears only on literal on-chain data.
- **Do** make the proof genuinely inspectable: real checksummed addresses, working explorer deep links (Etherscan, BscScan, Solscan), real locker details (UNCX, Team Finance), and a real ticking unlock countdown; the verify-resolution moment is the emotional climax, protect it above all.
- **Do** carry every safety state (clear, partial, danger) with an icon plus a text label plus a shape, not color alone, so a colorblind skeptic can read the verdict; design the Verify page mobile-first and complete at 375px.
- **Do** keep motion calm and earned: soft 250 to 450ms reveals, the quiet vault-click as the one signature, the unlock countdown ticking calmly, and full prefers-reduced-motion support.

### Don't:
- **Don't** use any crypto-casino energy: no neon-green-on-black, no glowing terminal aesthetic, no rocket or moon emojis, no animated coins, and no "presale ends in 00:14:22" urgency timer. Instant send-back.
- **Don't** reach for the Linear / Vercel dark-startup look: no slate-and-glow, no purple-blue gradient hero, no glassy or frosted floating cards on charcoal, no backdrop-blur glass, no glowing edges.
- **Don't** drift into the four sibling studios: no ink-on-graph-paper datasheet, no certificate-of-authenticity ledger, no network-ops field manual, no riso record sleeve, no sharp-cornered spec-sheet rigor, and no mono-as-the-brand-voice. If it could be mistaken for cinnabar, sourcewright, failband, or substrata, it is wrong.
- **Don't** use padlock clip-art, a stock shield glyph, or fintech-blue trust theater (no navy-and-light-blue "serious bank" palette, no suited-handshake imagery); trust comes from real proof and warmth, not from a costume. The shield is ours, drawn original.
- **Don't** ship template or AI-slop tells: no identical three-up feature cards with line icons marching down the page, no "trusted by" logo wall, no body paragraph stuffed into a card, no colored div or broken image where a real motif or photo belongs, and no copy like "Empowering your launch journey" or "the future of safe tokens."
- **Don't** ever use pure black (#000), pure white (#fff), a cold or blue-grey neutral, hairline or thin type as a dominant texture, geometric-bubbly "cute" roundness, gradient hero text, gradient-mesh backgrounds, big-gradient stat numbers, centered-everything symmetry, emoji in the UI, or an em dash anywhere.
