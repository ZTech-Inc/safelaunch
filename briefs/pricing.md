# Shape Brief: Pricing Page (`/pricing`)

**Project:** SafeLaunch by Sentinel Forge
**Route:** `/pricing`
**Theme:** Warm-light (page-light `oklch(0.96 0.012 80)` default; dark-mode fully designed)
**Primary persona:** Priya Anand (first-time meme-token founder, self-selecting a tier without a sales call); Devon Cole (high-value buyer, reading every line)

---

## 1. Purpose

This page closes the sale for a visitor who is already interested. It is not an acquisition page and it does not need to convince someone the service exists. Its job is to help a scared, non-technical founder find the right tier, understand exactly what she is buying, see the full launch checklist before she commits to anything, and click the CTA that routes her to `/start` with her tier pre-selected. A skeptical second-timer like Devon will read every feature row and the FAQ before deciding; the page has to satisfy that scrutiny without burying Priya under jargon.

The page leads with verification and proof value, not with price. Price is the honest answer to "how much does this cost," not the opening argument.

---

## 2. Primary User Action

Click "Start My [Tier Name] Launch" on the chosen tier card. The CTA routes to `/start?tier=basic` (or `standard`, `premium`, `retainer`) and the `/start` intake wizard pre-selects the matching tier. The visitor never has to re-enter what they already chose.

Secondary actions: read the comparison table to confirm a tier choice; download or screenshot the launch checklist; expand a FAQ answer; click "Talk to us about retainer pricing" for the RETAINER section (a lightweight anchor to the footer contact, not a modal or a new page).

---

## 3. Layout Strategy

**Hero strip:** Full-width warm-light strip. Petrona headline, Hanken Grotesk sub-headline, no hero image. No urgency copy. Warm and direct.

**Tier cards (3-across desktop):** BASIC, STANDARD, PREMIUM in a 3-column grid. Cards use the standard card component (panel-light background, 20px radius, Raised shadow). STANDARD is elevated: slightly taller (or carries a top-affixed "Most common choice" badge in a green-teal pill), a green-teal border (`border-2 border-[oklch(0.62_0.085_168)]`), and a very slightly lighter shadow so it sits forward from its siblings. All three cards have identical internal structure so the visual hierarchy is clear without being chaotic.

Desktop: `grid-cols-3`, gap `clamp(1.5rem, 2.4vw, 2.5rem)`. Max content width 1200px centered.

**Mobile card order:** STANDARD first (top), then BASIC, then PREMIUM. Cards stack single-column with full-width layout. The "Most common choice" badge stays on STANDARD.

**RETAINER section:** Full-width below the three-card grid, visually separated by a generous vertical gap (spacing-xl) and a soft warm hairline. The layout is two columns at desktop (description and feature list on the left, recurring price and CTA on the right) and single-column on mobile. Background stays page-light; no dark-panel treatment.

**Comparison table:** Full-width below the tier cards and RETAINER section. Sticky first column (tier names become sticky column headers on scroll, using `position: sticky` on `th` cells). Rows represent individual features; columns are BASIC, STANDARD, PREMIUM (RETAINER is excluded from the comparison table since it is a recurring add-on, not a launch tier). Row hover highlights the full row in a soft warm tint (`oklch(0.93 0.013 80 / 0.5)`) for readability. Horizontal scroll on narrow viewports with the feature-name column sticky at left.

**Launch checklist:** Two-column grid at desktop, single column on mobile, below the comparison table. Each item has a green-teal checkbox SVG icon (custom, not a stock check glyph), a plain-language label in Hanken Grotesk, and a one-line "why this protects you" in ink-light-muted. Spacing between items: spacing-sm.

**"Why not just use a cheaper gig?" section:** Full-width below the checklist, centered text column (max 68ch), three short paragraphs. Plain prose, Hanken Grotesk body, no card or box treatment, just generous vertical padding so it breathes. Petrona title above it.

