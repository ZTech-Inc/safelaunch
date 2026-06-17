# Shape Brief: Home Page (`/`)
**Project:** SafeLaunch by Sentinel Forge
**Route:** `/`
**Date:** 2026-06-14

---

## Feature Summary

The home page is the pitch surface for Priya: the scared, non-technical, first-time founder sitting on her couch at night, phone in hand, watching a community project take shape in her head while fear about hidden mints, honeypot sell-blocks, rug accusations, and sniper bots keeps her from launching. Every decision on this page exists to answer one question before she has to ask it: "Can I trust this, and will my community be able to trust it too?"

Five goals govern the page, in order of priority:

1. **Signal safety and competence within the first viewport.** The warm-deep ground, the generously rounded shield-seal motif assembling once on page load, the Petrona headline in warm cream text, and the calm layout must together communicate "a real studio built this, they take this seriously, and they are on your side" before a single word is read.

2. **Name the fear out loud.** The hero copy does not hedge or euphemize. It names the two catastrophes Halvard built the studio to prevent: a founder unknowingly ships a contract with a hidden mint and gets branded a scammer, or an honest founder forgets sniper protection and bots steal the launch. Naming the fear is the first act of reassurance.

3. **Show the shield-seal motif as the visual anchor of the hero section.** The original SVG shield-seal with an integrated lock is the primary visual element in the right column of the hero, warm and handcrafted, performing its single calm assembly animation on page load and then settling still. It is the brand's thesis made visible: protection is not a claim, it is a structure.

4. **Present the three service tiers clearly enough for Priya to self-select.** BASIC, STANDARD, and PREMIUM are displayed in full (name, price range, three-bullet feature summary, tier CTA) so a non-technical founder can see which one fits her without a phone call.

5. **Route to the live verification page as the primary social-proof moment.** A "See a live example" link to `/verify/0xA3f4B1c9e27dD8F0a1bC3E5d6F7A8B9C0D2E3F4` (the example ARTBLOCK token) is the real trust anchor on this page. It is not a screenshot. It routes to the actual inspectable verification page, with a real ticking unlock countdown and working explorer links. Marcus clicks this link at midnight and either trusts the token or kills the launch. The link must be present, prominent, and clearly labeled as a live, inspectable page.

---

## Primary User Action

Start a launch by clicking the primary CTA "Start my launch" (a pill-shaped button in protective green-deep, rendering in Hanken Grotesk 600), which navigates to `/start`. Everything else on the page serves this action or earns the trust that makes this action possible.

The secondary action, serving Marcus and Devon, is the "See a live example" ghost link routing to `/verify/0xA3f4B1c9e27dD8F0a1bC3E5d6F7A8B9C0D2E3F4`. This link must be present in the hero and in the social proof strip.

---

## Design Direction

**Surface register:** Warm-deep. The home page lives in the dark-default register: `ground-dark` (`oklch(0.21 0.022 60)`) as the page background, cards and raised panels on `ground-dark-raised` (`oklch(0.26 0.024 62)`), body and headline text in `cream-text` (`oklch(0.94 0.012 75)`). Every neutral carries a warm brown-clay hue in the 60 to 85 range; no surface reads slate, blue-grey, or pure black.

**Color temperature:** Warm, committed, and non-negotiable. The protective green-teal (`oklch(0.62 0.085 168)`) appears as the primary CTA button fill (using `primary-green-deep` `oklch(0.48 0.075 168)` with cream label), the check icons in the tier cards, and the shield-seal's confirmation glow on assembly. Honey-amber (`oklch(0.78 0.115 75)`) appears as the secondary CTA fill on the "Start my launch" button in the tier cards, and as the warm accent in the "how it works" step numerals. Coral (`oklch(0.60 0.16 32)`) does not appear on the home page except as a named-fear moment in the copy (hidden mints, snipers); it is never used decoratively here.

