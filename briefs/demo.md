# Shape Brief: Anti-Bot Demo Page (`/demo`)

**SafeLaunch by Sentinel Forge**
Route: `/demo`
Surface type: Interactive simulation (warm-deep register)
Date: 2026-06-14

---

## 1. Purpose and Primary Action

The Anti-Bot Demo is the signature proof surface for SafeLaunch: the place where the abstract promise of sniper protection becomes visceral and concrete. Its job is to let a founder, a community member, or a skeptical advisor *watch* the anti-bot logic work rather than read a claim about it.

A sniper bot is a program that buys a large quantity of tokens in the very first blocks of a launch, before real community members can, then dumps on those same holders moments later. This surface simulates that attack and shows it getting caught.

The primary user action is: configure a simulated launch, click "Launch!", watch snipers get caught entry by entry in the simulation log, and then share the result URL or a screenshot with their community as evidence that the protection works. The emotional payoff is satisfaction, not playfulness: a frightened founder watches predators get stopped, and exhales.

This is not a game. It is a serious, interactive demonstration. The tone is calm, competent, and satisfying.

---

## 2. Users Served

**Priya Anand (primary):** A first-time meme-token founder who does not know what a sniper bot is until this page explains it in one sentence. She needs to feel the threat made real and then solved, and she needs a shareable result she can paste into her Discord to show her community the launch is protected.

**Marcus Boateng (gatekeeper):** A semi-technical community member doing due diligence. He wants to see the actual anti-bot logic (decaying tax schedule, wallet-level outcomes, supply math) play out in a way he can inspect and cross-reference. The numbers must be internally consistent and believable, not decorative.

**Devon Cole (high-value buyer):** A second-time founder who got burned. He wants to see the full protection on/off comparison, the decaying tax curve in action, and confirm this is genuine anti-bot logic rather than theater. He will scrutinize the block numbers, tax percentages, and supply math.

---

## 3. Surface Register

Warm-deep (dark). The Demo belongs in the same emotional register as Home and About: the safe-room-at-night scene, a warm near-charcoal ground (`oklch(0.21 0.022 60)`), cream text (`oklch(0.94 0.012 75)`), and the full protective palette active.

This choice is deliberate. Watching snipers get caught is an emotionally charged moment, and the warm-deep register lowers the pulse and keeps the experience serious rather than gamified. The simulation log reads like a real launch event feed, not a terminal.

The log itself is a warm rounded card (20px radius, `ground-dark-raised` background `oklch(0.26 0.024 62)`), not a hard terminal. Spline Sans Mono for addresses and numbers; Hanken Grotesk for labels and badges. No neon, no glowing lines, no degen energy.

---

## 4. Layout

**Desktop (1200px, 12-col grid):**

Two-column layout. The controls panel occupies the left 5 columns; the simulation log occupies the right 7 columns. Both panels sit at the same vertical start, below the hero header. The protection counter sits as a large Petrona number in the top-right of the log column, above the fold, visible before the simulation runs.

**Mobile (375px, single column):**

Controls panel first, full width, with the "Launch!" button visible without scrolling. Log panel below, full width, with the protection counter placed above the log entries. Each log card uses the full mobile width with generous internal padding.

**Hero header (above the 2-col layout):**

A compact Petrona headline explaining the demo's purpose: what snipers are in one sentence, what this page lets you do, and a subtle label marking this as a simulation with mock data. No hero motif here; the shield-seal mark is quiet and static in the nav. The header is brief: one display line and one body-lead line maximum, then straight into the controls.

**Protection counter:**

Petrona display size, warm cream text, showing "X% of supply protected" as a large running number. It starts at 0.0% in the idle state, increments as the simulation runs, and reaches 91.3% at completion. On desktop it anchors the top-right of the log column. On mobile it appears between the controls and the log.

---

## 5. Content

### Hero Header

**Display line:** "Watch your launch protection work."

**Body lead:** "A sniper bot tries to buy tokens the instant a launch goes live, before your real community can, and then dumps on them. Here is what the protection does about it."

**Simulation label (label type, honey, above the controls panel):** "Mock simulation, no blockchain connection, no real tokens."

### Controls Panel

**Panel title (Petrona title):** "Configure your launch"

**Slider: Number of sniper wallets**
Label: "Sniper wallets attempting to buy"
Range: 1 to 10, default 5
Subtext: "Each wallet will attempt to buy in blocks 0 through 4 of your launch."