**FAQ strip:** Five questions in a single column below the "why" section. Each question is a Petrona title (small, 1.3rem); the answer is Hanken Grotesk body. No accordion required (static display is fine; an accordion is acceptable if desired for compactness, but there is no interactive requirement). The strip closes with the same footer contact line as the rest of the site.

---

## 4. Tier Cards: Content

### BASIC "Verified Token" - $200 to $400

**Who this is for:** A founder who needs a clean, source-verified token on ETH, BSC, or Solana, with proof that nothing dangerous was built in. No anti-bot logic, no LP lock service. Good for a low-stakes community token where you mostly want to show your holders that the contract is legitimate.

**Top features (4-6 lines, Hanken Grotesk body):**
- Hardened OpenZeppelin ERC-20 / BEP-20 / SPL template, reviewed and stripped of owner-only mint and honeypot functions
- Source-verified on Etherscan (ETH), BscScan (BSC), or Solscan (SOL) at deployment
- Renounce-ownership option: ownership transferred to the zero address so no one can change the rules after launch
- No-mint / no-honeypot proof page: a public `/verify/[token]` page your community can check
- Supports ETH, BNB Smart Chain, and Solana
- 48-hour delivery from signed scope

**What it protects you from:** Being accused of holding a hidden mint function or a sell-block honeypot that you never knew was in your contract.

**CTA:** "Start My Verified Launch" routes to `/start?tier=basic`

---

### STANDARD "Fair Launch" - $600 to $1,500

**Who this is for:** A founder who wants a clean token AND real bot protection for the first blocks after launch. This is the most common choice because most launches have sniper bots waiting, and without protection real holders lose supply before the market opens. Includes a public LP lock, a live unlock countdown page, and the full launch checklist.

**Most common choice badge:** Green-teal pill (`oklch(0.70 0.06 168)` fill, dark label), pinned above the card or inside the card at the top. Text: "Most common choice."

**Top features (all BASIC features, plus):**
- Anti-bot logic: max-tx per block (caps how much any single wallet can buy in one transaction), cooldown period between buys, and a decaying sniper tax (configurable schedule, e.g. 30% at block 0 decaying to 5% over the first 5 blocks)
- LP lock via UNCX or Team Finance: liquidity locked in a verified locker with a public unlock date, a locker-contract link, and a live countdown on the verify page
- Public unlock countdown page: hosted on `/verify/[token]`, shareable, mobile-legible
- Full launch checklist delivered before and after launch
- 72-hour delivery from signed scope

**What it protects you from:** Sniper bots buying 30 to 50 percent of supply in the first blocks and dumping on your real holders. LP rug accusations because you could theoretically drain the pool at any time.

**CTA:** "Start My Fair Launch" routes to `/start?tier=standard`

---

### PREMIUM "Guarded Launch" - $1,800 to $3,500

**Who this is for:** A founder launching a utility token for a real product, or anyone for whom a failed launch would cause real reputational or financial harm. Adds a basic Slither and Mythril security scan report, a post-launch caught-sniper dashboard, and presale configuration support.

**Top features (all STANDARD features, plus):**
- Basic security scan: Slither (static analysis) and Mythril (symbolic execution) run against the contract; a plain-language scan report included in the delivery package
- Caught-sniper dashboard: a hosted dashboard at `/verify/[token]` showing every flagged wallet from launch, what it tried to buy, what the protection did, and how much supply was protected for real holders
- Presale configuration support: if you are running a presale before the main launch, Sentinel Forge configures the whitelist, the raise cap, and the vesting or cliff parameters alongside the main contract
- 5-day delivery from signed scope

**What it protects you from:** Undiscovered contract vulnerabilities a fast freelancer would miss; not being able to show your community hard evidence that the bots were caught and real holders were protected.

**CTA:** "Start My Guarded Launch" routes to `/start?tier=premium`

---

### RETAINER "Ongoing Protection" - $99 to $199 per month

**Who this is for:** Any founder, at any tier, who wants the verification page to stay live and current, lock status actively monitored, and a monthly report on any sniper activity detected after launch. Most PREMIUM and STANDARD clients add the retainer after their launch.

