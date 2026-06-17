# Shape Brief: /how-it-works

**Client:** Sentinel Forge  
**Product:** SafeLaunch  
**Route:** `/how-it-works`  
**Page title:** How Safe Launch Works  
**Primary personas:** Devon Cole (high-value, technical-adjacent buyer), Priya's advisor / the skeptical friend the founder brings in  
**Theme:** Warm-light default (oklch(0.96 0.012 80) page background, reading surface)

---

## Feature Summary

This is the depth page for skeptical-but-interested visitors: Devon the developer-friend who reads contracts on Etherscan, or Priya the accountant-advisor who wants to understand the process before giving a recommendation. Neither is a Solidity developer. Both are smart adults who will leave the moment they smell vague promises or jargon without explanation.

The page walks through four phases of the SafeLaunch process, each treated as a discrete section with a real heading, substantive prose, and an SVG process diagram:

1. **Contract architecture.** What the hardened OpenZeppelin-based ERC-20 / BEP-20 / SPL template is, why the dangerous functions were never written in the first place (no `mint()`, no `setMaxTx(0)` honeypot switch, no owner-only sell-block), what renouncing ownership means in plain English, and how the template is reviewed and tested before deployment using Foundry.

2. **Anti-bot logic.** The three-layer protection: per-block `maxTransactionAmount` that caps how much any one wallet can buy in a single block, a per-wallet `cooldownSeconds` that enforces a wait between purchases, and a decaying sniper tax that starts at 30 percent at block zero and falls to 0 percent (or the founder's configured base rate) over the first 5 blocks, making it economically unviable for bots to front-run the launch.

3. **LP lock via UNCX or Team Finance.** How liquidity is locked in a trusted third-party locker immediately after the initial pool is seeded, the minimum lock durations per tier, what the public unlock date means for the community, and how the locker contract prevents the founder from pulling liquidity even if they wanted to.

4. **Source verification on Etherscan / BscScan / Solscan.** Why source verification matters (an unverified contract is a black box; a verified one can be read by anyone), how Sentinel Forge verifies the source as part of the delivery, and how the public verification page they ship with every launch lets Marcus-style skeptics confirm every check themselves.

This is a warm-light, reading-first surface. The mood is a calm expert walking you through the proof in good light, the way a good engineer might open a laptop and show you the code before you write a check. It is not a sales page. It earns trust by being specific and concrete.

---

## Primary User Action

Understand the four-phase technical process well enough to feel confident that "safe launch" is a real engineering discipline, not a marketing claim, and then proceed to `/pricing` to choose a tier, or return to Home to share the site with a founder.

Secondary action: share a specific section anchor link with a founder or community member who wants to understand one piece of the process (e.g. "here is how the anti-bot tax works").

---

## Design Direction

**Theme:** Warm-light. Page background: `oklch(0.96 0.012 80)` (warm clay-cream, never pure white). Cards and section panels lift to `oklch(0.985 0.008 85)`. All borders use `oklch(0.89 0.012 78)`. Body text in `oklch(0.26 0.018 60)` warm-near-black; muted text `oklch(0.46 0.016 64)`.

**Typography:**
- Section headings (Phase 1 through 4 titles): Petrona 600, `clamp(1.9rem, 3.4vw, 3rem)`, line-height 1.12. Ink-light on warm-cream, clean and considered.
- Step number labels (the "01", "02", "03", "04" eyebrows above each section heading): Hanken Grotesk 600, 0.8125rem, letter-spacing 0.04em, honey-deep color `oklch(0.62 0.12 70)`. Amber on cream reads as warm and purposeful, not decorative.
- Body prose: Hanken Grotesk 400, `clamp(1.0625rem, 1.1vw, 1.1875rem)`, line-height 1.65, measure capped at ~68ch per paragraph column. This is a reading page; generous leading matters.
- Solidity function names, parameter names, and any on-chain values inline in prose: Spline Sans Mono 500, `0.9375rem`, displayed as inline `<code>` elements inside `oklch(0.93 0.013 80)` sunken pills with 10px radius. They stand out as literal and inspectable, not as decoration.
- FAQ headings: Petrona 600, `clamp(1.3rem, 1.8vw, 1.6rem)`, the title style.

**Accents:**
- Step number circles (the large amber number medallions in each section): honey `oklch(0.78 0.115 75)` fill, ink-dark number, 28px radius (the hero radius), substantial and warm.
- SVG diagrams: all lines, nodes, and shapes in the warm palette. Process arrows in ink-light-muted; confirmed states in protective-green-soft; labels in Hanken Grotesk; no cold greys or pure black strokes.
- CTA strip at the bottom: primary pill button in protective-green-deep `oklch(0.48 0.075 168)` with cream-text label, hover warms to `oklch(0.62 0.085 168)`.

**Layout feel:** editorial, not templated. Sections feel like composed pages in a well-made book, not three-up feature cards. The alternating prose-left / diagram-right and diagram-left / prose-right rhythm keeps the reading experience from becoming monotonous and makes the diagrams feel integrated rather than decorative.

---

## Scope

**Included:**
- A page hero with a plain-English positioning sentence and one short orientation paragraph (what the page covers and who it is for)
- Four phase sections, each with: a honey amber step number, a Petrona section heading, 2 to 3 paragraphs of prose, and one SVG process diagram
- A "What's in the template" technical specification accordion (8 to 10 disclosure items covering the specific protections baked into the contract)
- A mini FAQ accordion (8 questions from the perspective of a skeptical advisor or community member)
- A bottom CTA strip linking to `/pricing`

**Not included on this page:**
- Pricing tables (those belong on `/pricing`)
- Testimonials (those belong on Home and `/about`)
- The interactive anti-bot demo (that is `/demo`); this page uses a static SVG diagram of the tax curve, not the live simulation
- The live token verification surface (that is `/verify`)

---

## Layout Strategy

**Wide (1200px and above):**
- Outer container: max-width 1200px, centered, with generous side padding (the `xl` spacing token, `clamp(4rem, 7vw, 7rem)`)
- Phase sections alternate between two column arrangements on a 12-column grid:
  - Phase 1 and 3: prose in a left 7-column block, diagram in a right 5-column block
  - Phase 2 and 4: diagram in a left 5-column block, prose in a right 7-column block
- Prose column inner max-width ~680px to maintain comfortable reading measure; diagrams fill their column
- Technical spec accordion: full-width below the four phase sections, two-column open layout for wider viewports
- FAQ accordion: centered, max-width ~800px, generous typography
- CTA strip: full-bleed warm panel, centered content

**Mid (768px to 1199px):**
- Column splits compress; prose remains left or right but at roughly equal widths
- Diagram moves below the prose block for phases where the split would be too narrow to read comfortably (roughly below 900px)
- Accordion columns collapse to single column

**Narrow (below 768px):**
- Single column throughout; diagrams full width with `width: 100%`, `height: auto`
- Section headings become scroll targets (sticky behavior at narrow is optional and only enabled if navigation warrants it; default is non-sticky to preserve reading flow on a page without a right-hand nav)
- Step number medallions reduce to a smaller but still readable size (min 40px diameter)
- All touch targets at least 44 by 44px for accordion triggers

---

## Key States

1. **Default:** All phase sections visible and fully readable. Accordion items (both spec and FAQ) closed, showing only the trigger heading and a right-pointing chevron icon. The chevron is ink-light-muted at rest.

2. **Accordion item open:** The disclosure panel height reveals smoothly via `grid-template-rows: 0fr` to `1fr` transition (250ms, ease-out, no layout jump). The chevron rotates 90 degrees to point down. The open item's border shifts from `border-light` to `oklch(0.62 0.085 168)` protective-green at low opacity to signal active state without aggression. Only one item needs to be open at a time per accordion group, though multiple open items are acceptable if the design chooses not to enforce mutual exclusion (FAQ items may all stay open if the visitor wants to read all answers).

3. **Mobile single-column:** Diagrams are SVG with `viewBox` set to render cleanly at 320px minimum width. No horizontal scrolling. Prose reflows naturally. Step number medallions sit above the heading rather than in the margin.

4. **Anchor-linked section:** If a visitor arrives via a deep link to a phase section (e.g. `#anti-bot-logic`), the section heading is the scroll target. A brief, soft background warm-pulse (using the honey color at very low opacity, fading in 200ms and out 600ms) can optionally highlight the section heading on arrival so the visitor knows where they landed.

5. **Hover on CTA:** The primary pill button lifts gently with a warm shadow increase (resting-soft to raised shadow, 150ms) and color shifts from green-deep to protective-green. No scale jump, no bounce.

---

## Interaction Model

**Accordion FAQ and spec panels:**
- Trigger: click or keyboard Enter/Space on the heading row
- Animation: `grid-template-rows` transition (0fr to 1fr) with a 250ms ease-out curve. This avoids layout jank from `max-height` approaches and requires an inner wrapper `div` with `overflow: hidden` inside the grid row
- Chevron: rotates via `transform: rotate(90deg)` on the heading's icon element, same 250ms transition
- Focus: warm green-teal focus ring (`oklch(0.62 0.085 168 / 0.45)` box-shadow at 3px) on the trigger element; keyboard-navigable in source order
- `aria-expanded` on the trigger, `aria-hidden` on the content panel when closed; associate via `aria-controls` / `id`

**SVG diagrams:**
- Static (no animation on this page); scale-to-fit responsive with `width="100%" height="auto"` and a fixed `viewBox`
- No click or hover interactions; they are explanatory illustrations, not interactive widgets
- Each diagram includes `<title>` and `<desc>` elements for screen-reader accessibility
- Inline SVG preferred over `<img>` so the warm-palette strokes and fills can pick up CSS custom properties if needed; alternatively, the SVG tokens are baked in at build time matching the design system values

**Section headings as scroll targets:**
- Each phase section heading (`<h2>`) has a stable `id` attribute (`contract-architecture`, `anti-bot-logic`, `lp-lock`, `source-verification`)
- These are linked from the Home page's "How It Works" strip so deep-linking works; the page's own nav or a sticky progress indicator is out of scope for this brief
- Smooth scrolling via CSS `scroll-behavior: smooth` on the root; no JavaScript required for this basic case

**CTA strip:**
- Single primary pill button ("See pricing and choose your tier") routes to `/pricing`
- Hover: color shift + shadow increase over 150ms ease-out
- Focus: warm green-teal ring

**`prefers-reduced-motion`:**
- Accordion transitions: render content immediately to open/closed state, no height animation
- Anchor-pulse on arrival: suppress entirely
- All else: static

---

## Content Requirements

### Page hero

**Eyebrow label:** "The Process"  
**Heading:** "Safe is not a claim. It is a construction."  
**Orientation paragraph (1 short paragraph):** Explains in plain English that this page walks through the four things Sentinel Forge does to a token contract and a launch process to make it independently verifiable. Written for a smart non-technical person and a technical-adjacent advisor equally. Ends with a natural handoff ("Here is each one, in order, with the specifics.").

---

### Phase 1: Contract Architecture

**Step number:** 01  
**Section heading:** "A template where the dangerous parts were never built in"  
**Anchor id:** `contract-architecture`  
**Diagram:** An SVG showing the contract construction: a central "SafeLaunch Template" node connecting outward to labeled features (OpenZeppelin ERC-20 base, `onlyOwner` modifier on administrative functions, ownership renounce option, no `mint()` function, no `setMaxTx(0)` honeypot, no sell-block). Use a spoke-and-hub layout with warm-palette fills. Nodes are rounded rectangles (16px radius). Confirmed features have the protective-green-soft fill and a small check shape; the "absent" dangerous functions are shown crossed out in ink-light-muted.

**Prose (3 paragraphs):**

Paragraph 1: The contract Sentinel Forge deploys is not written from scratch for each client. It starts from a hardened, reviewed template built on OpenZeppelin's ERC-20 (or BEP-20 on BNB Smart Chain, or SPL on Solana) standard, the same battle-tested base that most legitimate tokens use. But the template is not the standard base with extras layered on; it is the standard base with the dangerous extras deliberately removed. There is no `mint()` function, which means nobody, including the founder, can ever create more tokens after deployment. There is no `setMaxTx(0)` function, which is the mechanism cheap freelancers sometimes leave in that lets an owner freeze all selling. There is no owner-controlled sell-block. The dangerous capabilities are absent because they were never written.

Paragraph 2: The remaining administrative functions (configuring the anti-bot parameters and, once launch is stable, renouncing ownership) are protected by OpenZeppelin's `Ownable` modifier, meaning only the contract owner can call them before renouncement, and nobody can call them afterward. Renouncing ownership is the act of calling `renounceOwnership()`, which sets the owner address to the zero address (`0x0000000000000000000000000000000000000000`). After that point the contract runs itself: no wallet, including the founder's, can change the supply, the tax, the max-transaction limit, or any other parameter. The contract is read-only from the outside, exactly the way a community needs it to be.

Paragraph 3: Before deployment, the template goes through Sentinel Forge's Foundry test suite: a set of automated tests that verify the absence of mint functions, the behavior of each protection, and the renouncement flow. The PREMIUM tier includes a basic external security review of the configured contract on top of the internal tests. The result is a contract you can hand to a skeptical engineer and say "read it"; the source will be public on Etherscan, BscScan, or Solscan, and it will say exactly what we say it says.

---

### Phase 2: Anti-Bot Logic

**Step number:** 02  
**Section heading:** "Three layers that make sniper bots unprofitable"  
**Anchor id:** `anti-bot-logic`  
**Diagram:** An SVG showing the decaying sniper tax curve over 5 blocks. X-axis: block number (0 through 5+). Y-axis: effective tax rate (0% to 35%). A smooth curve line descends from 30% at block 0 to 0% (or configured base rate) at block 5. Two zones: a coral-shaded region above the curve labeled "Sniper zone (economically unviable)" and a green-shaded region below labeled "Normal trading range." Data points at each block. The curve uses the protective-green stroke color for the line itself; axes and labels in ink-light-muted; zone fills at low opacity (15 to 20%). Below the curve, a small three-row legend showing `maxTransactionAmount`, `cooldownSeconds`, and `decaying tax` with short one-line descriptions.

**Prose (3 paragraphs):**

Paragraph 1: When a token launches, sniper bots monitor the mempool for the liquidity-add transaction and attempt to buy large quantities in the same block or the very next one, before real holders can react. If unchecked, they can capture 20 to 40 percent of the circulating supply before the first organic buyer gets a transaction confirmed, then dump on those buyers seconds later. The result is a price chart that spikes and immediately collapses, real holders holding bags, and a project that effectively dies on launch day. The founder did nothing wrong; the protection was simply missing.

Paragraph 2: The SafeLaunch template applies three layers simultaneously. First, `maxTransactionAmount`: a per-transaction cap that limits how much of the supply any single wallet can buy in one block (configured per launch, typically 0.5 to 1 percent of supply for STANDARD and PREMIUM tiers). A sniper can still buy, but they cannot take a whale position in a single transaction. Second, `cooldownSeconds`: a per-wallet timer that enforces a minimum wait between successive purchases from the same address. A bot running rapid sequential buys across the first seconds of a launch will find each transaction after the first rejected until the cooldown expires, slowing their accumulation to the same pace as a human buyer. Third, the decaying sniper tax: every buy in the first 5 blocks after launch is taxed at a rate that starts at 30 percent and falls by 6 percentage points per block, reaching zero (or the founder's configured base rate) by block 5. A sniper who buys in block zero pays a 30 percent tax on that purchase, making the economics deeply unfavorable. By block 3 or 4, the tax is low enough that it no longer punishes a slow human buyer who is simply late to the launch.

Paragraph 3: These three layers work together, not independently. A determined bot that is willing to pay the tax is still capped by `maxTransactionAmount`, and if it tries to spread buys across multiple transactions it hits `cooldownSeconds`. The combination means a sniper's effective maximum position in the first 5 blocks is small, expensive, and slow. Real holders who discover the token in the first minutes of trading are unaffected by block 5 or 6. The anti-bot parameters are configured as part of the SafeLaunch setup and are visible in the published contract source and on the verification page; there is no hidden override, and they cannot be changed after ownership is renounced.

---

### Phase 3: LP Lock via UNCX and Team Finance

**Step number:** 03  
**Section heading:** "Liquidity your community can verify is locked"  
**Anchor id:** `lp-lock`  
**Diagram:** An SVG showing a timeline and flow. Left node: "Founder seeds LP pool" (a rounded rect with a pool icon). Arrow to center: "LP tokens sent to locker contract" (UNCX or Team Finance logo placeholder as a rounded rect labeled "UNCX / Team Finance locker"). Arrow to right: "Unlock date (public, countdown live)" with a calendar/clock icon. Below the timeline: two labels, one pointing to the locker node ("Locker contract address is public; anyone can verify") and one pointing to the unlock date ("Minimum lock duration: 6 months STANDARD, 12 months PREMIUM"). Use warm-palette fills; the lock step gets a protective-green-soft background to signal security; the timeline arrow is ink-light-muted.

**Prose (2 paragraphs):**

Paragraph 1: A "liquidity pool" is the reserve of tokens and paired currency (ETH, BNB, or SOL) that makes trading possible. When a founder locks liquidity, they are sending the LP tokens that represent ownership of that reserve into a third-party locker contract, UNCX Network or Team Finance, both established, audited platforms that are independent of Sentinel Forge and independent of the founder. Once locked, neither the founder nor Sentinel Forge can withdraw the liquidity before the unlock date. The locker contract is deployed on the same chain as the token; its address is public; anyone can inspect it on the same block explorer where the token source is verified. The unlock date and locked amount are visible without trusting anyone's word.

Paragraph 2: Sentinel Forge sets the minimum lock duration based on the tier: 6 months for STANDARD Fair Launch, 12 months for PREMIUM Guarded Launch. The unlock date is configured before locking and cannot be shortened afterward; it can only be extended. The LP lock details, the locker provider, the locked LP token amount, the percentage of total supply it represents, and the exact unlock date with a live ticking countdown, appear on the verification page that Sentinel Forge publishes with every launch. When Priya shares that page in her Discord, her community can click through to the locker contract directly and confirm the details themselves. This is what turns "the liquidity is locked" from a claim into a fact.

---

### Phase 4: Source Verification on Etherscan, BscScan, and Solscan

**Step number:** 04  
**Section heading:** "A contract anyone can read"  
**Anchor id:** `source-verification`  
**Diagram:** An SVG showing three steps: (1) a node labeled "Contract deployed" with a plausible checksummed address in Spline Sans Mono in a sunken address pill; (2) an arrow labeled "Source submitted to explorer"; (3) a final node labeled "Verified: source matches bytecode" with a green-soft fill and a check mark. Below, a secondary path shows a community member icon following an arrow to the explorer node, with the label "Anyone can read the source." Use ink-light-muted for unverified states; protective-green-soft for the verified state. The address pill uses `panel-light-sunken` fill and 10px radius.

**Prose (2 paragraphs):**

Paragraph 1: When a contract is deployed to Ethereum, BNB Smart Chain, or Solana, the blockchain stores the compiled bytecode. Bytecode is not readable by humans. Source verification is the process of submitting the original Solidity (or Rust, for SPL) source code to the block explorer, Etherscan, BscScan, or Solscan, which compiles it and confirms that the result matches the deployed bytecode exactly. Once verified, the explorer displays the human-readable source under a "Contract" tab with a green checkmark, and anyone can read every function, every modifier, and every parameter in plain Solidity. An unverified contract is a black box; a verified one is an open book.

Paragraph 2: Source verification is a non-optional step in the SafeLaunch process for every tier. After deployment and anti-bot configuration, Sentinel Forge submits the source, confirms the green checkmark on the explorer, and includes a working deep link to the verified source in the delivery. The verification page published with the launch surfaces this as one of the primary checks: "Source verified on Etherscan" with a direct link to the contract's Code tab. A skeptical community member like Marcus does not have to take anyone's word for it; he clicks the link, reads the contract, and confirms for himself that there is no `mint()`, no hidden backdoor, and that the `maxTransactionAmount` and `cooldownSeconds` values match what the founder told him. That is the whole point: the proof is there, it is real, and it is inspectable.

---

### Technical Specification Accordion

**Heading:** "What is in the template"  
**Subhead (small body text):** "The specific protections built into every SafeLaunch contract, with the exact parameter names for advisors who want to look them up in the verified source."

**Accordion items (9 items):**

1. **OpenZeppelin ERC-20 base**  
   The token inherits from OpenZeppelin's `ERC20` contract (v5.x), the most widely reviewed ERC-20 implementation in use. The full inheritance chain is visible in the verified source. No custom transfer logic overrides the base without explicit modifiers; the base behavior is preserved.

2. **No `mint()` function**  
   The template does not include any function that creates new tokens after deployment. The initial supply is minted once in the constructor and distributed to the configured recipient addresses. There is no `mint()`, `mintTo()`, `_mintExtra()`, or equivalent function in the contract. The absence of a mint function is visible in the verified source and is checked as part of the verification page output.

3. **No `setMaxTx(0)` honeypot mechanism**  
   Some contracts include an `setMaxWalletSize()` or `setMaxTx()` function that an owner can call to set the maximum transaction amount to zero, effectively freezing all trading. The SafeLaunch template does not include this function. The `maxTransactionAmount` parameter is set at launch and is reduced toward zero only as part of the anti-bot cooldown schedule; it cannot be set to zero by an owner after renouncement.

4. **`onlyOwner` modifier on administrative functions**  
   The functions that can change contract state before renouncement (`setMaxTransactionAmount`, `setCooldownSeconds`, `renounceOwnership`) are protected by OpenZeppelin's `Ownable` `onlyOwner` modifier. Only the wallet that deployed the contract can call them. After `renounceOwnership()` is called, no wallet can call them.

5. **`renounceOwnership()` built in**  
   The template includes OpenZeppelin's standard `renounceOwnership()` function. Calling it sets `_owner` to the zero address (`0x0000000000000000000000000000000000000000`). After this call, no wallet can call any `onlyOwner` function. The renouncement transaction is on-chain and is shown on the verification page with a link to the explorer transaction.

6. **`maxTransactionAmount`: per-block buy cap**  
   Configured at launch as a percentage of total supply (typically 0.5 to 1 percent for STANDARD and PREMIUM). Stored as an absolute token amount in the contract. Any single buy transaction that exceeds this amount is reverted. The parameter is visible in the verified source and on the verification page.

7. **`cooldownSeconds`: per-wallet buy interval**  
   A minimum number of seconds that must pass between successive buy transactions from the same wallet address. Configured at launch (typically 15 to 30 seconds for STANDARD and PREMIUM). Enforced by storing the last-buy timestamp per address and reverting transactions that arrive before the cooldown expires. This parameter is visible in the verified source.

8. **Decaying sniper tax: block-by-block schedule**  
   Applied to buy transactions in the first 5 blocks after launch. Schedule: block 0 = 30 percent, block 1 = 24 percent, block 2 = 18 percent, block 3 = 12 percent, block 4 = 6 percent, block 5 and beyond = configured base rate (0 percent for most launches). The block number at launch is stored in the contract; the effective tax for any given buy is calculated from the current block minus the launch block. Event emissions (`TaxApplied(address buyer, uint256 block, uint256 taxRate)`) are on-chain and inspectable.

9. **Event emissions for all state changes**  
   Every significant action emits a named event: `MaxTransactionAmountUpdated`, `CooldownUpdated`, `TaxApplied`, `OwnershipTransferred` (from OpenZeppelin). These events are visible in the transaction logs on the block explorer and provide a complete, on-chain audit trail of every action taken on the contract.

10. **Chain support: Ethereum, BNB Smart Chain, Solana**  
    The ERC-20 template deploys to Ethereum Mainnet (verified on Etherscan) and BNB Smart Chain (verified on BscScan). The SPL token variant deploys to Solana Mainnet (verified on Solscan) and is handled separately by Dorin Crandall's Rust-based pipeline. Chain selection is one of the first questions in the intake flow.

---

### FAQ Accordion

**Heading:** "Questions from advisors and community members"  
**Subhead:** "The questions Devon asks before recommending us. Answered plainly."

**8 FAQ items:**

1. **"Can someone add a mint function to the contract later?"**  
   No. Solidity contracts are immutable after deployment; you cannot add or remove functions from a deployed contract. The absence of a `mint()` function is permanent from the moment the contract is deployed. After ownership is renounced, there is no mechanism by which anyone, including Sentinel Forge, can modify the contract's code or add new functions. What is deployed is what it is, forever.

2. **"What if the LP lock provider (UNCX or Team Finance) goes down or is hacked?"**  
   The LP tokens are held by the locker's smart contract on-chain, not by UNCX or Team Finance as a company. If the company ceased to exist, the on-chain contract would still hold the tokens according to its programmed rules. UNCX and Team Finance are both established, independently audited platforms with substantial locked value; their locker contracts have been in production for years. Sentinel Forge uses them because they are the industry standard for this use case, not because they are a guarantor we vouch for. The locker contract address is always disclosed in the verification page so community members can monitor it independently.

3. **"Is the source code really public, or do you just say it is?"**  
   The "verified" source on Etherscan, BscScan, or Solscan is not a document we upload separately; it is a confirmation from the block explorer that the Solidity source we submitted compiles to exactly the same bytecode that is deployed at the contract address. If the source did not match the deployed code, the explorer would not show the green checkmark. Every verification page we publish includes a direct deep link to the explorer's Code tab for the contract, where the source is displayed. There is no barrier to reading it; it requires no account, no permission, and no trust in us.

4. **"Can the founder rug-pull the liquidity even after the LP is locked?"**  
   No, not during the lock period. The LP tokens that represent ownership of the liquidity pool are in the locker contract's custody, not the founder's wallet. The founder's wallet does not have the ability to withdraw them before the unlock date. After the unlock date, the founder can withdraw the LP tokens (this is by design; a permanent lock is not necessary or standard) and could in principle remove liquidity. This is why the lock duration matters: 6 to 12 months gives the community time to establish real trading activity and for the token to trade on its own merits. The unlock date is always visible and public.

5. **"What happens to the anti-bot parameters after the launch period?"**  
   Once the sniper tax has decayed to zero and the launch is stable (typically a few minutes after launch, once block 5 is reached), the `maxTransactionAmount` and `cooldownSeconds` parameters can be relaxed or removed by the owner before renouncement. Sentinel Forge includes a recommended post-launch configuration in the delivery. After renouncement, no parameter can be changed by anyone. The final parameter values at renouncement are the permanent values and are visible in the verified source.

6. **"Does the decaying tax hurt normal buyers who are just late to the launch?"**  
   By design, no. At 15-second Ethereum block times, 5 blocks take roughly 75 seconds. A normal buyer who discovers the launch through a community announcement, clicks a link, and completes a transaction will typically do so after block 1 or 2 at earliest, when the tax is already at 24 percent or below. By block 3 the tax is 12 percent; by block 4 it is 6 percent. Only a bot operating in the same block as the launch (block 0 or block 1) pays the full sniper-range tax. BNB Smart Chain's ~3-second block time compresses this further; by block 5 the entire launch period is about 15 seconds. The parameters are configurable per launch; for slower community launches, Sentinel Forge can extend the cooldown period or slow the decay schedule.

7. **"What does the PREMIUM security review actually check?"**  
   The PREMIUM tier includes a basic security review by a third-party contract reviewer (not a full formal audit, which would cost $10,000 to $50,000 and is beyond the scope of most token launches). The reviewer checks the configured contract against the template, looks for any unexpected modifications to the codebase, reviews the anti-bot parameter configuration for correctness, and checks for common ERC-20 vulnerabilities. The review findings and confirmation are included in the delivery documentation. For reference: the template itself has been internally reviewed by Mireille Okonkwo, who spent three years on a protocol security team before joining Sentinel Forge; the per-launch review is an additional check on the specific configuration.

8. **"Can we launch a utility token with this, or is it only for meme tokens?"**  
   The template supports any ERC-20 use case: meme tokens, community tokens, product utility tokens, governance tokens. The anti-bot logic and LP lock apply equally regardless of the token's purpose. The only difference between a meme launch and a utility launch is the configuration (for a utility token, the founder may want a longer cooldown and a presale config rather than a pure open launch), and the tier (PREMIUM is the right fit for a serious utility token with a product behind it). Solana SPL launches follow a parallel process and support the same protections on a slightly different technical path. Chain and token type are the first questions in the intake flow.

---

### Bottom CTA Strip

**Background:** Panel-light `oklch(0.985 0.008 85)`, a soft lift from the page ground; full-width, generous vertical padding (the `lg` spacing token, `clamp(2.5rem, 4vw, 4rem)` top and bottom).  
**Heading (Petrona 600, title size):** "Ready to see which tier fits your launch?"  
**Sub-sentence (Hanken Grotesk body-lead):** "Every tier includes the contract protections and source verification described here. Choose the level of launch support that matches your situation."  
**Primary CTA button:** Pill, green-deep fill, cream-text label: "See pricing and choose your tier" routes to `/pricing`  
**Secondary quiet link (ghost, ink-light-muted):** "Or watch the anti-bot demo first" routes to `/demo`

---

## Recommended References

Think of a serious physical-security hardware company's "How It Works" section: a company like Schlage or Abloy explaining the pin-tumbler mechanism to a non-locksmith who is buying a front door lock. The copy is specific and earns the reader's trust by being precise, not by being jargon-heavy. The diagrams are clear mechanical illustrations, not marketing renders. The tone is "we know this extremely well and we are going to explain it to you like an adult because you deserve to understand what you are buying." That is the exact emotional register for this page.

Not a DeFi protocol docs site (too developer-dense, assumes too much prior knowledge). Not a fintech marketing page (too vague and promise-heavy). Not a cybersecurity company's threat-intel page (too alarming and dashboard-heavy). The closest physical analog: an independent locksmith's website that explains the difference between a Grade 1 and Grade 2 deadbolt without making you feel stupid, because they genuinely want you to make a good decision.

---

## Open Questions

None.

**STATUS: CONFIRMED**