**Hero section composition (desktop, 1440px wide):** Editorial asymmetric split. The 12-column grid runs to a 1200px max content width. The left column spans 7 of 12 columns and holds the eyebrow label, the display headline in Petrona, the subline in Hanken Grotesk body-lead, the "Start my launch" primary pill CTA, and a quieter "See a live example" ghost-text link underneath it. The right column spans 5 of 12 columns and holds the shield-seal SVG motif, scaled to fill its column comfortably (roughly 400 to 480px in the largest dimension), anchored to the vertical center of the copy column. The shield-seal sits in a dark-raised rounded container (`border-radius: 28px`) with a `Seated` shadow (`0 14px 36px oklch(0.13 0.02 56 / 0.20)`), giving it physical weight and ground. The overall hero section has generous vertical padding (`spacing.xl` top, `spacing.lg` bottom) so it breathes and does not feel like a landing-page template.

**Type treatment:** Petrona (display, weight 600, `clamp(2.6rem, 6vw, 5rem)`, line-height 1.04, letter-spacing -0.01em) carries the hero headline. No other typeface touches the display slot. The eyebrow label above the headline is Hanken Grotesk 600 at `label` size (0.8125rem, letter-spacing 0.04em), in `primary-green-soft` (`oklch(0.70 0.06 168)`), sentence case. The subline is Hanken Grotesk 400 at `body-lead` size (`clamp(1.25rem, 1.6vw, 1.5rem)`, line-height 1.5), in `cream-text-muted` (`oklch(0.74 0.015 72)`). Body copy in the tier cards and "how it works" strip uses Hanken Grotesk 400 at `body` size. Spline Sans Mono appears only in the social proof strip where the live verification link address (`safelaunch.io/verify/0xA3f4B1c9e27dD8F0a1bC3E5d6F7A8B9C0D2E3F4`) is shown as a real on-chain-style address pill.

**Motion feel for this page specifically:** One single orchestrated page-load animation, then calm. On page load, the Petrona headline and the subline fade up gently (250ms, soft ease-out, 12px upward rise) as the shield-seal motif in the right column assembles: the outer protective ring settles first, then the inner shield layers settle into place, and finally the lock at the center seats closed with the signature vault-click micro-settle (a 0.98 to 1.0 scale, 180ms ease-out, a brief warm-green confirmation glow fading over 400ms). The whole assembly plays in roughly 1.2 to 1.5 seconds from first paint and ends completely still. Once seated, the shield does not loop, pulse, breathe, or fidget. Subsequent sections rise in on scroll with gentle `translate-y: 16px to 0` reveals at 300ms ease-out. No parallax, no floating, no urgency timers.

---

## Scope

**What is on this page:**

- **Hero section:** eyebrow label; display headline in Petrona; two-sentence subline naming the fear; "Start my launch" primary pill CTA routing to `/start`; "See a live example" ghost link routing to `/verify/0xA3f4B1c9e27dD8F0a1bC3E5d6F7A8B9C0D2E3F4`; shield-seal SVG motif (performing its assembly animation); an address pill showing the sample verify URL in Spline Sans Mono.

- **Three service tier cards:** BASIC "Verified Token" ($200 to $400), STANDARD "Fair Launch" ($600 to $1,500), PREMIUM "Guarded Launch" ($1,800 to $3,500). Each card has the tier name in Petrona title weight, the price range in Petrona headline weight, a three-bullet feature list in Hanken Grotesk body, and a CTA button (primary green-deep for STANDARD/PREMIUM, secondary honey for BASIC).

- **"How it works" strip:** four steps in a horizontal sequence at desktop, a named verb phrase per step, one sentence of plain-language explanation per step. Steps are numbered with honey-amber numerals in Petrona title weight.

- **Social proof strip:** three testimonials from named token founders, each with the founder's name, their token name, and a specific concrete outcome. The strip also includes a compact verification badge (the same shield-seal mark in small static form) next to the sample verification link address pill.

- **Footer:** links to all site routes (`/`, `/how-it-works`, `/verify`, `/demo`, `/pricing`, `/about`, `/start`), the studio name "Sentinel Forge," the tagline "Proof, not promises," and social handles (Telegram, X/Twitter) as plain text links. "Built by Sentinel Forge" as a final line.

**What is deliberately NOT on this page:**

- The full technical explanation of the contract pipeline (that lives on `/how-it-works`).
- The interactive anti-bot demo with the caught-sniper dashboard (that lives on `/demo`). The home page can mention the demo in copy and show a glimpse badge, but the interactive surface is not embedded here.
- The full pricing table with the "which tier is right for me" helper quiz (that lives on `/pricing`). The home page shows the three main tiers in summary; the retainer tier is mentioned in the footer copy but not given a full card here.
- The launch checklist surface (that lives on `/pricing`).
- The full /about team bios.
- A "trusted by" logo wall. Not on this site.
- Urgency timers, countdown clocks, presale countdowns. Banned.