**Features:**
- Verification page hosting: your `/verify/[token]` page stays live, styled, and up to date (explorer links, lock status, unlock countdown ticking)
- Lock-status monitoring: if the LP lock is approaching unlock or if any anomaly is detected on the locker contract, Sentinel Forge alerts you before your community notices
- Monthly sniper report: a plain-language summary of any flagged wallet activity observed since the last report
- Chain explorer link maintenance: Etherscan, BscScan, and Solscan explorer links kept current and verified

**Pricing note:** $99 per month for BASIC-tier clients (verify page + link maintenance only); $149 per month for STANDARD-tier (adds lock monitoring); $199 per month for PREMIUM-tier (adds the monthly sniper report).

**Layout:** Description and feature list left-column; recurring price and CTA right-column at desktop. Right column shows the price range `$99 - $199 / mo` in Petrona title type, a note "pricing by tier, no surprises," and a ghost-style CTA "Talk to us about retainer pricing" anchored to the footer contact.

---

## 5. Feature Comparison Table

Full-width, below the RETAINER section. Columns: BASIC, STANDARD, PREMIUM. Rows are features. Checkmarks use the green-teal SVG check icon; X marks use a soft ink-muted X icon (not coral, because a missing feature is not a danger). Row labels in Hanken Grotesk body; column headers in Petrona title with the tier price range below in ink-light-muted.

| Feature | BASIC | STANDARD | PREMIUM |
|---|---|---|---|
| Hardened OpenZeppelin template | Check | Check | Check |
| ETH, BSC, and Solana support | Check | Check | Check |
| Source-verified on chain explorer | Check | Check | Check |
| Renounce-ownership option | Check | Check | Check |
| No-mint and no-honeypot proof page | Check | Check | Check |
| Max-tx per block anti-bot cap | X | Check | Check |
| Cooldown period between buys | X | Check | Check |
| Decaying sniper tax (configurable) | X | Check | Check |
| LP lock via UNCX or Team Finance | X | Check | Check |
| Public unlock countdown page | X | Check | Check |
| Basic Slither and Mythril security scan | X | X | Check |
| Caught-sniper dashboard (post-launch) | X | X | Check |
| Presale configuration support | X | X | Check |
| Delivery time | 48 hours | 72 hours | 5 days |
| Add-on: Ongoing retainer available | Check | Check | Check |

**Mobile treatment:** Horizontal scroll with the feature-name column sticky at left (`position: sticky; left: 0; background: page-light`). Alternatively, on very narrow viewports (below 540px), collapse the table into three separate card-per-tier accordion rows showing only that tier's features.

**Sticky header row behavior:** As the user scrolls down through the table, the `thead` row with column names and prices becomes sticky (`position: sticky; top: 0; z-index: 10; background: page-light`). This ensures the visitor always knows which column they are reading.

---

## 6. Launch Checklist

Positioned below the comparison table. Section headline in Petrona: "Every launch goes through the same checklist." Sub-headline in Hanken Grotesk body-lead: "You see this before you pay. These are the exact steps Sentinel Forge completes on your launch."

Two-column grid at desktop (CSS grid, `grid-cols-2`, gap `spacing-sm`), single column on mobile.

Each item:
- Green-teal SVG checkbox icon (16 by 16px, filled, custom not stock)
- Item label in Hanken Grotesk 600 (semi-bold)
- One-line "why this protects you" in Hanken Grotesk 400, ink-light-muted

**Items (10 total, in launch order):**

1. **Template hardened and reviewed.** Owner-only mint functions, honeypot sell-blocks, and other dangerous patterns removed before a line of custom code is written.

2. **Source verified on the chain explorer.** The deployed contract's bytecode is matched to the Solidity source code on Etherscan, BscScan, or Solscan, so any holder can read exactly what was deployed.

3. **Ownership renounced or time-locked.** The owner address is transferred to the zero address (or set on a timelock), so nobody, not even the founder, can change the supply or the tax rules after launch.

