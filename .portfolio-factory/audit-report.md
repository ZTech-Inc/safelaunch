# Phase 6 Audit Report

## P0 Bugs (ship blockers)

1. **Mobile nav menu is a dead button.** `components/ui/nav-bar.tsx:46` The hamburger button has no `onClick`, no controlled state, and no drawer/sheet rendered behind it. On screens below `md` (768px), the only navigation is a non-functional button. Affects every page.

2. **Duplicate `columnKey="lockStatus"` on two sort headers.** `components/verify/token-table.tsx:291,295` The "Lock status" and "Renounced" columns both bind `columnKey="lockStatus"`. Clicking "Renounced" sorts by lock status, not by `ownerRenounced`. Sorting by "Renounced" is broken.

3. **`TextAreaField` character count is not linked to the textarea via `aria-describedby`.** `components/start/start-fields.tsx:196-208` The `count` span has no `id`, so screen readers never announce the character limit or the approaching-max warning. A user relying on a screen reader cannot tell when their brief is nearing the cap.

4. **Sticky search bar on `/verify` produces double-sticky collision with nav.** `components/verify/token-table.tsx:186` The search bar sticks at `top-[64px]`, which assumes the nav is exactly 64px tall. If the nav ever reflows (e.g., font scaling), the search bar overlaps the nav or leaves a gap. Also, the sticky bar uses `-mx-[clamp(...)]` negative margin to bleed full-width, but if the parent `Container` padding changes this bleeds incorrectly on narrow screens.

## P1 Issues (high impact, fix in Phase 7)

1. **`how-it-works` page missing outer wrapper `div` with layout context.** `app/how-it-works/page.tsx:463` Returns `<>...</>` (a fragment) directly. Every other page wraps content in `<div className="flex min-h-screen flex-col ...">`. Without a flex column wrapper, `<main className="flex-1">` has no flex parent to expand against, so the footer does not stick to the bottom on short content.

2. **Desktop token table wrapper has `overflow-hidden`, not `overflow-x-auto`.** `components/verify/token-table.tsx:266` The outer `div` uses `overflow-hidden`. The table is `table-fixed` with percentage columns, which guards against most overflow, but on any narrow-ish lg viewport (1024-1100px) the 9-column layout can clip. Should be `overflow-x-auto` for defense.

3. **`CountdownTimer` aria-live region announces every tick to screen readers.** `components/verify/CountdownTimer.tsx:93` `aria-live="polite"` on a span that updates every second causes a screen reader to announce the new value approximately every second, which is extremely disruptive. The countdown is reference data: the value should be exposed as a static label, with `aria-live` removed or the live region scoped to announce only on major threshold crossings (e.g., once the lock expires).

4. **`ComparisonTable` on mobile: sticky left column background alternates per row using computed class, but the `group-hover` override does not match the two alternating backgrounds.** `components/pricing/comparison-table.tsx:96-100` The sticky feature-name `<th scope="row">` uses `even:bg-[...]` / `odd:bg-[...]` classes but these are runtime-computed via index, meaning Tailwind cannot purge-extract them correctly unless they appear as complete strings. Verify the class names appear as literal strings in the source (they do appear literally), but the `group-hover:bg-[var(--color-panel-sunken)]` override only targets one state, so the alternating pattern may bleed through on hover at narrow widths.

5. **`pricing-data.ts` hardcoded content (comparison rows, checklist, FAQ) bypasses the adapter.** `components/pricing/pricing-data.ts:81,114,164` `COMPARISON_ROWS`, `LAUNCH_CHECKLIST`, and `PRICING_FAQ` are static module-level arrays. Per the architecture, all content should flow through `getAdapter()`. These cannot be swapped to a real data source without code changes. Low urgency for a portfolio piece, but a real client would need these in the adapter.

6. **NavBar background token on dark pages.** `components/ui/nav-bar.tsx:20` The nav uses `bg-[var(--color-ground)]/90`, which resolves to the light page ground. On dark-themed pages (`/`, `/about`, `/demo`) that set `data-theme="dark"` on the wrapping `div`, the nav is a child of that wrapper, so `--color-ground` resolves to the dark ambient ground. This works by accident today because the nav has no explicit theme scope, but it could break if `data-theme` is ever hoisted above the nav's parent or the token is renamed. Confirm the token resolves correctly against the OKLCH custom property definitions.

7. **Team portrait images missing `priority` on above-fold cards.** `components/about/team-grid.tsx:54` The four portrait images are above the fold on `/about` (they are the first visible content below the mission statement on most viewports) but do not set `priority`. This delays LCP for a dark page that already has a heavy background.