---

## Layout Strategy

**Grid:** 12-column, max content width 1200px (container can extend to 1320px for full-bleed motif moments), centered with auto lateral margins. The grid is a scaffold, not a visible decorative element: no exposed column rules, no datasheet framing.

**Hero section:**
- Wide (1440px): 7-column left (copy) / 5-column right (shield motif). The left column's content is top-aligned to the column with a generous `spacing.xl` top padding. The right column's shield container is vertically centered against the copy block.
- Mid (834px): 7-column / 5-column split collapses to a single full-width column. The shield motif moves above the copy, scaled to approximately 280px, centered horizontally in the column. Copy follows beneath, left-aligned. The display headline drops to `clamp(2.6rem, 6vw, 5rem)` (the clamp handles fluid scaling naturally).
- Narrow (375px): Single column. Shield motif sits above the headline, centered, scaled to approximately 200px. Headline, subline, CTA, and ghost link stack vertically with `spacing.md` gaps. The primary CTA button fills full width (minus outer margins) at narrow.

**Service tier cards:**
- Wide (1440px): Three cards in a three-column row (each card spanning 4 of 12 columns). The STANDARD card gets a subtle visual lift (slightly more prominent shadow: Raised token) to signal it as the recommended tier without using a badge that shouts.
- Mid (834px): Two cards in the first row, one card in the second row (centered). Or three-across if cards are narrow enough; test at build time.
- Narrow (375px): Cards stack vertically, one per row, full-width. Card `border-radius: 20px`, internal padding `clamp(1.5rem, 2.4vw, 2.5rem)`.

**"How it works" strip:**
- Wide (1440px): Four step blocks in a single horizontal row, each spanning 3 of 12 columns. A thin warm hairline separator (`border-dark` token) runs between steps.
- Mid (834px): Two rows of two steps.
- Narrow (375px): Vertical stack, one step per row. The step number numeral sits above the verb phrase.

**Social proof / testimonials:**
- Wide (1440px): Three testimonial cards across, each spanning 4 of 12 columns.
- Mid (834px): Three cards across, slightly narrower, or two-across with one below; test at build time.
- Narrow (375px): CSS `overflow-x: auto` scroll-snap container, one card visible at a time, horizontal swipe. No carousel JS library: pure CSS scroll-snap (`scroll-snap-type: x mandatory`, `scroll-snap-align: start`). Scroll indicator dots (three warm small circles, active one in green-soft) sit below the scroll container.

**Footer:**
- Full-width warm-deep panel (`ground-dark-sunken` `oklch(0.17 0.020 58)` or `ground-dark`), with the shield-seal mark (static, small, approximately 32px) at top left, navigation links in two to three columns at desktop, stacking at narrow, and the "Built by Sentinel Forge" attribution centered at the bottom.

---

## Key States

**1. Default loaded state (the main designed state)**

The page has loaded, the shield-seal assembly animation has completed and the motif is settled and still, all content is visible. The hero headline is cream-text on ground-dark, the primary CTA is a pill button in primary-green-deep with cream label reading "Start my launch," the ghost link reads "See a live example," the three tier cards are visible in their three-column row on ground-dark-raised with Resting Soft shadows, the "how it works" strip is visible, and the three testimonials are visible in their row. All text renders at full opacity. No skeleton, no spinner.

**2. Loading state (skeleton shimmer for async testimonial data)**

If testimonials are fetched client-side (they are served from the mock adapter, but the adapter call is async), the three testimonial card slots show a skeleton shimmer state: a ground-dark-raised rounded card (`border-radius: 20px`) with an animated warm shimmer (a gradient sweeping from `ground-dark-raised` to `oklch(0.30 0.022 62)` and back, 1.4s linear infinite, honoring `prefers-reduced-motion: reduce` by showing a static muted card instead). The shimmer gradient is warm (hue in the 60 range), never a cold blue-grey shimmer. The card dimensions match the real testimonial card height so layout does not shift on resolution.

**3. Mobile state (narrow, 375px)**