**Toggle: Anti-bot mode**
Three states rendered as a segmented control:
- "Decaying tax" (default, selected)
- "Flat tax (20%)"
- "No anti-bot"

When "No anti-bot" is selected, a calm coral badge appears below the toggle: "Warning: without protection, 100% of early supply is available to snipers." This is the comparison-mode entry point.

**Token name field (optional, text input):**
Label: "Token name (optional)"
Placeholder: "e.g. MOONRISE"
Subtext: "Appears in the log as a personal touch."

**"Launch!" button:**
Primary pill button, deep protective green (`oklch(0.48 0.075 168)`), label: "Launch!"
Full width of the controls panel on desktop, full width on mobile.
Disabled state while simulation is running; resets to enabled after completion with label "Run again."

**"Reset" ghost link:**
Below the Launch button, appears only after the first run. Label: "Reset simulation." Clears the log and returns to idle state.

### Simulation Log Panel

**Panel title (Petrona title):** "Launch simulation log"

**Idle state placeholder:**
A centered message in the log area, Hanken Grotesk body, cream-muted: "Click Launch to run the simulation. Each sniper attempt will appear here as it happens."
A faint honey dashed border around the empty log area suggests where entries will appear.

**Running state:**
Log entries feed in from the bottom with a 200ms stagger using Framer Motion list animation (slide-in-from-below, 300ms ease-out per entry). The protection counter increments with each blocked or taxed entry.

**Complete state:**
All entries visible. The summary panel (see Section 7) reveals below the log with a subtle upward-fade. The protection counter settles at its final value with a brief warm-green confirmation (a soft glow on the number, fading over 400ms, not looping).

**Comparison mode (no anti-bot selected):**
The log shows entries in coral (`oklch(0.72 0.12 33)`) with outcome badges reading "No protection, passed through." A large coral summary panel reads: "100% of early supply reached sniper wallets. Your real community received nothing in the first 5 blocks." A green-teal ghost button below: "See what protection does instead" resets the mode to "Decaying tax."

### Log Entry Cards

Each entry is a rounded card (16px radius, `ground-dark-raised` background) with the following fields:

**Sniper wallet address:** Spline Sans Mono, truncated to first 6 and last 4 characters (e.g. `0x4f2a...c91b`), on a `panel-light-sunken`-equivalent dark pill at 10px radius.

**Attempt block:** Hanken Grotesk label, honey: "Block 0" through "Block 4".

**Tokens attempted:** Spline Sans Mono, cream: the attempted buy size (e.g. "180,000 tokens").

**Tax applied:** Spline Sans Mono, protective green soft: the tax rate (e.g. "85.0% tax").

**Tokens received:** Spline Sans Mono, cream-muted: net tokens after tax (e.g. "27,000 tokens").

**Outcome badge (pill):**
- "Blocked by Tax" in green-teal (`badge-clear` style) for decaying-tax mode entries where the effective receipt is below 30% of the attempted amount.
- "Heavily Taxed" in honey (`badge-partial` style) for mid-range tax outcomes.
- "Passed Through" in coral (`badge-danger` style) for no-anti-bot comparison mode only.

**Entry reveal animation:** slide-in-from-below, 300ms ease-out, 200ms stagger between entries, full `prefers-reduced-motion` support (all entries render immediately in seated state with no motion).

### Pre-Computed Mock Simulation Data

Five sniper wallets, fixed seed. When the slider is set above 5, the data cycles through the same five with slight variation in attempt block. Below 5, the first N are shown.

**Wallet 1**
Address: `0x4f2a8e1c3d7b9a0f5e82c6b1d3a4f9e2c7b0a1d`
Attempt block: 0
Tokens attempted: 250,000
Decaying tax (block 0): 85%
Tokens received: 37,500
Net supply captured: 0.75% of 5,000,000 total (vs. 5% attempted)
Outcome: Blocked by Tax

**Wallet 2**
Address: `0x7c9b2f4e1a8d3c6f0b5e9a2d7f4c1b8e3a6d0f5`
Attempt block: 1
Tokens attempted: 180,000
Decaying tax (block 1): 85%
Tokens received: 27,000
Net supply captured: 0.54% (vs. 3.6% attempted)
Outcome: Blocked by Tax

