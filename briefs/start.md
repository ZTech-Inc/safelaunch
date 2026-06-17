# Shape Brief: Start / Intake Page (`/start`)

**Product:** SafeLaunch by Sentinel Forge
**Route:** `/start`
**Date:** 2026-06-14
**Status:** CONFIRMED

---

## 1. Purpose and Primary Action

The `/start` route is the conversion surface where a ready founder begins their SafeLaunch engagement. Its single job is to collect everything Sentinel Forge needs to start work, in one calm, guided session, without a sales call.

**Primary user action:** Complete all 4 wizard steps and submit the intake form.

**Who arrives here:** Priya, who has read the pricing page and chosen STANDARD or PREMIUM and wants to go. Devon, who has already decided on PREMIUM and possibly a retainer. Founders arriving from a direct link with a `?tier=` param (pre-selected tier from an email or from clicking a tier card on `/pricing`). No visitor here is browsing; they have already decided to act.

**What the form does not do:** It does not gate anything on a sales call. It does not ask for a wallet address before the founder is ready. It does not offer upsells mid-flow. It collects chain, token details, anti-bot configuration (for the tiers that include it), and contact context, then returns a confirmation. Sentinel Forge reads the submission and emails back within 4 hours. The form itself is the start of trust.

---

## 2. Surface Register

**Warm-light.** This is a reading-and-action surface. The founder is filling in real details about her token, her community, and her contact information. She needs to feel calm, clear-headed, and in control. Warm clay-cream paper (`page-light`, oklch(0.96 0.012 80)) as the page ground. Panels and the active step card in `panel-light` (oklch(0.985 0.008 85)). Ink-light text (oklch(0.26 0.018 60)) throughout. The warm-light register here is consistent with `/pricing`, `/verify`, and `/how-it-works`: these are the surfaces where proof and action happen with full legibility.

The protective green-teal (`primary-green-deep`, oklch(0.48 0.075 168)) appears on the active step indicator circle, the active tier selection ring, and the final submit button. Honey (oklch(0.78 0.115 75)) does not appear as a primary treatment here; this is a focused action surface, not a moment for warmth accents. Coral (oklch(0.60 0.16 32)) is reserved strictly for inline field error states.

No dark-ground treatment on this surface. This page does not toggle dark-first.

---

## 3. Layout Strategy

A centered, single-column wizard. Maximum card width: **640px**, horizontally centered on the page. The outer page has generous horizontal padding on mobile (24px safe-area sides) and auto side margins on desktop.

**Structure from top to bottom:**

1. A quiet page-level eyebrow: the Sentinel Forge wordmark (small, top-left, linking to `/`) and a one-line context label ("Start your SafeLaunch"). Not a full navigation bar. The founder is focused; a full nav would distract.
2. The **step indicator** (4 numbered circles with short labels below each). Sticky on mobile scroll so the founder always knows where she is. On desktop it sits above the active card and scrolls with the page.
3. The **active step card** (panel-light, 20px radius, `Raised` shadow). Each step occupies one card; only the active step is visible. The card transitions horizontally as steps advance or retreat.
4. A **button row** at the card bottom: "Back" (ghost, left-aligned) and "Continue" or "Submit" (pill, green-teal, right-aligned). On step 1 the "Back" button is absent. On step 4 the right button reads "Submit my details."
5. The **success state** replaces the step indicator and card entirely with a single centered confirmation panel.
6. A minimal footer line: a quiet reference to Sentinel Forge's email for questions only ("Questions before you start? hello@sentinelforge.io"). No marketing copy.

**Mobile (375px and up):** The card is full-width minus 24px side padding. The step indicator circles compress to compact circles with no labels; labels appear only on the active step. Touch targets on all controls are minimum 44px tall. The submit button is full-width on mobile.

**Desktop (768px and up):** The 640px centered card, auto margins, the step indicator at full width with all four labels visible.

---

## 4. Step Indicator

4 numbered circles arranged in a horizontal row above the active card. Between each circle is a thin warm hairline connector (border-light, oklch(0.89 0.012 78)).

