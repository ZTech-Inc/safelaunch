# PRODUCT.md, SafeLaunch (Sentinel Forge)

This document is derived from `BRIEF.md` (the detailed brief authored by the client, Sentinel Forge) and the binding rulings in `.portfolio-factory/client-decisions.md`. It formalizes a real brief; it is not synthesized from a sparse prompt. SafeLaunch is the service website Sentinel Forge sells their "safe launch" packages on and proves they work.

## Register

**brand.** This is a services and studio portfolio site: the design is the product. The site itself has to do the selling and the reassuring. Its job is to make a frightened, non-technical founder feel safe enough to launch a token, and to let a skeptical community member independently confirm a token is not a rug. The craft of the surfaces (the live verification page, the anti-bot demo, the warmth of the type and palette) is the conversion asset and the trust moat, not decoration around it.

## Users

**Priya Anand, first-time meme-token founder (primary).** 26, runs a roughly nine-thousand-person community around an art-and-internet-culture meme. Not technical, never written Solidity, does not want to. She wants to give her community a token but is genuinely scared: she has watched two communities get wrecked (once a hidden mint, once snipers dumping on launch day) and is terrified of being branded a scammer for something she would never do. She does not know the words "renounce" or "honeypot" but understands "nobody, including you, can secretly print more of this" and "your real fans get the tokens, not the bots." She needs the site to talk to her like a smart adult who happens not to be an engineer, to make her feel protected, and to give her a page she can paste into her Discord that makes her look trustworthy. If it feels like jargon or a crypto-casino, she leaves. She wants STANDARD or PREMIUM. If she does not feel safe, nothing else matters.

**Marcus Boateng, skeptical community member doing due diligence (gatekeeper).** 31, an engineer in an unrelated field, semi-technical, the person Priya's community trusts to "check if this is legit." He opens the verification page at midnight and actually reads it. He needs the proof to be real and inspectable, not a screenshot: the actual contract address, a working explorer link, confirmed verified source, confirmed renounced ownership, the locker contract and the real unlock date he can verify himself. If the verify page is pretty checkmarks with no links to the underlying truth, he calls it out publicly and the launch dies. He never pays a cent, but he decides whether the community trusts the token. The verification surface has to win him.

**Devon Cole, second-time utility-token founder who got burned (high-value buyer).** 38, technical-adjacent (can read a contract on Etherscan, cannot write one), launching a token for a real SaaS product with a community. His last launch with a cheap freelancer shipped a function he did not understand, he got accused of planning a rug, and it nearly killed the product. He is back, paranoid, and willing to pay for safety done right. He reads everything: the pipeline, what each tier actually includes, whether the audit is real, whether the anti-bot logic is genuine or theater. He wants PREMIUM "Guarded Launch" and probably the monitoring retainer. The depth pages must satisfy his scrutiny.

**Sasha Veidt, Sentinel Forge launch-ops (internal, operational user).** The studio's launch-ops lead, who uses the site as a working tool: she sends the verification link to clients and their communities, points scared founders at the checklist before a call, and walks founders through what the protection caught after launch. She needs the verify page shareable and impossible to misread, legible on a phone (most community members open it on mobile), and the checklist to read like a calm, complete plan, not a marketing list.

## Product Purpose

The problem: there is a dangerous gap between "I have a token idea" and "I have a contract on mainnet nobody can credibly call a rug." Two preventable catastrophes keep landing on honest, non-technical founders. First, a cheap freelancer quietly ships a contract with an owner-only mint or a honeypot sell-block, the community finds it, and the founder is publicly branded a scammer for code they never understood. Second, an honest founder launches a clean token, forgets sniper protection, and bots buy a large share of supply in the first blocks and dump on real holders before lunch. Both founders did nothing malicious; both got destroyed.

For whom: the least technical person in crypto, a first-time founder who is scared and skeptical and has been burned or watched friends get burned, plus that founder's community (who must be able to verify the token themselves) and the occasional technical advisor brought in to vet the studio.

How: SafeLaunch is Sentinel Forge's productized offering, a reusable hardened token template (ERC-20, BEP-20, SPL) plus a launch process that yields a token any holder can independently verify is not a rug and was not eaten by snipers. The website converts a scared founder into a booked launch by doing four things on screen. It names the fear plainly (hidden mint, honeypot sell-blocks, rug accusations, sniper bots) and shows the studio understands it. It proves the contract is clean with a live, public Token Verification page that reads on-chain-style state and gives a plain-language verdict. It proves the anti-bot protection actually works with an interactive demo and a caught-sniper dashboard. It makes starting easy and safe with plainly priced tiers, a visible launch checklist, and an intake flow with no sales gauntlet. The governing thesis, borrowed from physical security: a launch is not safe because you promise it is; it is safe because anyone can check, and the dangerous parts were never built in. Proof, not promises.

## Brand Personality

Five adjectives, made concrete.

**Protective.** The brand stands between the founder and the people who would hurt them (scammers, snipers, accusers). The felt presence is a good locksmith or a trusted contractor: competent and reassuring, never a salesman. Concretely, copy is on the founder's side and the surfaces are engineered to defend her reputation, not to upsell.

**Plain-spoken.** It refuses jargon as a default. It explains "renounce ownership" as "nobody, not even you, can change the rules later" before it ever uses the word. Clarity is treated as a safety feature: a plain-language verdict leads every proof, with the technical detail underneath for those who want it.

**Warm.** It genuinely likes non-technical founders and does not condescend. Encouraging, human, a little kind, the opposite of crypto-elitist. Concretely, this shows up in skin-temperature warm neutrals (every neutral carries a warm hue 60 to 85, never slate or blue), a characterful humanist serif speaking the headlines, and microcopy that sounds like a calm expert who respects you.

