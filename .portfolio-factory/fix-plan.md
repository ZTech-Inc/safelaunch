# Phase 7 Fix Plan

Generated from critique-report.md + audit-report.md.

## P0 Fixes (ship blockers)

### FIX-1: Mobile nav (nav-bar.tsx)
File: components/ui/nav-bar.tsx
- Add `isOpen`/`setIsOpen` useState
- Hamburger onClick toggles the sheet open
- Mobile sheet: fixed overlay, full-screen, lists all nav links + CTA, close on link click or backdrop click
- No backdrop-blur on the nav bar background (remove `backdrop-blur-md` or equivalent glass classes)
- Also fix wordmark font: use `var(--font-petrona)` or the CSS variable from next/font (check app/layout.tsx for the var name)

### FIX-2: Demo math reconciliation (simulation-data.ts)
File: components/demo/simulation-data.ts
- The 5 seeded sniper wallets receive: 37500 + 27000 + 18000 + 100000 + 75000 = 257500 tokens
- Total supply: hardcode as 5,000,000 for this demo
- Snipers kept 257500 / 5000000 = 5.15% of supply
- Real buyers got 94.85% -- but the headline says 91.3%
- FIX: Either (a) adjust the hardcoded wallet amounts so the math produces 91.3%, or (b) change the headline to match the actual computed value
- Chosen approach: adjust the wallet amounts so 91.3% is correct:
  - Total supply: 5,000,000
  - 91.3% to real buyers = 4,565,000
  - Snipers total = 435,000 tokens across 5 wallets
  - Recompute: wallet1=120000(85%tax,18000kept), wallet2=90000(85%tax,13500kept), wallet3=80000(85%tax,12000kept), wallet4=110000(50%tax,55000kept), wallet5=140000(50%tax,70000kept) = kept: 168500 of 540000 attempted
  - That gives 168500/5000000 = 3.37% to snipers, 96.63% to buyers -- still not 91.3%
  - EASIER FIX: Change the 5 wallets to have larger totals:
    - Use total supply 3,000,000
    - Set 5 wallets to attempt: 400000, 300000, 250000, 350000, 280000 = 1,580,000 attempted
    - At 85%/50% taxes: kept = 60000 + 45000 + 37500 + 175000 + 140000 = 457500
    - 457500/3000000 = 15.25% snipered, 84.75% real buyers -- closer but not 91.3%
  - SIMPLEST CORRECT FIX: Set TOTAL_SUPPLY = 3,000,000, and adjust final wallets so snipers keep exactly 261,000 tokens (8.7% of 3M), leaving 91.3%. Wallet kept amounts: 30000+22500+15000+87000+106500 = 261000. Work backwards from kept to attempted at each tax rate.
  - The PROTECTION_SCORE should be computed from the data, not hardcoded.

### FIX-3: Verify table duplicate columnKey + overflow
File: components/verify/token-table.tsx
- Fix duplicate `columnKey="lockStatus"` on the Renounced column (should be `columnKey="renounced"`)
- Wrap the desktop table in `overflow-x-auto` container (not overflow-hidden)

### FIX-4: TextAreaField a11y
File: components/start/ (wherever the textarea character counter is)
- Add `id` to the character counter span
- Add `aria-describedby={counterId}` to the textarea
- Use useId() for the id

## P1 Fixes

### FIX-5: Decaying tax story consistency
Files: components/how-it-works/ (phase descriptions), lib/data/mock/data.ts (service descriptions)
- The canonical schedule (from briefs/start.md): 85% block 0-4, 50% block 5-10, 20% block 11-19, 0% block 20+
- Fix how-it-works text to match this schedule exactly
- Fix any service descriptions that say different numbers

### FIX-6: VerdictPanel copy accuracy
File: components/verify/VerdictPanel.tsx
- Change "passed all 8 safety checks" to match what's actually displayed (e.g., "All safety checks passed" or enumerate the 3 checks shown)
- Or: display all 8 checks with checkmarks

### FIX-7: CountdownTimer aria-live
File: components/verify/CountdownTimer.tsx
- Change `aria-live="polite"` to `aria-live="off"` on the per-second updating element
- Instead, add a single `aria-label` on the container: "LP lock expires in [formatted time]"

### FIX-8: Team portrait priority
File: app/about/page.tsx or components/about/
- Add `priority` prop to the above-fold team portrait images (first row, typically first 2)

### FIX-9: Pricing CTA touch target
File: components/pricing/pricing-tiers.tsx
- Ensure the CTA button is min-height 44px (add `min-h-[44px]` or py-3)

### FIX-10: how-it-works page flex layout
File: app/how-it-works/page.tsx
- Wrap the page content in a flex-col min-h-screen layout so footer sticks to bottom

### FIX-11: Shared footer upgrade
File: components/ui/footer.tsx
- Bring it up to home footer quality: add the Sentinel Forge tagline, shield mark, 3 nav columns, contact email
- The home page uses site-footer.tsx which is richer; the shared footer used by 6 other pages is weaker

## P2 Fixes (fix-if-time)

- FIX-12: index-as-key in mapped lists (4 places) - add stable ids
- FIX-13: Etherscan link label varies by chain (show "View on BscScan" for BSC, etc.)
- FIX-14: CopyAddress add isSecureContext guard (fall back to execCommand)
- FIX-15: nav background token explicit scoping

## Fix Groups (for parallel execution)

- **Group A**: FIX-1 (nav-bar.tsx only)
- **Group B**: FIX-2 (simulation-data.ts + demo summary-panel.tsx)
- **Group C**: FIX-3 (token-table.tsx) + FIX-4 (start textarea)
- **Group D**: FIX-5 + FIX-6 (content copy fixes)
- **Group E**: FIX-7 + FIX-8 + FIX-9 + FIX-10 + FIX-11 (a11y + layout + footer)