**Circle states:**
- **Completed step:** filled with `primary-green-deep` (oklch(0.48 0.075 168)), a white checkmark icon inside, circle size 32px, 9999px radius.
- **Active step:** outlined with `primary-green-deep` at 2px, green-teal fill at 10% opacity inside (so it is clearly distinct from complete), the step number in `primary-green-deep` text. Label below in `label` type (Hanken Grotesk, 600, 0.8125rem) in `ink-light`.
- **Upcoming step:** outlined in `border-light` at 1px, the step number in `ink-light-muted`. Label below in `ink-light-muted`.

**Labels (desktop only, below circles):**
1. Choose your tier
2. Token details
3. Anti-bot setup
4. Your details

**Connector:** The hairline between circles fills from border-light to `primary-green-soft` (oklch(0.70 0.06 168)) as the adjacent step completes. Animated over 300ms ease-out.

**Mobile collapse:** On viewports narrower than 640px, the labels below circles hide. Only the active step label appears, centered below the indicator row.

---

## 5. Step 1: Tier Selection

**Heading (Petrona, Title scale):** "Which tier is right for your launch?"

**Supporting copy (Hanken Grotesk, body, ink-light-muted):** "Not sure? The tier you choose determines what protection your token gets. You can change your mind on the next screen."

**Content:** 4 tier selection cards, arranged 2x2 on desktop, 1 column on mobile. Each card contains:
- Tier name in `title` type (Petrona, 600)
- Price range in `label` type, ink-light-muted
- 2 to 3 plain-language bullets (what protection you get), body size, ink-light
- No icons, no line-icon decoration (those are the template tell); the card itself is the affordance

**Tier cards:**

BASIC "Verified Token" ($200 to $400):
- Clean, hardened ERC-20, BEP-20, or SPL contract
- Source verified on Etherscan or BscScan
- No hidden mint, no honeypot sell-block

STANDARD "Fair Launch" ($600 to $1,500):
- Everything in Basic
- Max-tx cap, cooldown blocks, and decaying sniper tax configured for your launch
- LP locked with a public unlock-date verification page

PREMIUM "Guarded Launch" ($1,800 to $3,500):
- Everything in Standard
- Basic security review by a senior Solidity engineer
- Caught-sniper dashboard live after launch

RETAINER "Post-Launch Monitoring" ($99 to $199/mo):
- Verification page hosted and kept live
- LP lock-status monitored and alerted
- Pair with any tier

**Selection behavior:** Single-select. Clicking a card highlights it with a 2px `primary-green-deep` border and a subtle `primary-green-soft` fill (at 8% opacity inside the card). Unselected cards have a `border-light` 1px border. There is no multi-select. If `?tier=basic`, `?tier=standard`, `?tier=premium`, or `?tier=retainer` appears in the URL on mount, the matching card pre-selects automatically (case-insensitive matching on the slug values `basic`, `standard`, `premium`, `retainer`).

**RETAINER note:** If RETAINER is selected alone (with no prior tier), a calm inline note appears below the grid: "The monitoring retainer pairs with a launch tier. If you already have a token deployed, we can still set up monitoring. Continue and tell us in the notes." This is not an error, not coral, just informational in ink-light-muted.

**Continue is disabled** until one card is selected.

---

## 6. Step 2: Token Details

**Heading (Petrona, Title scale):** "Tell us about your token."

**Supporting copy (Hanken Grotesk, body, ink-light-muted):** "Nothing is locked in here. These are the starting details Halvard and Mireille need to begin the template."

**Fields:**

**Token name** (required)
Label: "Token name"
Input placeholder: "SafeVault"
Type: text, max 64 characters.

**Token symbol** (required)
Label: "Ticker symbol"
Input placeholder: "SVLT"
Type: text, max 10 characters. Auto-uppercases on blur.