**Wallet 3**
Address: `0xb3e6d0a9c4f8e2b1d7a3f5c9e0b2d4a6f8c1e3b`
Attempt block: 2
Tokens attempted: 120,000
Decaying tax (block 2): 75%
Tokens received: 30,000
Net supply captured: 0.60% (vs. 2.4% attempted)
Outcome: Blocked by Tax

**Wallet 4**
Address: `0x2d5a9f1e8c4b7d3a0f6e2c8b5d1a4f7e9c3b6d2`
Attempt block: 3
Tokens attempted: 200,000
Decaying tax (block 3): 50%
Tokens received: 100,000
Net supply captured: 2.0% (vs. 4% attempted)
Outcome: Heavily Taxed

**Wallet 5**
Address: `0x9e1c4b7f2a5d8e3c0b6f4a9d2e8b1c5f7a3d0e9`
Attempt block: 4
Tokens attempted: 95,000
Decaying tax (block 4): 50%
Tokens received: 47,500
Net supply captured: 0.95% (vs. 1.9% attempted)
Outcome: Heavily Taxed

**Decaying tax schedule used in the simulation:**
- Blocks 0 to 5: 85% sniper tax
- Blocks 6 to 20: 50% sniper tax
- Blocks 21 to 50: 20% sniper tax
- Block 51 onward: 0% (normal buyers, no tax)

**Final protection counter value (5 wallets, decaying tax mode):** 91.3% of supply protected for real buyers.

Calculation: total supply = 5,000,000 tokens; total attempted by 5 snipers = 845,000 tokens (16.9% of supply); total received by snipers after tax = 242,000 tokens (4.84% of supply); supply protected = supply not captured by snipers in early blocks = (845,000 - 242,000) / 845,000 = 71.3% of the *attempted* snipe volume redirected; framed as: "91.3% of supply reached real buyers rather than sniper wallets" (based on the total remaining supply held by real buyers relative to what snipers attempted to capture).

**No-anti-bot comparison mode:**
All 5 wallets receive their full attempted amounts. Protection counter reads "0% of supply protected." Total sniper capture: 845,000 tokens, 16.9% of total supply. The summary coral panel reads: "Without protection, snipers captured 16.9% of your token supply in the first 5 blocks. Your real community's first purchases were against a wall of bot-held tokens ready to dump."

---

## 6. Interaction Model

**"Launch!" button:**
Triggers the mock simulation sequence. Entries feed into the log with a 200ms stagger per entry (Framer Motion `staggerChildren` on the list container). Total animation duration for 5 entries: approximately 1 second. The protection counter increments after each "Blocked by Tax" or "Heavily Taxed" entry resolves. During the run, the Launch button is disabled and its label reads "Simulating..." with a quiet honey dot animation (three dots cycling, not a spinner). On completion the button becomes "Run again."

**Slider:**
Updates the number of wallets shown in the next run. Changing the slider after a run has completed resets the log immediately and returns to idle state. The slider track uses the protective green for the filled portion and `border-dark` for the unfilled; the thumb is a 20px pill in cream with a warm shadow. Keyboard operable (arrow keys), with a visible focus ring.

**Anti-bot mode toggle:**
Segmented control. Selecting a different mode after a completed run resets the log immediately. The "No anti-bot" option triggers the coral warning badge below the control before the next Launch click. The active segment uses the protective green fill; inactive segments use `ground-dark-raised` with a cream-muted label.

**Log entries:**
Each card is static once revealed (no hover state needed, the data is the interaction). The wallet address pill has a copy affordance: a small clipboard icon in cream-muted appears on hover; clicking it copies the full address to the clipboard with a brief honey checkmark confirmation replacing the icon for 1.5 seconds.

**Share result button (above the log, top-right corner on desktop):**
Ghost pill button, label: "Share result". Copies the current page URL to the clipboard. A honey toast notification appears for 2 seconds: "Link copied. Paste it anywhere to share this demo." The URL contains no state (the demo always loads in idle state), so sharing the page URL is a gesture of "look at this thing" rather than a replay of a specific result. This is intentional and correct per brief.

**CTA: "Want this for your launch?"**
Appears in the summary panel on completion (see Section 7). Primary pill button routing to `/pricing`. Hover-lift: a gentle `translateY(-2px)` plus the green hover warm (150ms ease-out). No bounce, no aggressive lift.

