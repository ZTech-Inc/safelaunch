# Shape Brief: Token Verification Detail Page
## Route: `/verify/[token]`
## Client: Sentinel Forge / SafeLaunch

---

## Feature Summary

This is the most important single page on the entire SafeLaunch site. The client identified it as the emotional and commercial climax of the product: a scared founder shares this URL with her community, and the page delivers irrefutable, independently inspectable proof that the token is safe to trust.

The page presents the "vault-click" verification verdict panel: a large, centered, animated reveal where the shield-seal assembles and snaps into place, the verdict types in using Petrona serif, and the result reads, in plain human language: "No Mint Function Detected. Owner Renounced. LP Locked 12 Months." Below the verdict panel, in warm light panels, the page presents a live countdown to LP unlock, the full admin functions audit (showing no dangerous functions are present), the sniper dashboard (wallets caught, amounts blocked, block numbers, taxes applied), and a direct Etherscan verification link.

The page is light-first overall because a proof surface wants air and legibility. The verdict panel itself is a dark island, warm clay ground `oklch(0.21 0.022 60)`, the "quiet back room where the proof is already on the table." Serif type, a calm green-teal shield, plain language throughout. This is not a console. This is relief.

The two users this page must win simultaneously are Priya (the founder who proudly shares it) and Marcus (the skeptic who opens it at midnight and checks every link). If either user is not fully served, the launch dies.

---

## Primary User Action

Share this URL with their community as irrefutable proof the token is safe, or check it themselves before launching to feel fully reassured.

Secondary: click through to the Etherscan explorer link and independently verify the on-chain state without any mediation.

---

## Design Direction

The page lives in the warm-light register (page background `oklch(0.96 0.012 80)`, panel background `oklch(0.985 0.008 85)`), because a proof you can read clearly in warm light is itself reassuring. Legibility is the emotional argument.

The verdict panel is the exception: a full-width dark strip using `oklch(0.21 0.022 60)` as its ground, the same warm near-charcoal of the site's emotional surfaces. Inside it, centered, max 680px inner width: the original SVG shield-seal in green-teal, the verdict text set in Petrona serif at headline scale, and the LP countdown timer in Spline Sans Mono. This is the "quiet back room" moment where the expert places the proof on the table and the founder finally exhales. Dark here means sanctuary, not crypto.

The surrounding data sections (LP Lock, Owner Status, Admin Functions Audit, Anti-Bot Log, plain-language explanation) are warm light cards on the cream page ground. Card radius 20px throughout. Pill buttons. No sharp edges anywhere. No glow, no glass, no slate neutrals.

Typography lanes are strict: Petrona for the verdict headline and section titles, Hanken Grotesk for all reading copy and plain-language explanations, Spline Sans Mono strictly for addresses, block numbers, timestamps, and on-chain parameters.

Emotional mood: warm and reassuring, like a trusted craftsperson handing you a signed certificate and saying "every line of this is yours to check." Not clinical. Not a dashboard. Not crypto-neon. The green-teal and warm cream should read as "all clear" in the same way a good locksmith's steady voice reads as "it is secure."

---

## Scope

### Included

**Full-width verdict panel (dark island)**
Centered content, max-width 680px, generous vertical padding. Contains:
- The original SVG shield-seal, rendered in green-teal `oklch(0.62 0.085 168)` with a warm shadow (the "Seated" shadow token: `0 14px 36px oklch(0.13 0.02 56 / 0.20)`) at the moment of resolution
- The vault-click animated reveal (GSAP timeline, see Interaction Model)
- Verdict text in Petrona headline/display scale, warm off-white `oklch(0.94 0.012 75)`: one line per confirmed check, reading "No Mint Function. Owner Renounced. LP Locked 12 Months."
- Live countdown timer in Spline Sans Mono showing days/hours/minutes/seconds until LP unlock, updating every second
- Etherscan verification link with an external icon (opens in new tab); Hanken Grotesk label, green-teal color