**Chain** (required)
Label: "Which chain?"
Control: 3 visually distinct pill-toggle buttons in a row, not a dropdown. Options: "Ethereum", "BNB Smart Chain", "Solana". One must be selected; clicking selects it and deselects the others. Each pill: 12px radius, 44px min-height, Hanken Grotesk 600 label. Active state: `primary-green-deep` fill with cream-text label. Inactive: `panel-light-sunken` fill with `ink-light` label and `border-light` border.

**Total supply** (required)
Label: "Total supply"
Input placeholder: "1,000,000"
Type: text (not number, to allow comma formatting). As the user types digits, the input auto-formats with comma separators (e.g. typing "1000000" renders as "1,000,000"). Comma-stripping on the value before submission. Max supply: 1 quadrillion (1,000,000,000,000,000) displayed as a formatted string. Helper text below the field in `label` type, ink-light-muted: "Most launches use between 1,000,000 and 1,000,000,000,000."

**Initial price target** (optional)
Label: "Target price range (optional)"
Input placeholder: "$0.0001 to $0.01"
Type: text. No formatting enforcement. Helper text: "This helps us configure the max-tx cap proportionally. A rough estimate is fine."

**Continue is disabled** until token name, symbol, chain, and total supply are all filled with valid values.

---

## 7. Step 3: Anti-Bot Configuration

**This step is conditional on tier.**

If the selected tier is STANDARD or PREMIUM, the step renders its full configuration fields.

If the selected tier is BASIC or RETAINER, the step card renders a read-only state:

**Read-only variant heading (Petrona, Title scale):** "Anti-bot setup"

**Read-only body copy (Hanken Grotesk, body, ink-light):** "Basic Verified Token launches don't include configurable anti-bot protection. Your contract will still ship without a hidden mint or honeypot. If you'd like max-tx limits, cooldown blocks, and sniper-tax protection, you can upgrade to Standard or Fair Launch."

Below this is a quiet linked line: "Change your tier" (ghost button, small, routes back to step 1). Then the "Continue" button is enabled (the step itself is satisfied; the founder just reads and proceeds).

**Full configuration variant (STANDARD or PREMIUM):**

**Heading (Petrona, Title scale):** "Configure your anti-bot protection."

**Supporting copy (Hanken Grotesk, body, ink-light-muted):** "These settings protect your real holders from bots in the first blocks. The defaults below work well for most launches. Adjust if you have specific community needs."

**Max transaction percentage** (required, slider)
Label: "Max transaction limit"
Control: A horizontal range slider. Min 0.1%, max 5%, step 0.1%, default 1%. The current value displays live next to the label in `title` type: e.g. "1.0% of supply per transaction". The slider track is `border-light` unfilled and `primary-green-soft` filled. The thumb is a 20px circle: `panel-light` fill, `primary-green-deep` border, 2px. Helper text: "Limits how much any single wallet can buy at once. Lower means more protection; higher gives bigger buyers more room."

**Cooldown block count** (required, number input)
Label: "Cooldown between buys"
Input placeholder: "20"
Type: number, min 0, max 500, default 20. Suffix label inline: "blocks". Helper text: "Number of blocks a wallet must wait before buying again. At roughly 12 seconds per Ethereum block, 20 blocks is about 4 minutes."

**Sniper tax schedule** (required, select)
Label: "Sniper tax schedule"
Control: A styled select (not a native browser select; a custom rounded dropdown matching the input system). The dropdown opens a panel-light card with a warm border and 12px radius.

Options:
- "Steep decay (recommended)": 85% on block 0, 50% by block 5, 20% by block 20, 0% after block 50. Description: "Strong early protection. Snipers pay most of the tax. Normal buyers within the first few minutes pay a moderate tax that disappears quickly."
- "Moderate decay": 50% on block 0, 25% by block 10, 0% after block 30. Description: "Balanced. Appropriate for tokens expecting an active early market."
- "Light decay": 30% on block 0, 10% by block 5, 0% after block 20. Description: "Minimal disruption for experienced communities where whale protection matters more than sniper resistance."
- "Custom (Sentinel Forge will finalize with you)": Description: "If your launch has specific parameters, select this and note your requirements in the next step."

