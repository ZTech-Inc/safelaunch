# Shape Brief: Token Verification Index Page (`/verify`)

**Client:** Sentinel Forge  
**Project:** SafeLaunch  
**Route:** `/verify`  
**Date:** 2026-06-14  

---

## Feature Summary

The `/verify` page is the public verified-launches directory, a searchable, browsable list of every token Sentinel Forge has launched through SafeLaunch. It is a light-first surface (warm clay-cream ground, reading register) because proof and transparency want air and legibility. Each row or card shows the token's lock status, renounced flag, sniper count, and verification badge at a glance, then links through to `/verify/[token]` for the full per-token proof page.

The page serves two jobs simultaneously. First, it is social proof for the studio: a founder considering a launch can scroll this list and see a consistent track record of verified, locked, renounced tokens. Second, it is a transparency layer for the broader community: anyone can search for any token Sentinel Forge has handled, by name or by address, and find its public verification record. No login, no permission, no sales gate. A header strip explains what "Verified" means in one line so the purpose is immediately legible even to a first-time visitor.

This page does not carry pricing, testimonials, or intake forms. It is a reading and discovery surface. The emotional register is calm confidence: the list itself is the proof.

---

## Primary User Action

Search or browse to find a specific token's verification record, then click through to `/verify/[token]` for the full proof page.

Secondary: a community member lands here from a shared link or from the Home page ("See all verified launches"), scans the list to confirm the studio has a real track record, and either clicks into a specific token or navigates away satisfied.

---

## Design Direction

**Theme:** Warm light (page-light ground, `oklch(0.96 0.012 80)`) because this is a reading and proof surface. This matches the site-wide rule: reading-and-proof surfaces default to warm-light for legibility and openness.

**Ground and panels:** Page-light background (`#f6f1e9`). Table rows and cards sit on panel-light (`#fdfaf4`). Row separators use border-light (`#dfdad2`) sparingly; structure comes from generous row height and tonal contrast rather than heavy rules.

**Type:** Petrona (humanist serif, 600) for the page headline and the header-strip copy. Hanken Grotesk for token names, status labels, column headers, search input text, filter chips, and all body-level UI copy. Spline Sans Mono (500, `0.9375rem`) for token addresses, truncated to `0x1234...abcd` format with a copy-to-clipboard icon beside each. Addresses are the only content rendered in mono; nothing else crosses that lane.

**Badges:**
- "Locked + Renounced": soft-green fill (`oklch(0.70 0.06 168)`, `#7aab97`) with a dark label and a check icon. This is the common, expected state.
- "Locked, Not Renounced": honey fill (`oklch(0.78 0.115 75)`, `#e2ac5e`) with a dark label and a partial-seated mark. Reassuring tone, not alarming; partial is "not finished yet," not dangerous.
- Warning or pending states (if needed): coral fill (`oklch(0.60 0.16 32)`) with a light label and a clear hazard mark. Used only where a real issue is present. Not present in the normal verified-launch list; reserved for edge-case data.

**Shield-seal icon:** A small instance of the original SVG shield-seal motif (the same mark from the header/footer, smallest scale) appears beside each token row's "Verified" badge. It is static at this scale, no animation. It signals that this token is a Sentinel Forge launch without adding visual noise.

**No crypto-casino energy.** No neon, no glow, no urgency, no coin imagery. The page should read as a clean, warm registry, closer in emotional register to a certificate authority's issued-certificates list than to any DeFi dashboard. If a screenshot were shown without context, the correct guess would be "a premium human-run service brand's client registry," never "a launchpad."

**Radii:** All cards at 20px. Search input at 12px. Filter chips at pill (9999px). Address pills at 10px (the floor). Table container panel at 20px.

**Motion:** Minimal on this surface. Rows/cards get a very soft, brief fade-in on initial load (one pass, not staggered per-row to the point of feeling slow). The copy-address tooltip ("Copied") appears with a 150ms fade and auto-dismisses at 1.5 seconds. No signature motion here; the vault-click lives on `/verify/[token]`.

---

## Scope

**Included:**

- Page headline and header strip explaining what "Verified" means (one line, plain language: "Every token on this list was launched by Sentinel Forge with verified source code, confirmed-absent mint functions, and publicly locked liquidity. You can inspect the proof for any token by clicking into it.")
- Full-width search bar at top, accepting a token address or token name, sticky on scroll
- Filter chips below the search bar: All / ETH / BSC / SOL, toggleable (deselect to return to All)
- Table layout on desktop (7 to 8 columns, see Layout Strategy) with sortable column headers
- Card layout on mobile and mid-width (each token becomes a rounded card with key stats visible)
- Pagination or infinite scroll (infinite scroll preferred for a directory feel; 20 tokens per page, "Load more" button at bottom if paginated)
- Empty state for no search results
- Skeleton loading state on first render
- "View Proof" link/button on each row and card leading to `/verify/[token]`