## P2 Issues (minor, fix if time allows)

1. **`key={i}` (index as key) used in four places.** `components/home/testimonials.tsx:128`, `components/start/step-indicator.tsx:26`, `components/about/origin-story.tsx:30`, `components/how-it-works/phase-section.tsx:54`. These are all static lists that never reorder, so there is no practical bug today, but the pattern is incorrect idiom.

2. **`how-it-works` content arrays (`phase1Paragraphs`, `specItems`, `faqItems`) are hardcoded in the page module.** `app/how-it-works/page.tsx` Follows the same pattern as `pricing-data.ts`: fine for a portfolio piece, but not adapter-swappable.

3. **`CountUpStats` reads DOM by id (`document.getElementById`) imperatively rather than via React refs.** `components/about/CountUpStats.tsx:46` Works correctly but is fragile: if any `id` (`stat-tokens`, `stat-eth`, etc.) is renamed in the markup without updating this component, the count silently fails. Prefer passing a ref from the parent or co-locating the stat data.

4. **`VerdictPanel` Etherscan link always says "View the contract on Etherscan"** even for BSC (BscScan) and Solana (Solscan) tokens. `components/verify/VerdictPanel.tsx:140` The label should vary by `token.chain`.

5. **`copy-address.tsx` uses `navigator.clipboard` without `window.isSecureContext` guard.** `components/verify/copy-address.tsx:45` `CopyButton.tsx` already guards with `navigator.clipboard && window.isSecureContext`, but `CopyAddress` does not. Clipboard API fails silently in non-secure contexts, which is fine since there is a try/catch, but the guard communicates intent and prevents a lint/strict-mode warning.

6. **`pricing-tiers.tsx` CTA button is a `<Link>` not a `<Button>`, so it does not inherit focus-ring from the Button primitive.** `components/pricing/pricing-tiers.tsx:124` It sets `focus-visible:shadow-[var(--shadow-focus-ring)]` manually via Tailwind, which is correct, but the sizing uses `py-3.5` (14px top/bottom + text = 40px total at default font size, just under 44px). Increase padding to `py-4` to clear the 44px minimum.

7. **`how-it-works/phase-section.tsx` uses `key={i}` for paragraph nodes.** Same as P2-1.

## Clean Areas

- **Adapter discipline**: all 8 pages route data through `getAdapter()`. No page directly imports mock seed data.
- **Server action validation**: `app/start/actions.ts` re-validates all required fields and enum values server-side, independent of client state. `InquiryInput` is fully typed.
- **CountdownTimer SSR**: correctly starts as `null` (shows fallback) and hydrates without mismatch. Handles past dates gracefully (renders "Unlocked").
- **GSAP wiring**: `ShieldAssemblyMotion` uses `useGSAP + gsap.context()` cleanup correctly; `gsap.matchMedia()` gates both the full timeline and the reduced-motion path; the cleanup returns `mm.revert()`.
- **Framer Motion**: `LazyMotion + domAnimation` used in every animated component (`hero`, `start-wizard`, `anti-bot-demo`, `pricing-tiers`). No full `framer-motion` import leaks.
- **Form fields**: `start-fields.tsx` provides explicit `<label htmlFor>` for every control, `useId()` for stable ids, `aria-invalid`, `aria-describedby` for error/helper text, and `min-h-11` touch targets throughout.
- **Color-only information**: `AdminFunctionsTable` uses icon + text + color for status; `VerdictPanel` verdict items include `sr-only` text ("confirmed" / "pending") beyond color; `ComparisonTable` uses unicode checkmark/cross plus `sr-only` text.
- **Error states**: `/verify` has a proper empty search state (`EmptyState`); `/verify/[token]` serves `VerifyNotFound` on missing slug; `/start` surfaces inline field errors with `role="alert"`; demo simulation errors are not thrown (pure client-side computation, no external calls).
- **Demo simulation**: `runSimulation` is pure; the `reduce` guard skips all `setTimeout` stagger and jumps to complete state immediately under `prefers-reduced-motion`.
- **`next/image`**: hero background uses `priority + sizes="100vw"` correctly. Team grid uses descriptive `alt` from `lib/images.ts`.
- **Dialog primitive**: uses `@base-ui/react/dialog` which handles Escape-to-close and focus trap out of the box.
- **`AntiBotLog` tables**: `overflow-x-auto` container present; mobile card view below `sm` breakpoint.