Default: "Steep decay (recommended)".

Each option in the dropdown displays the name in Hanken Grotesk 600 and the description in body size, ink-light-muted, below. The selected value renders in the closed control as just the name.

**Continue is disabled** if the step is in full-config mode and the sniper tax schedule has not been chosen (though it pre-selects "Steep decay," so in practice continue is enabled immediately and stays enabled unless the founder actively de-selects).

---

## 8. Step 4: Contact Info and Project Brief

**Heading (Petrona, Title scale):** "Almost done. A few details about you and your project."

**Supporting copy (Hanken Grotesk, body, ink-light-muted):** "Sasha on our team reads every submission personally. A sentence about your community and your timeline helps us come back with the right response."

**Fields:**

**Name** (required)
Label: "Your name"
Input placeholder: "Priya Anand"
Type: text.

**Email** (required)
Label: "Email address"
Input placeholder: "priya@example.com"
Type: email. Validated on blur for a plausible email shape (presence of @ and a domain segment). Error: "That email doesn't look right. Check it and we'll make sure we can reach you."

**Telegram handle** (optional)
Label: "Telegram handle (optional)"
Input placeholder: "@priyalaunch"
Type: text. Helper text: "Most of our communication happens here once you're booked."

**Project brief** (required)
Label: "Tell us about your project"
Textarea placeholder: "I have a 9,000-person art-meme community and I want to give them a token they can actually trust. I'm not technical and I need someone who can walk me through it. I'm hoping to launch within 4 to 6 weeks."
Min height: 120px (resizable vertically). Max 1000 characters. Character count displayed bottom-right of the textarea in `label` type, ink-light-muted: "0 / 1000".

**How did you hear about us?** (optional)
Label: "How did you find us?"
Control: A styled select. Options (in order): "Twitter/X", "Telegram", "Friend or referral", "Reddit", "Google search", "Other". Placeholder option (unselected state): "Choose one".

**Submit button state:** Pill button, full `primary-green-deep` fill, cream-text label: "Submit my details". Enabled once name, email, and project brief are all filled. Disabled (but visible) until required fields pass.

---

## 9. Interaction Model and States

**Tier selection (step 1):** Single-select card. Click to select; click again on the selected card has no effect (de-select is not supported; a founder must pick one). Card border animates from `border-light` to `primary-green-deep` over 150ms ease-out; the soft green fill fades in over the same duration.

**Step transitions:** Horizontal slide. When the founder clicks "Continue," the active card slides to the left (translateX: 0 to -40px, opacity 1 to 0, over 250ms ease-in), then the next card enters from the right (translateX: 40px to 0, opacity 0 to 1, over 250ms ease-out). "Back" reverses the direction. The step indicator circles update simultaneously with the transition. With `prefers-reduced-motion`, the transition collapses to an instant opacity crossfade only (no translate).

**Supply input auto-formatting:** As the user types, a `keyup` handler strips non-numeric characters, groups digits in threes from the right, and inserts commas. The display value in the input is the formatted string; the underlying value stored in state is the raw integer string.

**Sliders (step 3):** The thumb and fill update in real time as the user drags. The live value display adjacent to the label updates on every `input` event. The label and value display use `title` type for the value and `label` type for the unit suffix.

**"Continue" disabled state:** The button renders at reduced opacity (0.45) with a `not-allowed` cursor. It is still focusable so keyboard users understand the structure; it does not submit.

**Submitting state (after "Submit my details" click):** The submit button shows a small spinner (a 16px rotating circle, cream-colored) in place of the text. All fields in the current card become `pointer-events: none` and are visually muted (opacity 0.6). The "Back" button hides. The spinner runs until the server action resolves (mock: 1.2 seconds). The step indicator stays visible so the founder does not feel lost.

**Success state:** On a successful response, the step indicator and the active card fade out over 200ms. A centered confirmation panel fades in (panel-light card, 20px radius, `Raised` shadow, max-width 560px centered). See section 10.