**Exacting.** Under the warmth is real rigor. When it shows the proof it is precise, inspectable, and complete: real checksummed addresses, working explorer deep links, the literal on-chain values in monospace, a real ticking unlock countdown. Warmth without competence would be empty; the competence is what earns the warmth.

**Calm.** The whole point is to lower a frightened person's heart rate. No hype, no urgency manipulation, no rocket emojis, no "100x." Steady, confident, unhurried. Concretely, motion is gentle and earned (the vault-click resolution, the quiet countdown tick), density is generous, and the page never rushes the reader.

## Anti-references

The site must not look or feel like any of these, and each is enforceable on sight.

**A crypto launchpad or casino.** No neon-green-on-black, no glowing terminal aesthetic, no rocket or moon emojis, no animated coins, no "presale ends in 00:14:22" pressure timers, no degen-hype tone. The entire emotional job is the opposite of a casino. Actionable: zero urgency timers anywhere; the protective green stays low-chroma and grown-up, never a casino go-button.

**The Linear / Vercel dark-startup look.** No slate-and-glow, no purple-blue gradient hero, no glassy floating cards on charcoal, no backdrop-blur glass, no glowing edges. That look reads as "another crypto SaaS" and undercuts the warmth. Actionable: warm-dark only (warm near-charcoal with a clay undertone), no glassmorphism, no floating-card drift.

**A Webflow / template marketing site.** No generic three-up feature cards with line icons marching down the page, no "trusted by" logo wall of companies that did not consent, no stock-photo hero, no copy like "Empowering your launch journey" or "the future of safe tokens." Actionable: compose with intent, write real specific copy, use the original motif system instead of templated card rows.

**The four sibling studios' aesthetic.** This must not be mistaken for cinnabar, sourcewright, failband, or substrata: no engineering datasheet, no oscilloscope manual, no certificate-of-authenticity ledger, no network-operations field manual, no riso-printed record sleeve, no ink-on-graph-paper, no sharp-cornered spec-sheet rigor, no single-vermilion-seal-on-bone, no mono-as-the-brand-voice. Actionable: go warmer, rounder, more human; serif-and-sans led, generously rounded, warm protective palette; mono is scoped strictly to on-chain data.

**Corporate-fintech-blue trust theater.** No navy-and-light-blue "serious financial institution" palette, no padlock clip-art, no suited-handshake or shield-clip-art imagery. Trust comes from real proof and warmth, not from looking like a bank. Actionable: the shield is ours and handcrafted in SVG, never a stock glyph; the palette is warm, never fintech-cool.

**Cutesy / childish meme aesthetic.** Even though the buyer launches meme tokens, the studio is the calm grown-up in the room: no Comic Sans energy, no doge, no balloon 3D, no geometric-round "cute" softness. Actionable: rounded here means substantial and holdable (a safe's handle, a river stone), not childish-bubbly.

## Design Principles

Five strategic principles. Each states the why, not a visual rule.

**Proof, not promises.** Every safety claim is backed by something the visitor can independently inspect (a real checksummed address, a working explorer deep link, a real ticking unlock countdown, the literal on-chain values), because trust here is earned by verifiability, not asserted by green checkmarks. Pretty checkmarks with no links is the death of the concept.

**Lower the pulse first.** The first emotional job on every surface is to calm a frightened person, so plain-language reassurance leads and technical depth follows underneath; warmth, generous space, and gentle motion are in service of helping a scared founder exhale before she has to think.

**Name the fear, then dissolve it.** Naming the founder's specific dread out loud (hidden mint, honeypot, rug accusations, snipers) is itself reassuring, so the site speaks the fear plainly and then shows, on screen, that each one is impossible to stumble into, because a danger you can see handled is a danger that no longer controls you.

**Respect the non-technical buyer.** The least technical person in the room is the primary audience and she is treated as a smart adult, never condescended to and never sold to like a degen, because the studio's whole differentiator is that it likes and respects frightened first-timers, and the copy, the clarity, and the absence of jargon have to prove that respect.

**Make the protection visceral, not abstract.** The signature surfaces let the visitor watch safety happen rather than read a claim (snipers caught one by one in the demo, the verification verdict seating with a vault-click), because the abstract promise of "we protect you" only becomes believable when a scared person sees the threat get stopped with her own eyes.

## Accessibility & Inclusion

Specific commitments, carried in both the warm-dark and warm-light themes.

**AAA body text where feasible, AA everywhere as the floor.** Body text targets the AAA 7:1 contrast ratio where feasible and never drops below AA 4.5:1 anywhere, in both themes; the warm-clay-cream-on-warm-deep and warm-near-black-on-warm-cream pairings are verified to clear this. Because the protective green is deliberately low-chroma and calm, any green-on-ground or text-on-green use is contrast-checked and falls back to the darker green variants for text and borders.

**Color is never the only signal.** Every safety state (clear, partial, danger) carries an icon, a text label, and a shape, not just green, honey, or coral, so a colorblind skeptic can read the verdict. This is a trust requirement, not only compliance: the proof must be legible to everyone who has to decide whether to believe it.

**Reduced motion is fully honored.** `prefers-reduced-motion` is respected for the vault-click resolution, the shield assembly on Home, the anti-bot demo playback, and all reveals, which render directly to their resolved and seated states with no animation. The demo stays fully usable with motion off: the dashboard data and the protection on/off comparison are present statically.

**Mobile-first and reachable proof.** The verification page is fully legible and complete at 375px (it is read on phones by the people deciding whether to trust the token), touch targets are at least 44 by 44px, and every interactive control (the intake wizard, the demo controls, the theme toggle) is fully keyboard operable with a visible warm focus ring, never a default-blue outline.