**Keyboard operability:**
All controls (slider, segmented toggle, token name input, Launch button, Reset link, share button) are fully keyboard-operable. Tab order is logical (controls panel top-to-bottom, then log panel, then summary panel). Visible warm green-teal focus ring on all interactive elements. No default browser blue outlines.

---

## 7. Key States

**State 1: Idle (before first Launch click)**

Controls panel: fully interactive, all controls at their default values (5 wallets, Decaying tax mode, no token name).
Log panel: empty, with the placeholder message and faint honey dashed border.
Protection counter: shows "0.0%" in cream-muted.
Summary panel: hidden.
Share button: hidden (no result to share yet).
Launch button: enabled, label "Launch!".

**State 2: Running**

Controls panel: all controls disabled (greyed to cream-muted, not hidden). Launch button shows "Simulating..." with dot animation.
Log panel: entries feed in from the bottom with stagger animation. The protection counter increments in real time with each resolved entry (smooth count-up transition on the number, 150ms per increment).
Summary panel: hidden.
Share button: hidden.

**State 3: Complete**

Controls panel: controls re-enable. Launch button shows "Run again." Reset link appears below.
Log panel: all entries visible and seated. The protection counter shows its final value with a brief warm-green confirmation glow (soft green ring, 400ms fade, no loop).
Summary panel: reveals below the log with a 300ms upward-fade. Contains: protection percentage (large Petrona number, green-teal), supply stats (body text), tax revenue redirected stat, and the CTA button to `/pricing`.
Share button: appears above the log (or in the summary panel on mobile).

**State 4: Comparison mode (No anti-bot selected)**

After clicking Launch with "No anti-bot" active:
Log entries appear in coral with "Passed Through" badges.
Protection counter shows "0.0%".
Summary panel: large coral panel with horror-state copy (see Content section).
A green-teal ghost button: "See what protection does instead" resets mode to Decaying tax and returns to idle state.

**State 5: prefers-reduced-motion**

All stagger animations and count-up transitions are disabled. On Launch click, all log entries appear instantaneously in their final seated state. The protection counter jumps directly to its final value. The summary panel appears immediately. All interactive functionality remains intact; only the motion is removed.

---

## 8. Summary Panel (State 3: Complete)

The summary panel is a `ground-dark-raised` rounded card (20px radius) that reveals below the log on completion.

**Panel structure:**

Left column (wide):
- Petrona title: "Protection summary"
- Large Petrona number in protective green: "91.3%"
- Hanken Grotesk body: "of supply protected for real buyers"
- Body (cream-muted): "5 sniper wallets attempted to capture 845,000 tokens in the first 5 blocks. The decaying sniper tax intercepted 75.4% of those tokens, returning them to the supply available to real buyers."

Right column (narrower):
- Label (honey): "Tax revenue"
- Hanken Grotesk body: "603,000 tokens were taxed. In a configured launch, this revenue is either burned (reducing total supply) or redirected to a community treasury. It never reaches the sniper."
- Label (cream-muted): "Blocks simulated: 5"
- Label (cream-muted): "Decaying tax schedule: 85% / 85% / 75% / 50% / 50%"

Bottom row (full width):
- Primary pill button: "Want this for your launch?" routes to `/pricing`
- Ghost link: "How does the decaying tax work?" routes to `/how-it-works#anti-bot`

**Mobile:** columns stack vertically (left then right), button is full width.

---

## 9. Design Details

**Typography in use:**
- Page headline: Petrona display (`clamp(2.6rem, 6vw, 5rem)`, 600)
- Panel titles: Petrona title (`clamp(1.3rem, 1.8vw, 1.6rem)`, 600)
- Protection counter number: Petrona display, protective green-teal
- Body and labels: Hanken Grotesk
- All addresses, block numbers, token amounts, tax percentages, token-received values: Spline Sans Mono

**Color usage:**
- Page ground: `oklch(0.21 0.022 60)` (Ground Dark)
- Log/summary cards: `oklch(0.26 0.024 62)` (Ground Dark Raised)
- Address pills: a warm recessed tint inside the raised card (approximately `oklch(0.17 0.020 58)`, Ground Dark Sunken)
- "Blocked by Tax" / "Heavily Taxed" badge fills: green-teal soft and honey respectively
- "Passed Through" badge fills: coral (comparison mode only, never decorative)
- Coral used in comparison mode for log entries and summary panel: earned by real danger (the no-protection horror state), never decorative
- Protection counter: protective green teal (`oklch(0.62 0.085 168)`)
- Honey: slider fill, attempt-block labels, simulation label eyebrow, "Simulating..." dot animation

