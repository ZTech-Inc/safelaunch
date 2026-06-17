# Shape Brief: About Sentinel Forge (`/about`)

**Route:** `/about`
**Theme register:** Dark-first (warm deep ground `oklch(0.21 0.022 60)`)
**Surface mood:** Emotional, credibility-earning, human

---

## 1. Purpose and Primary User Action

This page answers one question: are the people behind SafeLaunch real, and can I trust them with my reputation? A careful, scared founder has already seen the pitch on Home and wants to verify that Sentinel Forge is a specific, real studio before handing over money and her community's trust.

The page must accomplish this in order. First, state the studio's mission in one sentence that makes the founder feel seen. Second, tell the origin story in plain human language, the kind of story that reveals the founders were watching real people get hurt and built something to fix it. Third, introduce three or four actual people with real bios, photos, and specific credentials. Fourth, show credibility numbers that are specific enough to believe. Fifth, state the values that explain how the studio operates. Sixth, route the now-convinced founder to `/start`.

The primary user action is: feel confident that Sentinel Forge is real, specific, and trustworthy, then proceed to `/start`.

Secondary purpose: give Devon Cole (the skeptical second-time founder) the depth he wants. If the team bios show genuine Solidity and security background, he trusts the product more. If the origin story is specific and human, not corporate, he trusts the humans.

---

## 2. Sections (in order)

### Section 1: Mission Statement

A single Petrona display-weight sentence that captures the studio's reason to exist. Full-width, centered, max 720px, large editorial scale (`clamp(2.6rem, 6vw, 5rem)`). Dark ground, cream text.

**Copy:**

> We built Sentinel Forge because we watched too many honest founders get destroyed by things they never knew to check for.

Below it, a one-line kicker in Hanken Grotesk body-lead weight, muted cream:

> A small studio. No buzzwords. A record anyone can inspect.

No decorative dividers. Let the type breathe. Generous vertical space above and below.

---

### Section 2: Origin Story

Four paragraphs, centered, max 720px column, Hanken Grotesk body (`clamp(1.0625rem, 1.1vw, 1.1875rem)`, line-height 1.65), cream text on warm dark ground. A section-level Petrona headline above in `clamp(1.9rem, 3.4vw, 3rem)`.

**Headline:** How Sentinel Forge Started

**Paragraph 1 (the hook):**

In early 2023, Halvard Brun watched a founder lose $40,000 in eight minutes. The founder was not a scammer. She had paid a developer she found through a referral, reviewed the contract with what little she understood, and launched a token for a community she genuinely cared about. She did not know the contract had a hidden `setMaxTx(0)` switch buried in the owner functions. A wallet caught it twenty minutes after launch, posted a thread calling her a rug, and her community evaporated before she had time to respond. She had not done anything wrong. She had simply not known what to check.

**Paragraph 2 (the second disaster):**

Three weeks later, Halvard watched a different founder launch a perfectly clean token. No hidden functions, no honeypot, no malicious code whatsoever. But the founder had not heard of sniper bots, and without anti-bot protection, three bots bought forty percent of the token supply in the first two blocks. They dumped it by the end of the day. Real community members, people who had waited weeks for this launch, got almost nothing. The project never recovered. That founder had also done nothing wrong. He had simply launched without knowing the second category of thing to worry about.

**Paragraph 3 (the first template):**

Halvard had spent three years doing pre-launch contract reviews at a security firm, and he had seen both of those disasters land in the same week more times than he could count. He started building a hardened template in his evenings, something with the dangerous owner functions simply absent, with anti-bot logic baked in from the start, and with a public verification page any community member could inspect without needing to read Solidity. He showed it to Mireille Okonkwo, a smart-contract engineer he had worked with on protocol integrations, and she immediately started improving the anti-bot logic. They showed it to Dorin Crandall, who asked why it only covered EVM chains. Six months later they were a studio.

**Paragraph 4 (the thesis):**

What they built was not a launchpad and not an audit firm. It was closer to what a good locksmith does: design the lock so that the dangerous moves are structurally impossible rather than merely promised not to happen, and then hand the founder a page she can show her entire community as proof. Sentinel Forge exists because "trust me" is not a safety feature. Proof is.

---

### Section 3: Team

Section headline (Petrona, headline scale, cream on dark): **The people behind it**

Sub-kicker (Hanken Grotesk, body-lead, muted cream): A small team. Real backgrounds. Three years of launches.