4. **Mint function confirmed absent.** The absence of any mint function is confirmed and documented in the no-mint proof page so your community has a direct answer to the question, not just your word for it.

5. **Anti-bot parameters configured (STANDARD and above).** Max-tx per block, cooldown period, and the decaying sniper tax schedule are set and tested on a fork before mainnet deployment.

6. **LP locked via verified locker.** Liquidity is deposited into UNCX or Team Finance under a verified locker contract, with the lock amount, the percent of supply, and the unlock date recorded on-chain.

7. **Unlock date set and publicly visible.** The unlock date is in the locker contract and displayed with a live countdown on your public verify page, so holders can see it themselves without asking you.

8. **Verification page published and shared.** Your `/verify/[token]` page is live, tested on mobile, and ready to share into your community chat before the launch announcement goes out.

9. **Launch checklist reviewed with founder.** Sasha (launch-ops) walks through every completed step with you before the public launch, so you can answer your community's questions confidently.

10. **Lock-status monitoring on (RETAINER).** For retainer clients, automated monitoring begins at launch and continues monthly, with an alert if anything on the locker or the contract changes unexpectedly.

**Static display note:** The checklist is static on this page (not interactive, not a wizard). It is a visual plan the founder can read and screenshot before paying. On the `/verify/[token]` page the same items appear in a live "completed" state specific to that token.

---

## 7. "Why Not Just Use a Cheaper Gig?" Section

Section headline in Petrona: "Why not just use a cheaper gig?"

Three short paragraphs in Hanken Grotesk body, max-width 68ch, centered column, generous vertical padding.

**Paragraph 1 (the problem with cheap freelancers):**
A $50 token gig on a freelance marketplace delivers a contract. What it almost never delivers is a contract you can prove is safe, deployed in a way that your community can independently verify, with source code publicly matched to the bytecode, ownership actually renounced, and an auditable LP lock. Most cheap contracts ship with default OpenZeppelin templates, sometimes with small modifications the founder never notices and the community later finds. The question is not whether a cheap gig can write Solidity. The question is whether you will be able to hand your community a page that answers every trust question before they have to ask it.

**Paragraph 2 (the sniper bot problem cheap gigs ignore):**
The second thing cheap gigs almost universally skip is sniper protection. On most launches with no bot protection, a cluster of bots hits the first one to five blocks and takes a significant share of the supply before any real buyer gets a trade through. The result is a supply concentration that dumps on your real holders within minutes. That outcome is not a scam. It is just what happens when you launch without preparation. Sentinel Forge's anti-bot configuration (max-tx, cooldown, and a decaying sniper tax) makes that scenario technically difficult rather than accidentally easy.

**Paragraph 3 (the value of proof):**
The real difference is the verify page and the checklist. If something goes wrong and your community accuses you, the question they are actually asking is, "Can you show me proof that you did not do this on purpose?" A verify page with a working explorer link, a confirmed renounced owner address, a confirmed absent mint function, and a live LP lock countdown is that proof. A screenshot of your contract is not. Sentinel Forge builds the page that makes that proof legible to someone who is checking it at midnight on their phone and is not an engineer.

---

## 8. FAQ Strip

Section headline in Petrona: "Common questions."

Five questions, each with a Petrona title (small, ~1.3rem) and a Hanken Grotesk body answer. Static display (no accordion required; accordion is acceptable).

**Q1: How long does it take?**
BASIC launches are delivered within 48 hours of a signed scope and deposit. STANDARD is 72 hours. PREMIUM is 5 days, which includes time for the Slither and Mythril scan and review of the results with you. Timelines begin from when you submit your intake form and confirm the deposit, not from when you first contact us. If you have a hard launch date, mention it in the intake form and we will tell you honestly whether it is achievable.

**Q2: Which chains do you support?**
Ethereum mainnet, BNB Smart Chain mainnet, and Solana mainnet. Testnets (Sepolia, BSC Testnet, Solana Devnet) are included at no extra cost for testing before the mainnet launch. If you are targeting a chain not on this list, reach out using the contact at the bottom of the page and we will tell you whether we can scope it.