**Not included:**

- Pricing or tier information
- Testimonials
- Any form or intake flow
- The full per-token proof (that lives on `/verify/[token]`)
- Authentication or gating of any kind

---

## Layout Strategy

**Desktop (1024px and above):**

Full-width table inside a `max-w-screen-xl` container with generous outer horizontal padding. The table carries 7 to 8 columns:

1. Token Name (Petrona title weight, with a small shield-seal icon beside the Verified badge)
2. Symbol (Hanken Grotesk label, uppercase)
3. Chain (a small badge: ETH, BSC, or SOL, pill-shaped, in a warm neutral fill with an ink-light label)
4. Launch Date (Hanken Grotesk body)
5. Lock Status (badge: "Locked" with unlock date in muted text beneath, or "Unlocked" in coral if applicable)
6. LP Unlocks (date in Hanken Grotesk; for locked tokens, displayed as the real unlock date, e.g. "Mar 2026")
7. Renounced (Hanken Grotesk label: "Yes" with a green-teal check icon, or "Pending" with a honey circle icon)
8. Snipers Caught (a numeric count in Hanken Grotesk; 0 shown in ink-light-muted, non-zero shown in ink-light)
9. Actions (a ghost-style "View Proof" link in Hanken Grotesk 600, warming on hover; not a full pill button at table scale)

Column headers are sortable via click. An arrow icon (up/down, lucide-react `ArrowUp` / `ArrowDown`) appears on the active sort column. Inactive columns show a muted double-arrow hint icon on hover only. Default sort: Launch Date descending (newest first).

Token address is not a primary column at desktop to avoid horizontal overflow. It appears as a secondary line under the Token Name in small mono text (`0x1234...abcd`), with a copy icon on hover.

**Mid-width (600px to 1023px):**

Card grid, 2 columns. Each card is a rounded 20px panel-light card (warm shadow, Resting Soft) showing: Token Name + Symbol as a paired headline, the chain badge, the Verified shield-seal, the lock status badge, the LP unlock date, the renounced status, and the sniper count. "View Proof" is a small ghost CTA at the card bottom. Token address is shown truncated with the copy icon.

**Mobile (375px to 599px):**

Single-column cards, full width. Same card structure as mid-width but stacked vertically. Status badges are prominent (the first content block after the token name). The search bar and filter chips stay sticky at the top. Touch targets on "View Proof" and the copy-address icon are minimum 44x44px. Address truncation is mandatory here; the full mono address must never overflow the card.

**Sticky behavior:**

The search bar and filter chip row are sticky on scroll, attached to the top of the viewport below the global navigation. They have a warm-paper background (panel-light) and a soft bottom border-light separator to distinguish them from the scrolling content below. They never go transparent or glassy on scroll.

**Address display:**

All token addresses are truncated as `0x1234...abcd` (first 6 + last 4 characters, plus the `0x` prefix). A `lucide-react` Copy icon sits immediately to the right of the truncated address. On click, it triggers a brief "Copied" tooltip (Hanken Grotesk label text, panel-light background, 10px radius, appearing above the icon, fading in over 100ms and auto-dismissing after 1.5 seconds). No full addresses are ever rendered visible; they would overflow at mobile widths and add visual noise at desktop.

---

## Key States

**1. Loaded (default):**
The table or card grid is fully populated with mock data (8 to 12 token records). The page headline is visible, the search bar and filter chips are rendered, and all badges and icons are in their resolved states. The shield-seal motif is static. This is the normal reading state.

**2. Searching (client-side filter active):**
As the user types into the search bar, the token list filters instantly with no debounce (mock data, no network call needed). The table or card list updates in real time. If only one result remains, it is shown as a single row or card. If the search string matches a partial address (e.g. "0x7a3f"), tokens whose address contains that substring are included. If the search string matches a partial name (case-insensitive), those tokens are included. There is no loading indicator during client-side filtering because it is instantaneous.

**3. Empty search result:**
When the filter produces zero results, the table/card area is replaced by a warm empty state panel (20px radius, panel-light, centered within the content area, generous vertical padding). It contains: a small muted version of the shield-seal icon at the top (purely decorative at this scale, no motion), a plain-language headline in Petrona title weight ("No tokens match that search"), and a body line in Hanken Grotesk: "Check the address or name and try again. Token addresses start with 0x and are 42 characters long. Token names are partial-match." No error coloring; the shield is ink-light-muted, the copy is ink-light-muted for the supporting line, ink-light for the headline. Calm and helpful, not alarming.