**"What does this mean?" explanation section**
Light panel below the verdict. Plain-language paragraph for each verdict item:
- "No Mint Function" explained as: "The contract has no mechanism to create new tokens. Nobody, not even the founder, can increase the supply after launch. What you see is what there will ever be."
- "Owner Renounced" explained as: "The founder permanently gave up administrative control of the contract. No one can change the rules, the taxes, or the supply. The contract runs itself."
- "LP Locked 12 Months" explained as: "The liquidity that lets people buy and sell this token is locked in a third-party vault until the unlock date below. The founder cannot pull it before then."
Each explanation links inline to the relevant panel below for the skeptic who wants more.

**LP Lock section (card)**
Locker name: UNCX Network. Lock date. Unlock date. Live countdown in Spline Sans Mono (days/hours/minutes/seconds). Amount locked: number of LP tokens + percentage of total supply. A link to the UNCX lock page (plausible URL, opens in new tab).

**Owner Status section (card)**
"Renounced" with a green-teal check icon, icon plus text label plus shape (never color alone). Owner address shown in Spline Sans Mono address-pill format with a copy button. Plain-language sentence: "This address is the null address. Ownership has been permanently given up." If partial (not renounced), honey/amber state with explanation, no alarm coral.

**Admin Functions Audit section (card)**
A list of 8 functions checked. Each row: function name, plain-language description of what it would do if present, and a green-teal check (absent, safe) or coral X (present, dangerous). Functions checked: Mint (create new tokens), Pause (freeze all transfers), Blacklist (block specific wallets from selling), Fee Change (alter tax rates after launch), Ownership Transfer (reassign admin rights), Max Transaction Override (override anti-bot limits), Hidden Sell Block (prevent selling), Proxy/Upgrade (change the contract logic). For SVLT all 8 show green-teal check (absent).

**Anti-Bot Log section (table/cards)**
Table on desktop, card layout on mobile. Columns: Wallet Address (Spline Sans Mono, truncated, with copy button), Block Number, Tokens Attempted, Tax Applied, Net Tokens Received. Header row, row alternation using `oklch(0.93 0.013 80)` for every other row on light. 2 rows for SVLT (the two caught snipers). Aggregate line above the table: "2 sniper wallets caught. Approximately 100,000 SVLT protected for real buyers."

**"Get your token verified" CTA**
Pill button, primary green-deep fill, linking to `/start`. Label: "Start your safe launch." Hover-lift: gentle `translateY(-2px)` with 150ms ease-out. No bounce, no scale pop.

### Not included
Pricing, testimonials, tier comparison, any upsell or promotional content.

---

## Layout Strategy

**Verdict panel:** Full-width dark strip (bleeds edge-to-edge), centered inner content at max 680px. Generous vertical padding: `clamp(4rem, 7vw, 7rem)` top and bottom. The shield-seal sits centered above the verdict text. Countdown timer centered below. Etherscan link centered at the bottom of the strip.

**Below the panel, on desktop (1200px max content width, 12-col grid):** The "What does this mean?" explanation section is full-width (or a comfortable reading measure, max 720px centered). Then two-column layout for the four data cards: LP Lock and Owner Status side by side on the first row, Admin Functions Audit and Anti-Bot Log side by side on the second row. Cards use 20px radius, panel-light background `oklch(0.985 0.008 85)`, "Raised" shadow token `0 8px 24px oklch(0.15 0.02 58 / 0.14)`.

**On mobile (375px single column):** Verdict panel remains full-width. Below, single-column stack: explanation, LP Lock, Owner Status, Admin Functions Audit, Anti-Bot Log. Anti-Bot Log renders as individual wallet cards (each sniper as a card with the four fields stacked), not a horizontal table.

**All addresses:** Truncated to first 6 and last 4 characters (e.g. `0x4a7f...e3d1`), displayed in the address-pill component (Spline Sans Mono, `oklch(0.93 0.013 80)` background, 10px radius), with a copy button beside it that triggers the clipboard API and shows a "Copied" tooltip for 1.5 seconds.

**Countdown timer:** Client component, `"use client"`, updates via `useEffect` with `setInterval` every 1000ms. Renders days, hours, minutes, seconds in Spline Sans Mono. Graceful server-render: shows a static formatted date string until hydration, then switches to the live ticker. Honors `prefers-reduced-motion` by rendering a static date string with no animation on the digit transitions.

---

## Key States