**Error state (submission failure):** The submit button returns to its default state. An inline error message appears above the button row in the card, in Hanken Grotesk body, `coral-deep` text, preceded by a small warning icon: "We couldn't submit your request. Check your email address and try again. If the problem continues, email us at hello@sentinelforge.io." No red background, no alarming coral card, just the inline message and the calm prompt to retry.

**Field-level validation errors:** Appear below the relevant input in `label` type, `coral-deep` color, with a 1px `coral` left border. The affected input gains a `coral-deep` border. These resolve and clear on a valid value. Errors are only shown after the user has blurred the field or attempted to continue.

---

## 10. Success State

On successful submission the form content is replaced entirely by the confirmation panel.

**Panel:** panel-light card, 20px radius, Raised shadow, padding 48px on desktop, 32px on mobile, max-width 560px, centered. No step indicator above it.

**Shield-seal mark:** The small static shield-seal motif from the header, rendered at 48px, centered at the top of the panel. It is the resolved / seated variant (the fully-closed position). No animation on this page; the Verify page owns the vault-click. Here it is simply a warm, settled mark.

**Heading (Petrona, Headline scale, ink-light):** "Your launch is in motion."

**Body copy (Hanken Grotesk, body-lead, ink-light):** "Expect a message from Sasha within 4 hours. She'll confirm your tier, ask any clarifying questions, and send over your agreement and payment link."

**Reference number (Hanken Grotesk, body, ink-light-muted):** "Your reference: " followed by `SL-XXXX` in Spline Sans Mono, ink-light. The reference number is generated client-side as `SL-` plus a random 4-digit number (padded, e.g. `SL-2847`). This is a mock reference; the real system would return a server-generated ID.

**Follow-on actions (two quiet links, left-aligned):**
- "See what the verification page looks like" (ghost button, routes to `/verify`)
- "Back to home" (ghost button, routes to `/`)

**No email confirmation note:** A one-line sentence in `label` type, ink-light-muted: "We'll also email a copy of your submission to the address you provided."

---

## 11. Content: Realistic Placeholder Values

The following values are used as input placeholders and defaults throughout the form. All are plausible and written as a real founder would write them.

- Token name: "SafeVault"
- Symbol: "SVLT"
- Total supply placeholder: "1,000,000"
- Total supply helper example: "Most launches use between 1,000,000 and 1,000,000,000,000."
- Name placeholder: "Priya Anand"
- Email placeholder: "priya@example.com"
- Telegram placeholder: "@priyalaunch"
- Project brief placeholder: "I have a 9,000-person art-meme community and I want to give them a token they can actually trust. I'm not technical and I need someone who can walk me through it. I'm hoping to launch within 4 to 6 weeks."
- Max-tx default: 1.0%
- Cooldown default: 20 blocks
- Sniper tax default: "Steep decay (recommended)"

---

## 12. Route and URL Behavior

**Route:** `/start`

**Pre-selection from URL param:** `?tier=` accepts the values `basic`, `standard`, `premium`, and `retainer` (case-insensitive). On mount, if the param is present and matches a known slug, step 1 pre-selects the corresponding card. If the param is present but does not match any slug, it is silently ignored and step 1 shows with no pre-selection.

**Navigation guard:** If the founder navigates away mid-wizard (using the browser back button or a link), no confirmation dialog is shown. The wizard state is not persisted to localStorage. Losing progress is acceptable: the form is short enough that restarting is not a burden, and adding a nav-guard would feel more alarming than helpful for this audience.

**Server action:** The submit action at step 4 is a Next.js server action (`"use server"`) in `app/start/actions.ts`. It validates all four step payloads (required fields, email format, enum values for chain and tier), then (in the mock implementation) resolves after a 1.2-second delay with a generated `SL-XXXX` reference. The real implementation would write to the database via the DataAdapter and send an email via a transactional mail service.

---

## Open Questions

None.

**STATUS: CONFIRMED**