**4. Loading (first render, skeleton state):**
Before data resolves, the table or card grid renders skeleton rows or skeleton cards. Skeleton rows are warm-tinted rectangular shapes (panel-light-sunken, `oklch(0.93 0.013 80)`) at the approximate height and column width of real rows, with a very gentle shimmer (a single-pass warm wash, not a fast-looping animation; respects prefers-reduced-motion by being static). 6 skeleton rows at desktop, 4 skeleton cards at mobile. The search bar and filter chips render immediately (not skeletonized) so the user can see the page is interactive.

**5. Mobile card view:**
Each token record is a rounded 20px card (panel-light background, Resting Soft shadow). The lock status badge and renounced badge are the most prominent elements after the token name, appearing immediately below it. The chain badge (ETH/BSC/SOL) appears inline with the token symbol. The sniper count, unlock date, and truncated address appear as a small secondary row of Hanken Grotesk label-size text in ink-light-muted. "View Proof" is a ghost CTA at the card bottom with a right-arrow lucide icon. The card is fully tappable (the entire card is a link to `/verify/[token]`), and the minimum touch target is satisfied by the card's natural height.

---

## Interaction Model

**Search:**
Client-side filter on the mock data array. Input is a standard text field (Hanken Grotesk, 14px 16px padding, 12px radius, panel-light background, border-light border, green-teal focus ring). Placeholder text: "Search by token name or address". Filtering matches on both `name` and `address` fields (case-insensitive substring). No debounce; the update is synchronous and instantaneous with mock data. A small lucide `Search` icon sits inside the left edge of the input (ink-light-muted color) as a visual affordance. A lucide `X` clear button appears on the right edge when the input is non-empty, clearing the filter on click with a 44x44px touch target.

**Sort:**
Click on any column header to sort by that column. The active sort column shows an arrow icon (up for ascending, down for descending) in green-teal. Inactive columns show a muted double-arrow hint on header hover. Clicking the active column header toggles asc/desc. Sort state is local React state. Default sort is Launch Date descending.

**Copy address:**
Clicking the Copy icon beside a truncated address writes the full 42-character address to the clipboard. A brief "Copied" tooltip (see Key States, Loaded) confirms success. If the clipboard API fails (unlikely in a demo), the icon does not change state and no error is shown (silent fail is acceptable here since the address is always visible truncated for manual inspection).

**Filter chips:**
The All/ETH/BSC/SOL chips are toggleable, not radio buttons. All is the default active state (shows all tokens). Clicking ETH activates the ETH chip; clicking it again deactivates it and returns to All. Multiple chains can be active simultaneously (clicking both ETH and BSC shows tokens on either chain). If no chip is active, the behavior is the same as All (no filter applied). Active chip uses a primary-green-deep background with cream-text label. Inactive chip uses a panel-light background with an ink-light-muted label and a border-light border. Transitions between states are a 150ms color ease. The chips sit in a horizontally scrollable row on mobile if they overflow.

**Row/card click:**
Clicking anywhere on a table row (except the copy icon) or anywhere on a card navigates to `/verify/[token]` where `[token]` is the token's slug or address identifier. This is a standard Next.js `<Link>` wrapping the row/card. No hover-lift or heavy hover state; the row background shifts to panel-light-sunken on hover (a subtle tonal shift, not a shadow lift or glow). On mobile, the entire card is tappable.

---

## Content Requirements

**Header strip (one line, plain language):**
"Every token on this list was launched by Sentinel Forge with verified source code, confirmed-absent mint functions, and publicly locked liquidity. Click any token to inspect the proof yourself."

**Mock data: 10 token records**

All addresses are valid-format, plausible-looking EVM or Solana addresses. They are not real deployed contracts and must not be claimed as such. Lock details reference real locker providers (UNCX, Team Finance).