The hero collapses to a single column: shield-seal motif (centered, approximately 200px) above the headline, subline, and CTAs (stacked, primary CTA full-width pill). The tier cards stack vertically. The "how it works" strip stacks vertically with step numbers as large honey-amber numerals above each step text. Testimonials become a horizontal CSS scroll-snap row, one card visible at a time. The footer navigation collapses to a single-column stacked list. Touch targets on all interactive elements are minimum 44 by 44px. The primary CTA fills the full column width (minus 24px outer margins on each side) at this breakpoint, making it easy to tap without precision.

**4. Dark mode (this is a dark-first page)**

The home page is dark by default. The surface colors in use are:
- Page background: `ground-dark` (`oklch(0.21 0.022 60)`), a warm near-charcoal with a clay-brown undertone
- Raised panels and tier cards: `ground-dark-raised` (`oklch(0.26 0.024 62)`)
- Shield-seal container: `ground-dark-raised` with `Seated` shadow
- Body and headline text: `cream-text` (`oklch(0.94 0.012 75)`)
- Secondary/muted text: `cream-text-muted` (`oklch(0.74 0.015 72)`)
- Primary CTA: `primary-green-deep` (`oklch(0.48 0.075 168)`) fill with `cream-text` label
- Eyebrow label: `primary-green-soft` (`oklch(0.70 0.06 168)`)
- Card borders (where used): `border-dark` (`oklch(0.34 0.022 62)`)
- Honey accents (step numerals, hover warmth): `honey` (`oklch(0.78 0.115 75)`)

If the user has toggled to the light theme via the global theme toggle, all ground-dark values swap to the warm-light palette (`page-light` `oklch(0.96 0.012 80)` for the page background, `panel-light` `oklch(0.985 0.008 85)` for raised cards, `ink-light` `oklch(0.26 0.018 60)` for text). The light-theme assets for the shield-seal SVG (a warm-light-ground version with appropriate contrast) are loaded in the light theme. No warm surfaces go cold in either theme.

---

## Interaction Model

**"Start my launch" primary CTA button (hero and tier cards):**
On hover: color transitions from `primary-green-deep` to `primary-green` (`oklch(0.62 0.085 168)`) with label switching to `ground-dark` (dark text on brighter green), 150ms ease-out. A gentle upward lift: `transform: translateY(-2px)`, 150ms ease-out. No bounce, no overshoot, no scale. On press: `transform: translateY(0)`, 100ms ease-out snap back. Focus: the warm green-teal focus ring (`box-shadow: 0 0 0 3px oklch(0.62 0.085 168 / 0.45)`), never a default browser blue outline.

**Service tier cards:**
On hover: the card lifts from Resting Soft shadow to Raised shadow (`0 8px 24px oklch(0.15 0.02 58 / 0.14)`) and the background steps slightly lighter (if on dark, one step toward `oklch(0.30 0.024 63)`), 200ms ease-out. The card does not tilt, float, or produce a glow. On exit: shadow returns to Resting Soft, 200ms ease-out. Touch devices: no hover state; the card is tappable at full surface.

**"See a live example" ghost link (hero):**
On hover: an underline draws from left to right beneath the link text, `text-decoration-color` transitioning from transparent to `primary-green-soft`, 200ms ease-out. The text color warms slightly toward `cream-text` (from `cream-text-muted`). No underline at rest. This is the standard underline-draw hover treatment for text links on this site.

**Shield motif (page-load assembly):**
The vault-click seal assembly plays once on page load, as described in Design Direction above. It does not respond to hover, click, or scroll. It is a static visual once settled. If `prefers-reduced-motion: reduce` is detected, GSAP's `gsap.matchMedia()` skips the animation and the shield renders directly to its fully assembled, seated state with no transition.

**Testimonials (CSS scroll-snap, mobile only):**
At narrow viewport, the testimonials container is `overflow-x: auto`, `scroll-snap-type: x mandatory`, `scroll-behavior: smooth`. Each testimonial card is `scroll-snap-align: start`. No JavaScript carousel: native scroll only. Scroll indicator dots below the container are decorative (three small circles in `cream-text-muted`, active in `primary-green-soft`); they are not interactive and do not control the scroll position. Keyboard users can scroll the container with arrow keys when focused.