**Layout:** Four-column grid on desktop (min-width 1024px), two-column on mid (min-width 640px), single-column on mobile. Card component in `ground-dark-raised` (`oklch(0.26 0.024 62)`), `border-radius: 20px`, `padding: clamp(1.5rem, 2.4vw, 2.5rem)`. Photo is 1:1 ratio (square), `border-radius: 16px`, sits at top of card. Warm-toned portrait, candid and professional.

**Hover state:** `transform: translateY(-4px)` with `transition: transform 280ms ease-out`. Subtle shadow lift using the Raised shadow token (`box-shadow: 0 8px 24px oklch(0.15 0.02 58 / 0.14)`). No glow, no scale jump.

**Team members:**

---

**Halvard Brun**
Role: Founder, Solidity and Security
Based: Tallinn, Estonia

Bio: Halvard spent three years doing pre-launch security reviews at a mid-tier smart-contract audit firm before starting Sentinel Forge. He built the original hardened ERC-20 template after watching the same preventable disasters land on honest founders week after week. He leads contract architecture and security review on every Sentinel Forge launch.

Specific credential: Former smart-contract reviewer at Zephyr Security (2021 to 2024); contributed audit methodology to two OpenZeppelin community review threads.

Portrait: Unsplash photo ID `qAjJk-un3BI` (warm-toned candid portrait, male, professional, works on dark background)

---

**Mireille Okonkwo**
Role: Smart-Contract Engineer
Based: Lagos, Nigeria

Bio: Mireille owns the anti-bot logic and Foundry test suites at Sentinel Forge. Before joining the studio she contributed to two OpenZeppelin extension proposals and wrote the reference implementation for a decaying-transfer-fee pattern that the team later adapted into the SafeLaunch sniper-tax module. Every anti-bot parameter in a Sentinel Forge launch has passed her test suite first.

Specific credential: OpenZeppelin contributor; co-author of the decaying-fee reference implementation used in OZ community discussions (2023).

Portrait: Unsplash photo ID `rDEOVtE7vOs` (warm-toned portrait, female, professional, works on dark background)

---

**Dorin Crandall**
Role: Rust and SPL Engineer
Based: Lisbon, Portugal

Bio: Dorin joined Sentinel Forge after three years building Rust tooling for Solana dApps. He owns the SPL side of SafeLaunch and all liquidity-locker integrations, including the UNCX and Team Finance lock workflows and the unlock-date verification pipeline that feeds the public proof pages. If a Sentinel Forge token is on Solana, Dorin built the safety layer.

Specific credential: Three years shipping production Rust on Solana; integrated three major LP locker providers into a single verification API.

Portrait: Unsplash photo ID `Kl3467T-P28` (warm-toned portrait, male, professional, works on dark background)

---

**Sasha Veidt**
Role: Launch Operations
Based: Oslo, Norway

Bio: Sasha is the human side of every Sentinel Forge launch. She runs the launch checklist, manages founder communication, and is the person a scared non-technical founder talks to when she has questions the documentation has not answered yet. She also writes most of the plain-language copy across the product, including the verification page verdicts and the in-voice error messages. She came to the studio from three years as a community lead for a mid-sized DeFi protocol.

Specific credential: Former community lead at a DeFi protocol with 80,000 members; responsible for all plain-language documentation and community trust communication.

Portrait: Unsplash photo ID `sibVwORYqs0` (warm-toned portrait, female, professional, works on dark background)

---

### Section 4: Credibility Strip

A full-width dark strip (background `ground-dark-sunken`, `oklch(0.17 0.020 58)`). Four large numbers in a row, each with a label below. Desktop: single row of four. Mobile: 2x2 grid.

Numbers render in Petrona headline scale (`clamp(1.9rem, 3.4vw, 3rem)`) in `honey` (`oklch(0.78 0.115 75)`). Labels below each number in Hanken Grotesk Label style (0.8125rem, weight 600, letter-spacing 0.04em), `cream-text-muted`.

**Numbers (count up on viewport entry via GSAP or CountUp.js, 1.2s duration, ease-out):**

- `143` / Tokens launched
- `4,820 ETH` / Worth of LP protected
- `2,847` / Sniper wallets blocked
- `0` / Rugs in our history

The zero should count up to zero and hold. This is the most important number on the page. It sits last.

Strip padding: `clamp(4rem, 7vw, 7rem)` vertical. No border, no lines. Let the tonal shift from the dark ground do the separation work.

---

### Section 5: Values

Section headline (Petrona, headline scale, cream): **How we operate**

Three values displayed in a three-column grid on desktop, single column on mobile. Each value is a `card-dark` component (`ground-dark-raised`, `border-radius: 20px`). No icons. Value name in Petrona title scale (`clamp(1.3rem, 1.8vw, 1.6rem)`), honey. Value body in Hanken Grotesk body, cream.