| # | Name | Symbol | Chain | Launch Date | Address (truncated) | Full Address | Lock | LP Unlocks | Renounced | Snipers |
|---|------|--------|-------|-------------|---------------------|--------------|------|-----------|-----------|---------|
| 1 | MemeBull | MBULL | ETH | 2025-10-14 | 0x7a3f...c8d2 | `0x7a3fE29b1C44d0A83f9E82bD4a71c6F0e3A2c8d2` | Locked (UNCX, 85% supply) | 2026-10-14 | Yes | 3 |
| 2 | SafeVault Protocol | SVP | ETH | 2025-11-03 | 0xB3c1...7f4a | `0xB3c1d09A2e7F3C8B0d45E6A1f9C3B7D20e8F7f4a` | Locked (UNCX, 90% supply) | 2026-11-03 | Yes | 1 |
| 3 | LunarPay | LPAY | BSC | 2025-09-22 | 0x4Df8...3b91 | `0x4Df87C1A0e2B9f3D5c8A6e1B0F4D7c2E9a0F3b91` | Locked (Team Finance, 80% supply) | 2026-03-22 | Yes | 4 |
| 4 | NovaBurn | NOVA | ETH | 2025-12-01 | 0x92eA...a6c3 | `0x92eA3f0B7d1C4E9A2b8F5e0D3A6c1B9f2E7Da6c3` | Locked (UNCX, 92% supply) | 2026-12-01 | Yes | 0 |
| 5 | CrestFi | CRFI | BSC | 2026-01-18 | 0xF1b2...d0e7 | `0xF1b28C3A0e9f4D7B2c5A1e8F0D3b6C9a2E5Ad0e7` | Locked (Team Finance, 88% supply) | 2027-01-18 | Yes | 2 |
| 6 | PebbleMint | PBMT | ETH | 2026-02-09 | 0x0aF3...91b4 | `0x0aF3D9c2B7e0A4F1d8C5b3E6a9f2D0c7B4E191b4` | Locked (UNCX, 75% supply) | 2026-08-09 | No (Pending) | 0 |
| 7 | VaultKey | VKEY | SOL | 2025-11-29 | GkTm...wPzR | `GkTmN9xQ2sH7fJpLbR4aW1cVeYoDzF6uKt3iAEwPzR` | Locked (UNCX, 95% supply) | 2026-11-29 | Yes | 1 |
| 8 | DuskToken | DUSK | BSC | 2026-03-05 | 0x5Ea7...c2f9 | `0x5Ea73D1B0f2C9A4e7B8d0F5c3A1e9D2b6C0Af2f9` | Locked (Team Finance, 83% supply) | 2027-03-05 | Yes | 0 |
| 9 | RaftDAO | RAFT | ETH | 2026-04-14 | 0x8C0b...e5d1 | `0x8C0b1F3A7e2D9c4B0f6A5d8C3b1E7a0F2D9Ce5d1` | Locked (UNCX, 90% supply) | 2027-04-14 | Yes | 2 |
| 10 | SolStride | STRD | SOL | 2026-05-20 | HpJq...mNvX | `HpJqR8kW2xA5nL9tYcF3eB7vDzM0sUoGi4jKqmNvX` | Locked (UNCX, 78% supply) | 2027-05-20 | Yes | 0 |

Notes on mock data:

- Record 6 (PebbleMint/PBMT) deliberately has Renounced = "No (Pending)" to exercise the honey/amber partial badge state. It is not a danger, just not yet finalized. The LP is locked; only the renounce step is pending.
- Two Solana tokens (VaultKey and SolStride) appear to show the cross-chain scope of the studio. Their addresses use base58 format and do not start with 0x.
- Sniper counts of 0 are valid; not every launch draws bot activity. Show 0 in ink-light-muted.
- LP unlock dates span a realistic range: some within 6 months, some at 1 year, some at 2 years.
- All ETH and BSC addresses are 42 characters (0x + 40 hex). All SOL addresses are 44 characters in base58.

**Chain badge copy:** ETH, BSC, SOL (all caps, 3-letter abbreviation). No full names in the badge.

**Lock status display copy:**
- "Locked" with the locker name in muted text beneath (e.g. "via UNCX") and the unlock date as a secondary line
- "Pending" in honey badge if a record is in a transitional state (not present in the default mock set, but supported by the component)

**Renounced column copy:**
- "Yes" (ink-light, with a small green-teal check icon from lucide-react)
- "Pending" (honey/amber, with a half-circle clock icon from lucide-react)

**Actions column copy:** "View Proof" as ghost link text, with a lucide `ArrowRight` icon. Not a full pill button; a compact ghost affordance at table scale.

---

## Recommended References

A certificate authority's issued-certificates list (e.g. Let's Encrypt's certificate transparency log, CertSpotter). A registry ledger in a formal professional context. The tone is calm, complete, and authoritative, because the list's existence is the social proof; there is no need to sell it.

Not a reference: any DeFi analytics dashboard, any protocol's liquidity-pool table, any "leaderboard" with gamification, any launchpad's project listing with social metrics (Twitter followers, Telegram members, hype scores). Those read as crypto-casino adjacents.

The design intent is: if you showed this page to someone unfamiliar with crypto, they would read it as "a professional services firm's client registry of completed, verified work" before they would guess "token launchpad." That is the target register.

---

## Open Questions

None.

---

**STATUS: CONFIRMED**