**Scroll reveals (sections rising in):**
Each major section below the hero (tier cards, "how it works" strip, social proof strip) uses a GSAP ScrollTrigger or a CSS `@keyframes` reveal: the section translates from `translateY(16px)` to `translateY(0)` and fades from `opacity: 0.01` to `opacity: 1`, 300ms ease-out, triggering when the section enters the viewport at the 15% from-bottom threshold. Sections do not cascade-reveal one-by-one in a staggered chain; each section reveals as a unit. At `prefers-reduced-motion: reduce`, all elements render at full opacity and no transform, immediately visible.

**"Start my launch" CTA in the footer (if present):**
Same hover-lift treatment as the hero CTA.

---

## Content Requirements

**Hero eyebrow label:**
"Token launch safety by Sentinel Forge"

**Hero headline (Petrona display, `clamp(2.6rem, 6vw, 5rem)`, cream-text):**
"Launch a token your community can verify is clean, before they have to ask."

**Hero subline (Hanken Grotesk body-lead, cream-text-muted):**
Two sentences: "We have seen what happens when a hidden mint or a bot feeding frenzy kills an honest launch before it starts. Sentinel Forge builds the proof into the token itself, and puts it on a page anyone can inspect."

**Ghost link below the primary CTA:**
"See a live example" (routes to `/verify/0xA3f4B1c9e27dD8F0a1bC3E5d6F7A8B9C0D2E3F4`)

**Three service tier cards:**

Tier 1: BASIC "Verified Token"
Price: $200 to $400
Features:
- Hardened ERC-20, BEP-20, or SPL template with no hidden mint function and no honeypot sell-block built in
- Source code verified on Etherscan, BscScan, or Solscan with a working deep link
- Public proof page your community can check: ownership status, mint absent, honeypot absent
CTA: "Start with Basic" (secondary honey button)

Tier 2: STANDARD "Fair Launch"
Price: $600 to $1,500
Features:
- Everything in Verified Token, plus anti-bot protection: max-transaction limits, cooldown windows, and a decaying sniper tax that catches bots at block zero and fades for real buyers
- Liquidity locked via UNCX or Team Finance with a public unlock date on your verification page
- Launch checklist and a dedicated launch-ops review with Sasha before you go live
CTA: "Start a Fair Launch" (primary green-deep button, the recommended tier)

Tier 3: PREMIUM "Guarded Launch"
Price: $1,800 to $3,500
Features:
- Everything in Fair Launch, plus a basic security audit of the deployed contract
- Caught-sniper dashboard live on your verification page: every bot that tried to grab supply at launch, flagged and logged, with the proof available to your community
- Presale configuration if needed, and priority access to the monitoring retainer
CTA: "Get the Guarded Launch" (primary green-deep button)

**"How it works" strip (four steps):**

Step 1: Choose your chain and tier
Tell us whether you are launching on Ethereum, BNB Smart Chain, or Solana, and pick the protection level that fits your community. No jargon, no gatekeeping.

Step 2: We deploy a hardened token
Your contract is built on our audited template: no hidden mint function, no honeypot sell-block, no owner functions a cheap freelancer might have left in. We verify the source on the public explorer so anyone can read it.

Step 3: We prove it and lock the liquidity
Ownership is renounced (or time-locked, if you prefer). Liquidity is locked via UNCX or Team Finance. The unlock date is set, public, and ticking on your verification page.

Step 4: You get a page your community can trust
We publish your token's proof page at a link you can paste into your Discord, Telegram, or X. Verified source, renounced ownership, no mint, lock details, and a live countdown to the unlock date. Your community checks it themselves.

**Three testimonials:**

Testimonial 1:
Name: Naledi Osei
Token: SUNDROP (community meme token, BNB Smart Chain)
Quote: "I was terrified of being called a scammer for something I would never do. Sentinel Forge built our token, and when someone in the community asked if the liquidity was real, I pasted the verify link into the group chat. They read it themselves. Nobody asked again."
Outcome note beneath: "0 sniper wallets caught at launch, LP locked for 18 months via UNCX, ownership renounced. Verified in 11 minutes."