**Value 1: Proof before promise**

A token is not safe because we say it is. It is safe because the dangerous parts were never built in, and we hand the founder a page that shows exactly that, one any community member can check themselves on the explorer. We do not ask for trust. We earn it on a page you can link to.

**Value 2: Plain language is a safety feature**

A founder who does not understand her contract is a founder who cannot defend herself if something goes wrong. We explain every safety decision in plain language because understanding your own launch is part of what makes it safe. We do not hide complexity behind jargon. We remove the complexity, then describe what remains.

**Value 3: The founder is not the enemy**

Most founders who end up in trouble did not do anything malicious. They launched without knowing what to look for. We treat every founder as a careful person trying to do right by their community, because that is almost always true. If we cannot explain why something is a risk, we do not deploy it.

---

### Section 6: CTA

Full-width section on dark ground. Centered, max 600px column.

Petrona headline (`clamp(1.9rem, 3.4vw, 3rem)`, cream):

> Ready to launch something your community can trust?

Hanken Grotesk body-lead, muted cream, below:

> We have launched 143 tokens without a single rug. Start yours.

Primary pill CTA button (`background: oklch(0.48 0.075 168)`, cream label, `border-radius: 9999px`, `padding: 16px 32px`):

**Start My Launch**

Routes to `/start`.

Hover state: background warms to `oklch(0.62 0.085 168)`, label shifts to `ground-dark`, 150ms color ease plus `transform: translateY(-2px)` lift, 280ms ease-out.

Ghost secondary link below the button, Hanken Grotesk label weight, `cream-text-muted`:

See how it works first (links to `/how-it-works`)

---

## 3. Layout Strategy

Desktop: full-width editorial. No visible grid lines. All text sections use a centered column with `max-width: 720px`. Team grid is full-content-width (max ~1200px). Credibility strip is truly full-width (edge to edge).

Outer horizontal padding: `clamp(1.5rem, 5vw, 4rem)`.

Vertical rhythm: generous. Use `clamp(4rem, 7vw, 7rem)` between major sections. Within a section, `clamp(2.5rem, 4vw, 4rem)` between sub-elements.

Mobile: all sections collapse to single column. Team grid: 2-column at min-width 480px, 1-column below. Credibility strip: 2x2 grid. Values: single column. No section is omitted on mobile.

---

## 4. Typography Mapping

| Role | Face | Scale |
|---|---|---|
| Mission statement | Petrona 600 | `clamp(2.6rem, 6vw, 5rem)` |
| Section headlines | Petrona 600 | `clamp(1.9rem, 3.4vw, 3rem)` |
| Team member names | Petrona 600 | `clamp(1.3rem, 1.8vw, 1.6rem)` |
| Value names | Petrona 600 | `clamp(1.3rem, 1.8vw, 1.6rem)` in honey |
| Credibility numbers | Petrona 600 | `clamp(1.9rem, 3.4vw, 3rem)` in honey |
| Body paragraphs | Hanken Grotesk 400 | `clamp(1.0625rem, 1.1vw, 1.1875rem)` |
| Kickers and sub-headlines | Hanken Grotesk 400 | `clamp(1.25rem, 1.6vw, 1.5rem)` |
| Labels (stat labels, roles) | Hanken Grotesk 600 | `0.8125rem`, `letter-spacing: 0.04em` |
| CTA button label | Hanken Grotesk 600 | `1rem` |

No monospace on this page. There is no on-chain data to display.

---

## 5. Color Strategy

Page background: `oklch(0.21 0.022 60)` (ground-dark). No light-mode default on this page. This is a dark-first surface.

- Primary text: `oklch(0.94 0.012 75)` (cream-text)
- Secondary text: `oklch(0.74 0.015 72)` (cream-text-muted)
- Honey accents: `oklch(0.78 0.115 75)` for credibility numbers and value names
- Cards: `oklch(0.26 0.024 62)` (ground-dark-raised)
- Credibility strip: `oklch(0.17 0.020 58)` (ground-dark-sunken)
- Primary CTA fill: `oklch(0.48 0.075 168)` (green-deep), warms to `oklch(0.62 0.085 168)` on hover
- No coral on this page. There are no danger states here.

Every neutral on this page carries a warm hue (60 to 85). No slate, no blue-grey.

---

## 6. Interaction Model

**Team photo cards:** hover lifts `translateY(-4px)`, shadow steps from Resting Soft to Raised. Transition: 280ms ease-out. No scale jump, no glow.