**State 1: All checks passed (the designed, ideal state)**
All 8 admin functions absent (green-teal checks). Owner renounced. LP locked. Shield-seal resolves to full green-teal. Verdict panel warm-dark with the full "No Mint. Renounced. LP Locked 12 Months." verdict. Countdown ticking. CTA present.

**State 2: Partial (some checks not yet complete)**
Amber/honey badge on the verdict panel: "Verification In Progress." Shield-seal seats partway in a honey/amber state, not full green-teal. Functions that are clear show green-teal; functions pending show honey. Owner not yet renounced shows honey row with copy-able owner address and the note: "The founder has not yet renounced ownership. This step is typically completed at launch." No coral alarm. Partial is "not finished yet," never "danger." Verdict text reads: "Verification in progress. Not all steps are complete." Plain-language explanation adjusted to match the pending items.

**State 3: Snipers caught (table shows records)**
Anti-Bot Log table renders with the sniper wallet rows and the aggregate line above it. Green-teal aggregate line with count and supply protected. Each row shows the coral tax percentage in the Tax Applied column (coral-deep `oklch(0.50 0.155 32)` text, not fill) to mark the catch, accompanied by a "Caught" text label so color is not the only signal.

**State 4: Zero snipers (delight state)**
Anti-Bot Log section renders with an empty table and a centered message in Hanken Grotesk body-lead: "0 sniper wallets detected. All launch allocation reached real buyers." Green-teal check icon to the left of the message. No table chrome, just the message card.

**State 5: Loading (skeleton on initial data fetch)**
The verdict panel renders as a skeleton: shield-seal icon placeholder (20px-radius warm `oklch(0.26 0.024 62)` rectangle at shield dimensions), three lines of skeleton text at headline scale. Below, the four data cards render as skeleton shells (20px radius, `oklch(0.93 0.013 80)` fill, animated shimmer pulse). Once the data resolves, the verdict panel performs the vault-click animation.

**State 6: Token not found (404-within-page)**
The page renders normally (header, footer) but the verdict panel shows a warm-dark island with a honey/amber shield-seal outline (not filled green-teal), and the verdict reads: "We could not find a verified token at this address." Below, a single card with two lines: "Check that the address is complete. Token addresses are 42 characters and start with 0x." and a pill button linking to `/verify` (the index) labeled "See verified tokens." No coral, no alarm. Calm and helpful.

---

## Interaction Model

**Vault-click animation (GSAP timeline):**
Triggered when the verdict panel enters the viewport (IntersectionObserver with a 0.2 threshold) or on page load if already in view. The GSAP timeline:
1. The shield-seal SVG starts at `opacity: 0, scale: 0.88`. It eases in over 400ms (custom ease-out, no bounce, no overshoot) to `opacity: 1, scale: 1.0`.
2. Each verdict check-line reveals in sequence, staggered 120ms apart, fading and rising `y: 6px` to `y: 0` over 300ms each.
3. On the final check-line, the shield emits a brief warm green-teal glow (a `box-shadow` pulse from `0 0 0 0` to `0 0 32px oklch(0.62 0.085 168 / 0.35)` and back to `0 0 0 0`) over 600ms. This is the "vault door seating" moment.
4. The countdown timer fades in over 250ms after the last check-line.
5. The Etherscan link fades in over 200ms after the countdown.

Entire timeline duration: approximately 1.8 to 2.4 seconds, calm and unhurried.

`prefers-reduced-motion`: the `gsap.matchMedia()` guard renders all elements at their final resolved state immediately, no animation. The same visual result, no motion.

**Countdown timer:**
Real-time tick via client component with `useEffect` + `setInterval(fn, 1000)`. Displays `Xd Xh Xm Xs` in Spline Sans Mono. Cleanup on unmount. Static fallback (formatted unlock date string) during SSR and before hydration.

**Copy address buttons:**
`navigator.clipboard.writeText(address)` on click. On success, replace the copy icon with a check icon and show a "Copied" tooltip (Hanken Grotesk label, panel-light background, 10px radius, positioned above the button) for 1.5 seconds, then restore. On clipboard failure (non-secure context), fallback to a `document.execCommand('copy')` via a hidden textarea. Touch targets are minimum 44x44px.