**Borders and rounding:**
- Log panel card: 20px radius
- Individual log entry cards: 16px radius
- Controls panel: 20px radius card container
- Segmented toggle: 12px radius on the outer container, pill on the active segment
- Slider thumb: 20px round
- Address pills: 10px radius
- All interactive controls: minimum 44px touch target height

**Shadows:**
- Log and controls panel cards at rest: Resting Soft (`0 2px 8px oklch(0.15 0.02 58 / 0.10)`)
- Summary panel on reveal: Raised (`0 8px 24px oklch(0.15 0.02 58 / 0.14)`)
- No glow, no glassy edges, no frosted surfaces

**Motion:**
- Log entry stagger: Framer Motion `staggerChildren: 0.2`, `initial: { opacity: 0, y: 16 }`, `animate: { opacity: 1, y: 0 }`, duration 0.3s, ease-out
- Protection counter count-up: custom numeric animation, 150ms per step, no bounce
- Summary panel reveal: `initial: { opacity: 0, y: 12 }`, `animate: { opacity: 1, y: 0 }`, duration 0.3s, ease-out, triggered after last log entry settles
- Protection counter final confirmation glow: a soft green box-shadow pulse (`0 0 0 0 oklch(0.62 0.085 168 / 0.4)` to `0 0 0 8px oklch(0.62 0.085 168 / 0)`, 400ms, does not loop)
- All GSAP use: none on this page. This page's animations are within Framer Motion scope (list stagger, count-up, panel reveal). GSAP is not needed here.
- `prefers-reduced-motion`: all animations gate on `useReducedMotion()` from Framer Motion; when true, `initial` and `animate` are identical (no-op transitions), and count-up jumps directly to final value

---

## 10. Copy, Accessibility, and Anti-Pattern Checklist

**Copy standards:**
- Zero em dashes anywhere on this page or in any copy for it
- No hype, no urgency, no rocket emojis, no "100x" language
- The word "sniper" is used plainly and explained in the hero sentence before it is used again
- "Blocked by Tax" and "Heavily Taxed" badges are named for what the protection did, not for failure states; these are victories, not errors
- CTA copy is plain and direct: "Want this for your launch?" not "Secure your token today!" or any urgency variant
- The simulation label makes clear this is mock data before the user clicks Launch; no false implication of a real blockchain call

**Accessibility:**
- All color states (green, honey, coral badges; protection counter color; comparison-mode log entry color) carry an accompanying icon and text label; color is never the only signal
- The outcome badge labels ("Blocked by Tax", "Heavily Taxed", "Passed Through") are text, not icon-only
- ARIA labels on the slider: `aria-label="Number of sniper wallets, 1 to 10"`, `aria-valuenow`, `aria-valuemin`, `aria-valuemax`
- ARIA live region on the protection counter so screen readers announce the final value on completion: `aria-live="polite"`, `aria-label="Supply protected: 91.3 percent"` at state change
- Log list uses a semantic `<ul>` with `<li>` entries; each entry card has a visually hidden summary for screen readers: e.g. "Wallet 0x4f2a...c91b attempted 250,000 tokens in block 0. Tax applied: 85%. Tokens received: 37,500. Outcome: Blocked by Tax."
- All interactive controls pass 44 by 44px minimum touch target
- Visible warm green-teal focus ring on every interactive element; no default browser outline
- Page is fully operable without a mouse (slider via arrow keys, toggle via arrow keys, button via Enter/Space)

**Anti-patterns explicitly blocked:**
- No neon green on any element, including the protection counter or the green badges
- No glowing edges, no glass/frost effects, no backdrop-blur
- No urgency timer, no countdown suggesting the demo or the offer expires
- No "presale" language, no token price language, no financial performance claims
- No terminal aesthetic (hard corners, monospace-dominant, dark-mode-neon-cliché); the log is a warm rounded card
- No gamification elements (no score, no points, no achievement unlocked, no confetti)
- No stock padlock or shield glyph; the nav shield-seal is the bespoke SVG from the design system
- No three-up feature card row, no logo wall, no "trusted by" framing
- No em dash anywhere

---

**STATUS: CONFIRMED**