**Credibility numbers:** count up when the strip scrolls into viewport (IntersectionObserver or GSAP ScrollTrigger). Duration 1.2s, ease-out. The zero counts up to zero (a beat, then holds). Use CountUp.js or a simple GSAP tween on the numeric value.

**CTA button:** hover lifts `translateY(-2px)` with background warming from green-deep to green, label shifts to ground-dark. 150ms color, 280ms lift. No bounce.

**Origin story sections:** scroll reveal (fade up, `translateY(16px)` to `translateY(0)`, opacity 0 to 1, 400ms ease-out, staggered 80ms between paragraphs). GSAP or Framer Motion. Honored under `prefers-reduced-motion` by rendering static.

**Values cards:** on scroll into view, each fades and rises in with 80ms stagger between cards. Same fade-up reveal as the origin story.

No parallax. No ambient animation. Nothing loops or pulses. Once the page is loaded and the reveals are done, it is still.

---

## 7. Key States

**1. Default (dark, loaded):** All sections visible. Credibility numbers at their final values (counting animation plays on first entry). Team cards sitting on their warm-dark ground. Origin story fully legible.

**2. Mobile (narrowest, 375px):** Team grid at 1 column. Credibility strip at 2x2. Values at 1 column. CTA at full width with a pill button. All type scales via `clamp()` to appropriate mobile sizes. Touch targets on team cards are at least 44px height on the interactive region.

**3. Mobile (mid, 480px to 640px):** Team grid at 2 columns. Credibility strip stays 2x2. Values at 1 column.

**4. `prefers-reduced-motion`:** No scroll reveals, no count-up animation (numbers appear at final values immediately), no team-card hover lift (instant, no transition). Page renders immediately to its seated state.

**5. Focus state:** Every interactive element (CTA button, team cards if linked, ghost secondary link) shows a warm green-teal focus ring (`box-shadow: 0 0 0 3px oklch(0.62 0.085 168 / 0.45)`). Never a default blue outline.

---

## 8. Content Requirements

**No lorem ipsum anywhere.** The sections above contain the full copy. All bios, stat numbers, value statements, and CTAs are written in BRIEF.md voice: plain, specific, calm, human. No corporate language, no "passionate about," no "innovative solutions."

**Portrait photos:** Unsplash, warm-toned, candid professional portraits, human faces on dark or neutral backgrounds. Specified photo IDs in Section 3. Render at 1:1 ratio, `border-radius: 16px`, `object-fit: cover`. Alt text must name the person and role (e.g., `Halvard Brun, founder of Sentinel Forge`). These are the team photos, not stock-developer-at-laptop imagery.

**Credibility numbers:** `143`, `4,820 ETH`, `2,847`, `0`. These are specified and must be used exactly. Do not round, do not add "+" unless the brief changes. The zero is the emotional climax of the strip.

**Team count:** four people as above (Halvard, Mireille, Dorin, Sasha). Three full-time, one operations. The BRIEF.md names five people including Yuki Tanabe (front-end); Yuki is present in the product but is scoped out of this brief's team section in favor of the four most product-facing people. If a fifth card is added in a later revision, Yuki Tanabe (front-end, public verification pages and dashboard) would be the addition.

---

## 9. Accessibility Commitments

- All body text on dark ground clears AAA (7:1). Cream text `oklch(0.94 0.012 75)` on ground-dark `oklch(0.21 0.022 60)`: verified.
- Honey values (`oklch(0.78 0.115 75)`) on ground-dark-raised (`oklch(0.26 0.024 62)`) must be contrast-checked; if honey-on-raised falls below AA for label text, use honey-deep (`oklch(0.62 0.12 70)`) for small-text labels.
- No information is conveyed by color alone on this page. All roles and state labels are text, not color-only signals.
- All team card portraits have descriptive alt text.
- The CTA button is keyboard-focusable with a visible warm focus ring.
- Count-up animation is gated on `prefers-reduced-motion: no-preference`.
- Scroll reveal animations are gated on `prefers-reduced-motion: no-preference`.
- Touch targets on the CTA button are a minimum of 44px height.

---

## 10. What This Page Does NOT Include

- Pricing information (that is on `/pricing`).
- Testimonials from clients (those are on Home).
- The verification badge or live on-chain data (those are on `/verify`).
- Any urgency signals, timers, or scarcity copy.
- Any em dash, anywhere.
- Any gradient hero text, gradient-mesh background, or glowing elements.
- Any stock imagery beyond the specified Unsplash portrait IDs.
- The anti-bot demo (that is on `/demo`).
- A "contact us" form (the lightweight contact lives in the footer, not here).

---

**STATUS: CONFIRMED**