Testimonial 2:
Name: Tomasz Wierzbicki
Token: VAULTR (utility token for a small SaaS, Ethereum)
Quote: "My last launch nearly killed my product because a freelancer left a function in the contract I did not know about. This time I could show the whole community the source on Etherscan and the renounced ownership address. The Standard tier was the right call."
Outcome note beneath: "Deployed to Ethereum mainnet, source verified, max-tx and cooldown configured, 3 sniper wallets caught and taxed at block zero."

Testimonial 3:
Name: Priya Anand
Token: ARTBLOCK (community art-meme token, Ethereum)
Quote: "I do not write code and I was not going to pretend I understood what was in my contract. The verify page did the explaining for me. My community mod checked every line and said it was clean. That was the moment I knew we were actually doing this."
Outcome note beneath: "Confirmed 0 hidden functions, LP locked for 12 months, renounced. Verification page live at safelaunch.io/verify/0xA3f4B1c9e27dD8F0a1bC3E5d6F7A8B9C0D2E3F4"

**Social proof strip: sample verification link:**
Displayed as an address pill in Spline Sans Mono:
`safelaunch.io/verify/0xA3f4B1c9e27dD8F0a1bC3E5d6F7A8B9C0D2E3F4`
Label above (Hanken Grotesk label, green-soft): "See a real verification page"
Ghost button alongside: "Open verification" (routes to `/verify/0xA3f4B1c9e27dD8F0a1bC3E5d6F7A8B9C0D2E3F4`)

**Footer links:**
Navigation columns:
- Service: Home, How It Works, Pricing, Start My Launch
- Tools: Token Verification, Anti-Bot Demo
- Studio: About Sentinel Forge, Contact
Social: Telegram (`t.me/sentinelforge`), X/Twitter (`@sentinelforge`)
Studio line: "Built by Sentinel Forge" followed by "Proof, not promises."
Tagline registered note (optional, quiet): "Sentinel Forge Labs, registered in Tallinn."

---

## Recommended References

**Visual register:** A government certification or accreditation portal (the kind that lists license statuses and registration numbers in clean, well-organized tables, calm and authoritative, never flashy). A hardware security product landing page for a physical safe or a biometric lock (the "this is a serious, well-made physical thing" register, not a digital startup). The key lift from both: trust established by clarity and completeness of information, not by color or badge theatrics.

**Functional model:** The home page as an anxiety-dissolving answer machine. Every section exists because it dissolves a specific fear the primary persona is carrying into the page. The hero names the fear; the tier cards dissolve the "I do not know what I need" fear; the "how it works" strip dissolves the "I do not understand the process" fear; the testimonials dissolve the "nobody like me has done this" fear; the verification link dissolves the "I have to trust your claims" fear by routing to proof the user can inspect themselves. There is no decorative filler section. Every section is the answer to a question Priya is too scared to ask out loud.

**Motion:** The vault-click seal assembly on page load is the only signature animated moment on this page. Everything else is quiet: gentle fade-rise reveals on scroll, calm hover lifts on CTAs and cards. Nothing competes with the seal assembly for attention during the first 1.5 seconds. After the seal seats and stills, the motion budget for the rest of the page is minimal and earned.

**Anti-references to enforce here specifically:**
- No neon pulse on the shield motif after it settles. A seal is reassuring because it is settled and done.
- No hero gradient text on the Petrona headline. Cream-text on ground-dark. Clean.
- No "three-up icon cards" for the "how it works" strip. The strip uses step numerals in honey-amber Petrona and a short verb phrase plus one sentence of plain prose. It is not an icon-card row.
- No logo wall or "trusted by" strip. The only proof surface is the live verification link.
- No urgency language near the tier CTAs ("launch before the window closes," "limited slots," etc.). The whole emotional register is calm, unhurried, and steady.

---

## Open Questions

None. All design decisions are settled across BRIEF.md, PRODUCT.md, DESIGN.md, and client-decisions.md. The type faces (Petrona display, Hanken Grotesk body, Spline Sans Mono data) are committed in DESIGN.md. The color values are committed. The corner radii are committed. The hero layout (7-column / 5-column editorial asymmetry at desktop) is settled in client-decisions.md Q11. The tier prices and feature scope are settled in BRIEF.md. The motion vocabulary (vault-click seal assembly once, no loops) is settled in client-decisions.md Q9 and Q10. The theme (dark-default for Home) is settled in client-decisions.md Q3.

**STATUS: CONFIRMED**