**Q3: Can I upgrade tiers after my launch?**
Yes, with some limitations. You can add the RETAINER at any time after a BASIC, STANDARD, or PREMIUM launch. You can upgrade from BASIC to STANDARD after launch if you want to add anti-bot logic to an already-deployed contract, but this requires a new deployment (the existing contract cannot be modified). PREMIUM features like the security scan and the caught-sniper dashboard can be added to an existing STANDARD launch as a scoped add-on. If you are unsure which tier to start with, the intake form has a question about this and we will give you a direct recommendation.

**Q4: Do you offer a refund if I change my mind?**
If you cancel before work begins (before we start the contract build), we refund the deposit in full. Once work has started, we refund the unused portion based on the work completed at the point of cancellation. We will tell you exactly where we are in the process so you can make an informed decision. We do not offer a refund after the contract is deployed and source-verified, because that work is completed and on-chain. If you are unhappy with the result for any reason, talk to us before the deployment step and we will sort it out.

**Q5: Do you hold any tokens or take a percent of supply?**
No. We never hold tokens from a client launch and we never take a percent of supply, a fee token, or any position in the project. Our only compensation is the flat service fee. This policy exists because any token allocation we held would be a conflict of interest, and a conflict of interest is the opposite of a verification service people can trust. The contract is yours, the supply is yours, and we never touch it.

---

## 9. Key States

**State 1: Default (desktop).** All three tier cards visible in a row, STANDARD slightly elevated with badge. Comparison table, checklist, "why not" section, and FAQ below in order. RETAINER section between the cards and the comparison table.

**State 2: Mobile (375px).** Cards stacked single-column, STANDARD first. RETAINER full-width below. Comparison table horizontally scrollable with feature column sticky at left. Checklist single-column. "Why not" and FAQ single-column.

**State 3: Comparison table scroll.** `thead` becomes sticky at top (`position: sticky; top: 0`). The feature column remains the leftmost sticky column on horizontal scroll.

**State 4: CTA clicked.** No modal, no overlay. Navigation routes to `/start?tier=[slug]`. The `/start` page reads the `tier` query param and pre-selects the matching step.

---

## 10. Component Notes

**Typography:** Tier names (BASIC, STANDARD, PREMIUM, RETAINER) in Petrona title. Price ranges in Petrona display (smaller, ~1.6 to 1.9rem). Feature list items in Hanken Grotesk body. Table labels in Hanken Grotesk body; column tier headers in Petrona title. Section headlines in Petrona headline. Prose paragraphs and FAQ answers in Hanken Grotesk body. Label-size eyebrow text (e.g. "Most common choice") in Hanken Grotesk label.

**Colors:** Page background `page-light`. Cards `panel-light` with `Raised` shadow. STANDARD card border `oklch(0.62 0.085 168)` (protective green). Checkmarks in comparison table and checklist: `primary-green` (or `primary-green-deep` for contrast on light). X marks: `ink-light-muted`. CTA buttons: pill, `primary-green-deep` fill, `cream-text` label. STANDARD CTA may use `honey` fill as the elevated secondary treatment (honey fill, dark label) to distinguish it. Tier badge: `primary-green-soft` fill, dark label. No coral anywhere on this page (no danger states).

**Spacing:** Section-to-section spacing `spacing-xl` or `spacing-2xl`. Internal card padding `clamp(1.5rem, 2.4vw, 2.5rem)`. Checklist item gap `spacing-sm`. FAQ gap `spacing-md` between questions.

**Motion:** No required signature animation on this page. Standard soft reveal on scroll-enter (opacity 0 to 1, translateY 12px to 0, 300 to 400ms ease-out, stagger 60ms between cards). Table row hover highlight: 120ms background ease-in-out. Button hover: 150ms color ease. The vault-click animation belongs on `/verify/[token]`, not here; keep this page calm and still.

**No em dashes anywhere.** Use commas, semicolons, colons, or short parenthetical asides.

---

**STATUS: CONFIRMED**