**Etherscan link:**
Opens in new tab (`target="_blank" rel="noopener noreferrer"`). A small external-link icon (lucide-react `ExternalLink`, 14px) to the right of the label text. No hover animation beyond the default green-teal underline color shift.

**CTA hover-lift:**
`transition: transform 150ms ease-out`. On hover: `translateY(-2px)`. On active/press: `translateY(0)`. No scale pop, no bounce.

---

## Content Requirements

**Token:** SafeVault Protocol, symbol SVLT, ERC-20 on Ethereum mainnet, launched approximately 3 months before the current date (2026-03-14). Total supply: 100,000,000 SVLT.

**Token address (plausible fake):** `0x4a7F3b2c8E1D9f0A6B5c4d3e2f1a0b9c8d7e6f5e` (42 chars, 0x + 40 hex)

**Etherscan link (plausible format):** `https://etherscan.io/token/0x4a7F3b2c8E1D9f0A6B5c4d3e2f1a0b9c8d7e6f5e`

**LP Lock:**
- Locker: UNCX Network
- Lock date: 2026-03-14
- Unlock date: 2027-03-14 (12 months)
- Countdown: live, ticking to 2027-03-14T00:00:00Z
- Amount locked: 48,000,000 SVLT (48% of supply)
- UNCX lock page (plausible): `https://app.uncx.network/services/lock-liquidity/chain/1/address/0x4a7F3b2c8E1D9f0A6B5c4d3e2f1a0b9c8d7e6f5e`

**Owner status:**
- Renounced: yes
- Owner address (null address): `0x0000000000000000000000000000000000000000`
- Displayed in address-pill as `0x0000...0000` with copy button

**Admin functions audit (all 8 absent, all green-teal check):**
1. Mint: "Creates new tokens, increasing supply" - Absent
2. Pause: "Freezes all token transfers" - Absent
3. Blacklist: "Prevents specific wallets from selling" - Absent
4. Fee Change: "Alters buy or sell taxes after launch" - Absent
5. Ownership Transfer: "Reassigns admin rights to a new wallet" - Absent
6. Max Transaction Override: "Removes or raises anti-bot transaction limits" - Absent
7. Hidden Sell Block: "Prevents token holders from selling" - Absent
8. Proxy/Upgrade: "Replaces the contract logic with a new version" - Absent

**Anti-bot log (2 snipers caught):**
Row 1: Wallet `0xB3f7...2Ac1`, Block 19241807, Attempted 50,000 SVLT, Tax Applied 85%, Net Received 7,500 SVLT
Row 2: Wallet `0xF91e...7dB4`, Block 19241807, Attempted 50,000 SVLT, Tax Applied 85%, Net Received 7,500 SVLT

Aggregate: "2 sniper wallets caught at launch. Approximately 85,000 SVLT redirected to real buyers."

**Verdict text (in Petrona, on the dark panel):**
"No Mint Function Detected. Owner Renounced. LP Locked 12 Months."

Sub-line below the verdict in Hanken Grotesk body-lead, warm off-white muted `oklch(0.74 0.015 72)`:
"This token passed all 8 safety checks. Every line of this proof is yours to verify on Etherscan."

**Page title (document):** "SafeVault Protocol (SVLT) - Verified Safe | SafeLaunch"

**Page breadcrumb:** Verification / SafeVault Protocol (SVLT) - warm quiet breadcrumb nav at the top of the content area, above the verdict panel.

---

## Recommended References

The aesthetic register of a premium hardware security device's certification page: think the product documentation for a YubiKey, a Ledger hardware wallet, or a high-end safe manufacturer's certification label. The honest, calm, thorough "this item has been inspected and certified" card of a serious, warm craft operation, the kind of card that ships inside a product from a company that genuinely stands behind their work. Not a bank's legal disclosure, not a government form, not a startup's marketing page. A thoughtful maker's proof of quality.

The feeling is: you receive the product, you open the box, inside is a small warm-toned card with a serial number, a date, and the signatures of the inspectors. You can trace every line of it. You feel better about the thing you just bought. That is the emotional register of this page, translated to the web with warm type, generous space, and a live countdown that proves the lock is real.

---

## Open Questions

None.

**STATUS: CONFIRMED**
