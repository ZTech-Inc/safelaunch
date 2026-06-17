# Phase 6 Critique Report

## Overall Assessment
The site genuinely lives in the locksmith's back room: the warm-deep/warm-light split, Petrona-led headlines, and the strict mono-for-on-chain-data discipline read as a confident professional, not a launchpad. The strongest success is the verify detail page and its vault-click reveal, which earns its motion and leads with plain-language verdict over proof exactly as the brief demands. The biggest gap is that the proof-not-promises thesis is undercut by numbers that do not reconcile (the demo) and a mobile navigation that does not work, both of which the skeptics this site is built for would catch in the first minute.

## P0 Issues (must fix before shipping)
1. **Mobile nav is a dead button.** `components/ui/nav-bar.tsx` renders a hamburger with no `onClick`, no state, no sheet ("Mobile menu button placeholder"). Below `md`, every page except Start has zero working navigation. The brief is explicit that Sasha and community members read this on phones; this alone is a reject.
2. **The demo math does not reconcile, and the headline number is invented.** `simulation-data.ts` hardcodes `PROTECTION_SCORE = 91.3`, shown as the summary headline "91.3% of supply reached real buyers." The actual seeded wallets compute to snipers keeping 4.84% of supply, i.e. 95.2% reached real buyers, and 71.4% of attempted intercepted. 91.3 derives from no visible figure. The file comment claims "every on-screen number reconciles"; it does not. Marcus and Devon are written into the brief specifically to audit this, and it fails.
3. **`backdrop-blur-md` on the nav bar.** `nav-bar.tsx` uses `bg-[var(--color-ground)]/90 backdrop-blur-md`. DESIGN.md names backdrop-blur glass an instant send-back (the Linear/Vercel cliché). It sits on top of every page.

## P1 Issues (high value, fix in Phase 7)
1. **Brand wordmark renders in the wrong font.** `nav-bar.tsx:25` and `footer.tsx:18` style "SafeLaunch" with `font-serif`, but the theme defines no serif family, so Tailwind falls back to Georgia/ui-serif rather than the loaded Petrona (`--font-heading`). The wordmark is off-brand on every page. Use `font-heading`.
2. **The decaying-tax story contradicts itself across pages.** how-it-works says 30% at block 0 falling 6pts/block to 0 by block 5. The demo (`DECAYING_TAX_SCHEDULE`, seed `decayingTaxPercent`) says 85% through block 5, 50% to block 20, 0% by block 51. `launches` seed says "75% decaying tax." A technical buyer reading both pages sees three different products.
3. **PREMIUM review described two incompatible ways.** how-it-works FAQ: "a basic security review by a third-party contract reviewer." pricing comparison + FAQ: "Basic Slither and Mythril security scan." Automated tooling and a human reviewer are not the same claim; pick one.
4. **VerdictPanel claims more checks than it shows.** `VerdictPanel.tsx` sub-line: "passed all 8 safety checks," but only 3 verdict lines render in that panel. The 8 lives in the admin table further down. A reader counts three. Either reconcile the number to what is on screen or label it ("3 headline checks; full 8-function audit below").
5. **The shared Footer is a stub on six of eight pages.** `components/ui/footer.tsx` (used by verify, how-it-works, pricing, demo, about) is a thin three-column block, while home ships the rich `SiteFooter` with the shield mark and studio line. DESIGN.md asks the footer to carry the real explorer/locker names (Etherscan, UNCX, Team Finance); the stub carries none. Promote SiteFooter to shared.
6. **No active-route indicator in the nav.** DESIGN.md specifies a soft green underline or warm dot on the active route; `nav-bar.tsx` has none (no `usePathname`). The user never knows where they are.
7. **A persona name leaks into the testimonials.** `data.ts` testimonial author "Priya Anand / ARTBLOCK" is verbatim the primary persona from PRODUCT.md. Anyone with both documents sees the seam; rename the testimonial author.

## P2 Issues (nice-to-have, fix if time allows)
1. **Centered-everything creeps in.** how-it-works `CtaStrip`, verify `[token]` final CTA, and the About mission/CTA all center heading + body + button. DESIGN.md lists centered symmetry as a don't. The verdict island earns its center; the marketing CTAs do not all need it.
2. **Two near-duplicate shield SVGs** (`home/shield-seal.tsx` and `verify/signature-seal.tsx`) with different geometry. Fine for now, but the silhouettes differ enough to read as two marks; unify in the extract phase.
3. **Demo "Tax revenue ... burned or sent to a community treasury"** introduces a mechanic shown nowhere else; either support it on how-it-works or cut it.
4. **how-it-works hero** ("Safe is not a claim. It is a construction.") is the one place a sentence fragment pair feels slightly slogan-like next to the otherwise plain voice; minor.

## What's Working Well
1. **The verify detail page** (`app/verify/[token]`, `VerdictPanel`, `WhatThisMeans`, `AntiBotLog`): plain verdict first, real addresses, working explorer links, live countdown, every state carrying icon+label+shape. This is the thesis, executed.
2. **The vault-click motion** (`ShieldAssemblyMotion.tsx`): one sanctioned overshoot, honey (never coral) for partial, full reduced-motion collapse to seated. Earned, not theatrical.
3. **The start wizard** (`start-wizard.tsx`, `step-*`): no sales gate, in-voice errors, keyboard-operable, aria-disabled-not-blocked. Respects the non-technical buyer concretely.
4. **Team bios and testimonials** (`data.ts`): specific roles, cities, dated outcomes ("3 sniper wallets caught and taxed at block zero," "verified in 11 minutes"). No AI-slop superlatives.
5. **how-it-works depth** (`phase-section`, accordion, SVG diagrams): real Solidity names in mono, the absent-functions-crossed-out diagram, the decaying-tax curve. Satisfies Devon, the way the brief wants.

## Copy that needs rewriting
- Demo summary headline, "91.3% of supply reached real buyers" -> compute from the run: "95.2% of supply reached real buyers" (and delete the hardcoded `PROTECTION_SCORE`, derive it).
- `VerdictPanel` sub-line, "This token passed all 8 safety checks" -> "This token cleared every safety check. The three headline results are below; the full eight-function audit follows."
- how-it-works hero `h1`, "Safe is not a claim. It is a construction." -> acceptable, but if softened: "Safe is not something we promise. It is something we build in." (keeps the voice plainer).
- About `CredibilityStrip` + `AboutCta` both assert "143 tokens" while TeamGrid says "Three years of launches"; keep 143 but make the verify index copy ("Every token we have launched") not read as the complete set when only a sample is listed: "A sample of the tokens we have launched, each with its full public record."
- pricing comparison row "Basic Slither and Mythril security scan" vs how-it-works "third-party contract reviewer" -> unify to one claim across both pages.
