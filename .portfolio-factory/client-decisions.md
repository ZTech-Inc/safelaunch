# Client decisions log, SafeLaunch (Sentinel Forge)

This is the design authority's memory across spawns. Read it first, append rulings before returning, stay consistent.

## 2026-06-14, invent: project established

**Project:** SafeLaunch, the service website for Sentinel Forge (a five-person token-engineering / launch-safety studio).
**One-line concept:** A warm, human, anti-crypto-casino service site that makes a scared non-technical founder feel safe enough to launch a token, with a live verification page anyone can inspect and an interactive anti-bot demo that shows snipers getting caught.
**Domain:** web3.
**Slug suggestion:** `safelaunch`.
**Surfaces:** Home (`/`), How Safe Launch Works (`/how-it-works`), Token Verification (`/verify` + `/verify/[token]`), Anti-Bot Demo (`/demo`), Pricing & Tiers (`/pricing`), About (`/about`), plus the intake flow (`/start`).

### Aesthetic combination chosen (so a future me / a future sibling deliberately differs)
This is a **warm, deep-and-rounded, protective "safe-room / workshop" aesthetic**: generously rounded corners (pill buttons welcome), a committed warm palette (warm deep ground, a calm grown-up protective green-teal primary, warm honey/amber secondary, warm coral-red for semantic alarm only), a warm experience that leans deep-and-warm for emotional surfaces and warm-light for the proof/reading surfaces (driven by mood and legibility), a **warm characterful display face leading** (humanist serif or soft high-personality display) with a friendly readable body and mono scoped strictly to on-chain data, generous editorial layout (NOT a visible engineering grid) that tightens into clean rounded panels where the data lives, a warm original SVG shield/lock/seal motif system over photography, and gentle reassuring motion with the verification reveal (a calm vault-click-into-place) and the anti-bot playback as the signatures.

**Deliberately different from the four web3 siblings**, which collectively own: paper / datasheet / oscilloscope-manual (sourcewright), certificate-of-authenticity ledger ink-on-bone + vermilion (cinnabar), network-ops field manual ink-on-paper + green/amber/red signals (failband), riso-printed record sleeve warm marigold/coral (substrata). Those are all sharp-to-near-square, muted-or-riso, mono/grotesque-led, engineer-audience. SafeLaunch goes the opposite way: rounded, warm-protective-palette, serif/display-led, non-technical-scared-founder audience. A future sibling should differ from BOTH this and the four prior ones.

---

### Visual vision (copied from BRIEF.md, the anchor)

I want this to feel like a safe room and a trusted craftsperson's workshop, the calm, warm, solid feeling of a good locksmith's shop or a private bank's quiet consultation room, brought to the web with real warmth and zero crypto. The job of the visuals is to lower a frightened person's pulse and make them feel protected and respected. If you cropped a screenshot, the honest guess should be "a premium, human, trustworthy service brand," and you should never guess "crypto launchpad," and it must not be mistaken for any of the four sibling studios' work.

This is a different client from the recent siblings, so I am deliberately moving off their shared territory (paper, datasheet, instrument, ledger, certificate, riso-sleeve; sharp-to-near-square corners; muted single-accent ink-on-bone; senior-engineer audience). The buyer here is the least technical person in the room and she is scared. The aesthetic has to be the warm, rounded, reassuring opposite of a spec sheet.

Deliberate position on each axis, a combination chosen to be hard to guess from "web3 token launch":

- Corner radius: generously, confidently rounded. Soft, friendly, substantial radii on cards, buttons, panels, and the verification badges, the rounding of a well-made physical object you want to hold, a safe's handle, a smooth river stone, a premium app on a phone. Pill-shaped primary buttons are welcome. This is the single most direct break from the sharp-cornered siblings, and it is doing emotional work: rounded reads as safe and kind, sharp reads as clinical. Nothing knife-edged.
- Color temperature and saturation: warm, deep, and reassuring, with a committed protective palette doing real work. Not muted-restraint-as-reflex and not drenched-neon. The ground is a warm, deep, soft surface, think the warm near-charcoal of a dim, safe room, or a warm clay-cream in the lighter moments, never cold slate and never pure white or pure black. The primary accent is a confident, calm protective green-teal, the color of safety and "all clear," but a warm, grown-up, sage-to-teal green, emphatically not terminal-neon and not DeFi-mint. A warm honey / amber is the secondary, carrying warmth, highlights, and the human moments. For the rare semantic alarm states (a caught sniper, a danger explained), a warm coral-red, used sparingly and never as decoration. The palette should feel like a trustworthy brand chose it on purpose, saturated enough to feel committed and alive, warm enough to feel human. This is the opposite of both the siblings' muted ink-on-paper and the category's neon-on-black.
- Theme: a committed warm experience, leaning deep-and-warm where the mood is reassurance, with designed lighter surfaces where reading and proof want air. Decided by the scene, not by toggle-reflex. The Home and emotional surfaces can live in a warm, deep, safe-room register (warm dark that never tips into crypto space-black); the verification page and the reading-heavy surfaces (how-it-works, pricing) may breathe in a warm light register for legibility and openness, because a proof you can read clearly is itself reassuring. Whichever modes ship must both be fully designed, and any dark surface must use true warm-dark assets, never a light texture floating on charcoal. Open on exactly which surfaces go light vs. deep, as long as it is driven by mood and legibility and the warmth is unbroken across both.
- Type feel: editorial and humane, a warm display face doing real, large work, not a mono-led data sheet. This is another deliberate break from the siblings, where mono and grotesque rigor led. Here the lead voice is a characterful, warm display face (a humanist serif with real warmth, or a soft high-personality display, something that feels trustworthy and human at large sizes, the way a thoughtful private-service brand or a good book jacket feels), doing genuine headline work. The body is a sturdy, friendly, highly readable text face with personality, because non-technical founders read these words to calm down. Monospace is scoped strictly to on-chain data (addresses, hashes, unlock timestamps, parameters) on the proof surfaces, an instrument for the data, never the brand's voice and never the body. The design process picks the actual faces off a real catalog, avoiding the reflex list (no Inter, DM Sans, Space Grotesk, Plus Jakarta, Syne, IBM Plex anything, Outfit, Instrument, Manrope, Fraunces, Playfair, Cormorant, and friends).
- Layout system: warm, generous, editorial, with structure where the proof lives. Not a strict visible engineering grid (that is sibling territory) and not loose sprawl. A confident, spacious, human editorial layout on the emotional surfaces, with real composition and breathing room that signals calm and premium. Where the data lives, the verification page and the caught-sniper dashboard, structure tightens into clean, legible, well-aligned panels and tables, but still warm and rounded, never clinical SaaS and never spec-sheet-cold. Density is generous and reassuring where the argument lives, organized and complete where the proof lives.
- Density and imagery weight: comfortable, premium, and human, leaning on warm motif and real data over photography. This is a calm, generous experience, not an information-dense instrument. The hero and emotional surfaces lean on a warm, original motif system rendered in SVG, the visual language of safety and protection done with warmth: a shield / seal that feels handcrafted rather than corporate, a lock that reads as reassurance not clip-art, soft protective shapes, gentle depth and warm shadow. The proof surfaces lean on the real data, beautifully presented (the verification badge, the lock countdown, the dashboard). If photography appears, it is warm and human (the five-person team on About, real and warm, never stock-handshake or stock-developer-at-laptop). Absolutely no rendered 3D coins, no neon node-graphs, no gradient-mesh blobs, no padlock clip-art, no rocket imagery.
- Motion feel: gentle, reassuring, and earned by the proof, with one signature. Most of the site is calm and still, with soft, unhurried transitions that feel safe (nothing snappy, nothing bouncy, nothing aggressive). The signature motion is the verification reveal and the anti-bot playback: when the verify page confirms a token is clean, the checks resolve and the safety verdict settles in with a calm, confident, satisfying click-into-place feeling, like a vault door closing gently and securely, reassuring rather than flashy. The anti-bot demo plays back the launch blocks with a steady, believable rhythm, snipers flagged and handled one by one, the protected-supply number climbing calmly, the decaying-tax curve easing down, reading like a real protected launch and not a hype animation. The live unlock countdown ticks quietly. A single restrained, orchestrated page-load on Home. No parallax drift, no floating cards, no neon pulse, no urgency timers.

The mood as one physical scene: it is late, and a first-time founder who has watched friends get rugged is sitting on her couch with her phone, scared to launch and scared not to. She opens this site and it feels like walking into a warm, quiet, well-made room where a calm expert says "I understand exactly what you are afraid of, and here is the proof that none of it can happen to you," and then shows her, on a page she can hand to her whole community, that nobody can secretly print more, the liquidity is locked until a date she can see ticking, and the bots that tried to steal from her people got caught. She exhales, and for the first time she feels safe enough to do this.

What I care about most: the warmth must be real and the founder must feel protected and respected, never condescended to and never sold to like a degen; the proof on the verify page must be genuinely inspectable (real addresses, real explorer links, a real ticking unlock countdown), not a pretty graphic with fake checkmarks; the anti-bot demo must read as a real protected launch; the protective palette must stay warm and committed and never tip into neon or crypto-casino; the corners must be genuinely rounded and the whole thing must feel human. Open on: the exact faces (as long as warm, characterful, and off the ban list), the precise warm-green / honey / coral values, exactly which surfaces go warm-deep vs. warm-light (as long as driven by mood and legibility), the specific shield / lock motif treatment, and the exact data-viz forms on the dashboard, as long as none of it drifts toward any anti-reference.

---

### Reject on sight (copied from BRIEF.md)

- Crypto-casino / neon energy: neon-green-on-black, glowing terminal aesthetics, rocket or moon emojis, animated coins, a "presale ends in 00:14:22" urgency timer, or any degen-hype tone. Instant send-back.
- The convergence trap or the sibling look: sharp-cornered spec-sheet rigor as the dominant feel, ink-on-graph-paper, a single-vermilion-seal-on-bone certificate, a network-ops field manual, a riso record sleeve, or mono-as-the-brand-voice. If it could be mistaken for cinnabar, sourcewright, failband, or substrata, it is wrong.
- Padlock clip-art or fintech-blue trust theater: a stock padlock icon, a navy-and-light-blue "serious bank" palette, a suited-handshake or shield-clip-art hero, or any trust-by-costume instead of trust-by-proof.
- Template / AI-slop tells: identical three-up feature cards with line icons marching down the page, a "trusted by" logo wall, a paragraph of body copy stuffed into a card, a colored div or a broken image where a real motif or photo should be, or copy like "Empowering your launch journey" / "the future of safe tokens."
- Fake proof: a verification page that is just pretty green checkmarks with no real address, no working explorer link, and no live unlock countdown, or an anti-bot demo that reads as a decorative animation rather than a believable protected launch. The proof must be real and inspectable, or the whole concept is dead.
- An em dash anywhere.

---

### Note on a stray pre-existing file
On this invent spawn, a `BRIEF.md` for an unrelated "Halyard / Aphelion Labs" launch-engineering concept and a `client-decisions-seed.md` were present in the project directory (not matching my SafeLaunch seed assignment). I overwrote `BRIEF.md` with the SafeLaunch brief as assigned. If a future spawn finds `client-decisions-seed.md`, treat it as stale/foreign unless it references SafeLaunch or Sentinel Forge.

---

## Discovery Interrogation — 2026-06-14

These are binding rulings. They translate the brief's "Visual vision" into committed, buildable specifics so the facilitators can derive PRODUCT.md, DESIGN.md, and the shape briefs without asking me again. Where the brief left me "open," I am now closing it. Nothing here may drift toward an anti-reference.

### 1. Brand-voice words (3 physical adjectives for typeface selection)

**Warm, sturdy, considered.**

- **Warm** as in skin-temperature, not cool: ink that feels handwritten-adjacent, open apertures, humanist (not geometric, not grotesque) construction. The letters should feel like a person made a confident mark, not like a machine extruded a shape.
- **Sturdy** as in load-bearing and reassuring: generous x-height, solid stems, enough weight that a large headline feels protective and substantial (a thick safe door, a well-built table), never thin/delicate/airy. Thin is fragile, and fragile is the enemy here.
- **Considered** as in old-world craft and care: moderate stroke contrast, real old-style detailing, the unhurried quality of a good book jacket or a trusted private-service brand. Slightly characterful, never neutral-default.

Translation for the catalog: this points at a **warm humanist serif with moderate contrast and old-style figures** for display (think the family of Source Serif / Lora / Bitter / Newsreader territory in *feel* but NONE of those exact reflex faces, and NOT Fraunces/Playfair/Cormorant which are banned), and a **sturdy humanist sans with open apertures and high x-height** for body. Explicitly NOT "modern, clean, minimal" (that yields cold geometric grotesques, which is sibling/SaaS territory and a reject).

### 2. Color strategy — committed values

A warm, deep, protective palette. All values OKLCH. These are the spine; the facilitator may add 1–2 tints/shades per ramp but may not change the hues or the temperature.

- **Warm deep ground (the safe-room dark):** `OKLCH(0.21 0.022 60)` — a warm near-charcoal with a brown/clay undertone (hue ~60, low chroma), the color of a dim, safe room at night. Emphatically NOT slate (no blue), NOT pure black. There is visible warmth in it.
- **Deep ground, one step up (raised dark surface / cards on dark):** `OKLCH(0.26 0.024 62)` — same warm family, slightly lifted, for panels sitting on the ground.
- **Primary calm accent (the grown-up protective green-teal, "all clear"):** `OKLCH(0.62 0.085 168)` — a warm sage-to-teal green, confident and alive but unmistakably grown-up. NOT terminal-neon, NOT DeFi-mint (those sit near hue 150–160 at chroma 0.18+; we are warmer in hue and deliberately lower in chroma so it reads as *calm safety*, not *casino go-button*). A darker variant for text-on-light / borders: `OKLCH(0.48 0.075 168)`. A soft tint for fills on dark: `OKLCH(0.70 0.06 168)`.
- **Honey/amber highlight (warmth, human moments, secondary CTA accents):** `OKLCH(0.78 0.115 75)` — a real honey/amber, warm and inviting. Used for highlights, the human moments, hover warmth, and selective emphasis. A deeper amber for text on light: `OKLCH(0.62 0.12 70)`.
- **Coral-red alarm (semantic only — caught snipers, dangers explained):** `OKLCH(0.60 0.16 32)` — a *warm* coral-red, not a fire-engine red and not a cold crimson. Used sparingly, never decoratively. This is the only high-chroma color on the site and it earns its loudness by being rare.
- **Light neutral for text on dark:** `OKLCH(0.94 0.012 75)` — a warm off-white (clay-cream cast, never pure #fff, never blue-white). Secondary/muted text on dark: `OKLCH(0.74 0.015 72)`.
- **Light-mode surface / panel background (warm clay-cream):** page `OKLCH(0.96 0.012 80)` (warm paper-cream, NOT white); raised panels/cards `OKLCH(0.985 0.008 85)`; text-on-light ink `OKLCH(0.26 0.018 60)` (warm near-black, never pure black). Borders on light: `OKLCH(0.89 0.012 78)`.
- **Theme:** **both, fully designed.** See Q3.

Consistency note: every neutral on this site carries a warm hue (60–85) at low chroma. If any neutral reads blue/slate, it is wrong. The warmth must be unbroken across light and dark.

### 3. Theme commitment

**Dark default + light option, with specific surfaces *defaulting* to one register driven by mood.** Reasoning, and exactly how it resolves:

- The **brand-defining, emotional surfaces default to warm-deep**: Home, About, Demo. This is the "safe room at night, scared founder on her couch with her phone" scene from the brief. Warm-dark is the emotional home of the brand.
- The **reading-and-proof surfaces default to warm-light**: How It Works, Pricing, Verify (`/verify` and `/verify/[token]`), Start. A proof you can read clearly in calm warm light is itself reassuring; dense reading and dense data want air and maximum legibility. This directly serves Marcus reading the verify page at midnight and Priya reading the checklist.
- A **global theme toggle exists** and every surface is fully designed in *both* registers (the brief requires it). The per-surface default is the *initial* state, not a lock. The toggle is quiet, warm, and never a neon switch.
- Why not dark-only or light-only: dark-only would make the verify page (shared into phone chats, read by skeptics) harder to scan and would push toward the crypto-dark cliché we are banning; light-only would lose the safe-room warmth that lowers the pulse on Home. The mood genuinely differs by surface, so the theme follows the mood. That is the whole thesis: decided by scene, not by reflex.

Hard rule restated: any dark surface uses **true warm-dark assets** (warm-dark SVG motif variants, warm shadows). A light texture floating on charcoal is a defect and an instant send-back.

### 4. Corner-radius scale

**Generously rounded, on a committed scale. The single most important physical signal of the brand.**

- Base unit `--radius` = **16px**.
- Buttons: **pill** (`9999px`) for primary and secondary CTAs. This is welcome and on-brand.
- Cards / panels / verification badges / dashboard tiles: **20px** (one step above base, substantial and holdable).
- Large hero containers / the shield motif's enclosing shapes / major panels: **28px**.
- Small controls (inputs, chips, tags, tooltips): **12px**.
- Inline code / address pills: **10px** (rounded even on the mono data, so the data feels held and safe, not clinical).
- Absolute floor: **nothing below 10px anywhere.** No square corners, no 2–4px "subtle" radii (that is sibling/SaaS spec-sheet territory and a reject). The rounding is doing emotional work; it must be felt.

### 5. Density

**Airy and open on the emotional/argument surfaces; organized-and-complete (not packed) on the proof surfaces.** Never data-dense-as-an-instrument anywhere.

- Home, About, How It Works, Pricing: **generous and spacious.** Big type, real breathing room, calm whitespace that signals premium and lowers the pulse. Wide outer margins. Long vertical rhythm with air between sections.
- Verify and the caught-sniper dashboard: **structured and legible, comfortably spaced.** The data is complete and well-aligned, but it breathes; rows have real height, panels have padding, nothing is cramped. Organized, not packed. The difference from a SaaS dashboard is exactly this: we choose legibility and calm over density.
- The governing instruction: when in doubt, add space. A frightened person reads a calm, open page more easily than a tight one. Density is never a virtue here.

### 6. Type system

- **Display/heading face feel:** a **warm humanist serif with moderate stroke contrast, old-style figures, generous x-height, and bracketed serifs** — the trustworthy, considered feel of a thoughtful private-service brand or a fine book jacket. It carries real warmth and a little character at large sizes without being decorative or fashion-y. NOT a high-contrast Didone (too cold/luxury-fashion), NOT a slab (too rigid/sibling), NOT any banned face (no Fraunces, Playfair, Cormorant, Newsreader). Pick something off-catalog with this *feel*.
- **Body face feel:** a **sturdy humanist sans-serif with open apertures, high x-height, and a little warmth in the terminals** — highly readable at long lengths, friendly, never neutral-corporate. This is what a scared founder reads to calm down, so legibility and warmth beat personality-for-its-own-sake. NOT a geometric sans (Futura/Poppins family = too cold/round-cute), NOT a grotesque (Helvetica/grotesk = sibling/SaaS), NOT any banned face (no Inter, DM Sans, Space Grotesk, Plus Jakarta, Outfit, Instrument, Manrope).
- **Monospace:** **yes, but strictly scoped to on-chain data only** — contract addresses, hashes, unlock timestamps, max-tx/cooldown parameters, block numbers, sniper wallet addresses. It is an *instrument for the data*, signaling "this is the real, literal, inspectable truth," never the brand voice and never body copy. Choose a **warm, humanist monospace** (rounded-friendly, not a cold terminal mono) so even the data feels held and safe. It should sit comfortably inside rounded address pills. NOT IBM Plex Mono (banned), NOT a generic terminal mono.
- **Heading also do body, or separate?** **Separate.** Serif display + sans body. This pairing is itself a deliberate break from the mono/grotesque-led siblings and from SaaS sans-only convergence. The serif headlines do the warm, human, "a person is speaking to you" work; the sans body does the calm, legible reading work; the mono does the literal-truth data work. Three voices, each strictly in its lane.

### 7. Layout system

**Warm generous editorial with structure where the proof lives. Not a strict visible engineering grid (sibling territory), not loose sprawl.**

- Underlying **12-column grid** at desktop with a generous max content width of **~1200px** (the shell can go wider to ~1320px for full-bleed motif moments). But the grid is a *scaffold, not a visible motif*: I do not want exposed gridlines, column rules, or datasheet framing. Composition reads as confident editorial, with asymmetry used purposefully (e.g. a hero that sets the headline and motif in a considered off-center balance, not dead-centered-everything and not chaotic).
- **Emotional surfaces (Home, About, How It Works):** editorial asymmetry with real composition — varied column spans, a lead column for argument, generous margins, sections that alternate rhythm. Premium magazine, not landing-page-template.
- **Proof surfaces (Verify, Dashboard):** tighten into **clean, well-aligned rounded panels and tables** on the same 12-col scaffold. Aligned, legible, complete, but still warm and rounded. The verify token card is a structured panel, not a spec-sheet.
- **Mobile (375px first for Verify):** single column, generous touch targets, the verification data stacking into legible rounded cards. The phone layout for Verify is a first-class design, not a desktop shrink.

### 8. Imagery weight

**Mixed, but motif-led: warm original SVG motif system primary, real warm photography secondary (team only), real data as hero on proof surfaces.** Ranked:

1. **Primary: an original warm SVG motif system** — the shield/seal/lock visual language of safety-and-protection rendered with warmth and craft (handcrafted feel, gentle depth, warm shadow). This carries the hero and the emotional surfaces. See Q9–Q10.
2. **Secondary: real warm human photography, scoped to the About team only** — the five real people, warm and human (Unsplash-sourced portraits standing in for the team), never stock-handshake, never developer-at-laptop, never "safe spaces / workshops" literal stock (that would be on-the-nose and slop-adjacent). Warm portraiture, human faces, calm.
3. **On proof surfaces, the data IS the imagery** — the verification badge, the live unlock countdown, the caught-sniper dashboard, the decaying-tax curve, all beautifully presented. These are the hero visuals on Verify and Demo.
- **Banned imagery (restating + extending the brief):** no rendered 3D coins, no neon node-graphs, no gradient-mesh blobs, no padlock clip-art, no rocket/moon imagery, no literal stock photos of "safe spaces / vaults / workshops / protected environments" (too literal, slop-adjacent), no shield clip-art. The shield is *ours*, drawn original, never a stock glyph.

### 9. Motion feel

**Restrained and precise throughout, with one signature. Reveals are calm and a touch slow, never snappy/bouncy/aggressive. Easing is gentle (custom ease-out, slight settle, no overshoot-bounce).**

- The **"vault-click-into-place"** described: when the verify page resolves a token as clean, the individual checks settle in sequence (verified → no-mint → no-honeypot → renounced → LP locked), each landing with a small, confident, *mechanical-but-soft* settle, and then the overall **safety verdict seats itself** like a well-machined vault door easing the last few millimeters and seating with a quiet, secure finality. The feeling is *relief and security*, not flash: a gentle scale-and-settle (e.g. 0.98 → 1.0 with a soft ease, a brief warm-green confirmation glow that fades, no bounce, no neon pulse). It should make a scared person exhale. Tasteful, restrained, reassuring.
- **Reveals:** slow-ish and calm (250–450ms range), soft fades and gentle rises, never fast snaps. Scroll-driven reveals are subtle and earned, never a cascade of animation.
- **The unlock countdown ticks quietly** (no flashing, the seconds change calmly).
- **Home has one single orchestrated, restrained page-load** (the headline settling, the shield motif assembling once, calmly).
- **Is the shield/lock/seal the signature animated element?** The verification *reveal* (the vault-click) is THE signature motion. The shield motif's assembly is the signature *page-load* moment on Home. They are related (both express "secured"), and the shield is the signature animated *element*; the vault-click is the signature animated *moment*. See Q10.
- Banned motion (restating): no parallax drift, no floating/hovering cards, no neon pulse, no urgency timers, nothing bouncy, nothing aggressive.

### 10. Signature animated element (the shield/lock/seal motif)

**An original SVG shield-seal with an integrated lock, warm and handcrafted, rendered with gentle depth and warm shadow.** Specifics:

- **Where:** It anchors the **Home hero** (the primary stage). A smaller, *resolved/static* version of the same seal recurs as the verification badge motif on **Verify** and as a quiet mark in the header/footer. One motif system, used at three scales.
- **What it does on Home:** on the single orchestrated page-load, the shield **assembles calmly** — the seal's protective layers settle into place and the lock at its center **seats gently closed** (the same vault-click language, slowed and softened), finishing in a stable, secured resting state with a brief warm confirmation that fades. It is calm assembly-into-secured, not a spin or a flashy build. Once seated, it is **still** (it does not loop, pulse, or fidget — a safe is reassuring because it is *settled*).
- **What it does on Verify:** the badge version performs the **vault-click resolution** when a clean token's checks complete (Q9). On a *partial* token (not yet renounced / lock pending), it seats only partway and rests in a calm honey/amber "in progress" state, never the coral alarm (partial is not danger, it is "not finished yet" — the copy reassures).
- **Trigger:** Home = page-load (once). Verify = when the on-chain-style checks finish resolving on view (and replayable). Both honor `prefers-reduced-motion` by rendering directly to the seated/resolved state with no animation.
- It must read as **ours and handcrafted**, warm and substantial. If it looks like a stock shield glyph or padlock clip-art, it is dead on arrival.

### 11. Per-surface taste calls

- **Home — hero layout:** **editorial asymmetry, not centered-classical.** The warm-deep hero sets the plain reassuring headline and the supporting promise in a confident left/lead column, with the **shield-seal motif anchoring the composition** to the right/inset in considered off-center balance. A compact live verification badge for the example token and a glimpse of the anti-bot demo appear as warm rounded elements lower in the hero or just beneath it. The shield anchors the hero, yes, but as composed counterweight, not a dead-centered logo-on-a-page. Primary CTA (pill) routes Priya to tiers; a quieter link routes Marcus to a live verify page.
- **/verify/[token] — emotional mood:** **warm-reassuring first, exacting underneath. Confident and complete, NOT clinical.** This is the resolution of fear, not a console. The mood is "a calm expert hands you the proof and it is all good": the plain-language verdict leads in warm serif ("This token is safe to trust. Here is why, and you can check every line yourself."), the structured data (checksummed address, verified-source with working explorer link, ownership renounced with owner address, mint absent, honeypot absent, max-tx, cooldown, LP lock with locker/amount/percent/unlock-date + live countdown, admin functions) sits in clean warm rounded panels with mono for the literal on-chain values. Green-teal for the all-clear checks, honey for partial/in-progress, coral *only* if a real danger were present. It must feel like relief, and it must be genuinely inspectable (real-looking addresses, real explorer deep links, a real ticking countdown) — pretty-checkmarks-with-no-links is an instant reject.
- **/demo — the anti-bot demo:** **interactive playback, leaning serious-but-satisfying, with a small playful affordance.** It is primarily a **believable launch-block-zero playback** (a real protected launch, not a hype animation): snipers flagged one-by-one per block, the caught-sniper dashboard filling with flagged wallets (address, attempted buy, block, action taken, supply protected), the protected-supply number climbing calmly, the decaying-tax curve easing down. The user **controls** it: replay, and a **"protection on / off" toggle** that lets them *see* the difference (off: snipers eat 30–50% of supply, shown in coral; on: real holders keep their supply, shown in green-teal). The playful-but-not-childish touch: the user can frame it as "watch the bots try and get caught" — the satisfaction of seeing predators stopped — but the tone stays *calm and serious* (these are real fears being solved), never a game, never gamified points, never casino energy. Satisfying, not silly.
- **/start — intake form:** **step-by-step wizard**, calm and unhurried, 3–4 short steps (1: chain + token type; 2: tier; 3: your context — community size, timeline, and a friendly "what scares you most about launching?" prompt; 4: confirm). A quiet progress indicator, generous spacing, one focused question-group per step so a non-technical founder never feels interrogated or overwhelmed. Validation and success/error states written in the calm, kind house voice (the brief's example error copy is the standard). No sales-call gate. A single-page wall of fields would feel like a gauntlet and is wrong; the wizard *is* the reassurance.

### 12. Anti-references to reinforce (banned on sight)

Beyond the brief's existing list (crypto-neon-on-black, sharp+thin+muted web3-defaults, padlock clip-art, fintech-blue, template three-up cards, fake proof), **also banned on sight:**

- **Cold/blue neutrals.** Any grey that reads slate or blue-grey. Every neutral must be warm (hue 60–85). A single cold grey is a tell that the warmth thesis was abandoned.
- **Pure black (#000) or pure white (#fff).** Both are banned; we use warm-near-black and warm-clay-cream. Pure black/white reads as default/unconsidered.
- **Thin/hairline type and hairline 1px cold borders as the dominant texture.** Fragile and clinical; the opposite of sturdy-and-protective. Borders, where used, are warm and soft.
- **Geometric-round "cute" softness** (Poppins/Quicksand/Comic-adjacent, balloon 3D, bubbly). Rounded here means *substantial and holdable*, not childish-bubbly. The studio is the calm grown-up, not the meme.
- **Glassmorphism / frosted floating cards / glow.** That is the Linear/Vercel-dark cliché and reads as "crypto SaaS." No backdrop-blur glass, no glowing edges, no floating-card drift.
- **Gradient hero text, gradient-mesh backgrounds, big-gradient-number stat blocks.** Slop tells.
- **Centered-everything landing-page symmetry** with a headline, subhead, and two buttons stacked dead-center over a blob. Generic. We compose with intent.
- **Emoji in UI** (especially rockets/moons/fire/money). House voice is calm; emoji undercut it.
- **Temptingly-close-but-wrong references NOT to imitate:**
  - **Stripe / modern-fintech marketing sites** — beautiful and trustworthy, but their cool palette, geometric sans, and crisp small radii would pull us straight into "fintech trust theater" and cold convergence. Borrow their *clarity*, never their *temperature or shape*.
  - **Mercury / Ramp / linear.app dark** — gorgeous craft, but slate+glow+glass is the exact "crypto SaaS" cliché we are banning. Do not imitate the surface.
  - **Notion / Linear "friendly product" rounded look** — close to our rounding, but it trends cool-neutral and illustration-cute; we are warmer, more editorial, more serif-led, more grown-up.
  - **Luxury/fashion Didone editorial** (high-contrast serif on cream) — tempting for "premium," but it reads cold-luxury and aloof; we want warm-and-kind, moderate-contrast humanist serif, approachable not exclusive.
  - **Audit-firm / security-company sites** (CertiK et al.) — adjacent domain, but they go dark-technical-badge-heavy; we are the warm human opposite, proof-by-clarity not proof-by-intimidation.

### 13. Accessible design commitment

Beyond WCAG AA:

- **Body text targets AAA (7:1) where feasible**, and never below AA (4.5:1) anywhere, in *both* themes. The warm-clay-cream-on-warm-deep and warm-near-black-on-warm-cream pairings must be verified to clear this. (The deliberately *lower-chroma* protective green is calm, so any green-on-ground or text-on-green use must be contrast-checked; use the darker green variants for text/borders.)
- **Color is never the only signal.** Every safety state (clear / partial / danger) carries an icon + text label + shape, not just green/honey/coral. A colorblind skeptic must be able to read the verdict. This is a *trust* requirement, not just compliance: the proof must be legible to everyone.
- **`prefers-reduced-motion` fully honored:** the vault-click, the shield assembly, the demo playback, and all reveals render directly to their resolved/seated states with no motion. The demo remains fully usable (the dashboard data and on/off comparison are present statically).
- **Touch targets ≥ 44×44px**, important on the mobile-first Verify page.
- **Full keyboard operability and visible focus** (a warm focus ring, not a default-blue outline) on every interactive control, the wizard, the demo controls, and the theme toggle.
- **Verify page legible and complete at 375px** is both a brief requirement and an a11y commitment (it is read on phones by the people deciding whether to trust).

### 14. The ONE thing that makes a scared founder feel safe

**The live, real, inspectable verification proof, made emotionally legible the instant it resolves — the plain-language verdict landing with the warm vault-click, paired with a real ticking unlock countdown and a real explorer link.**

If a scared first-time founder lands and sees, in warm human language, *"This token is safe. Nobody, not even the founder, can secretly print more or change the rules, the liquidity is locked until [a date she can watch ticking down], and you can confirm every line yourself,"* with the checks seating into place like a vault gently closing and a working link to the explorer right there, that single moment is what makes her exhale. It is the brand's entire thesis made physical: **proof, not promises**, delivered warmly. Everything else (the rounding, the palette, the serif warmth, the demo) exists to make *that* moment land. The facilitators should treat the verify-resolution moment as the emotional climax the whole site is engineered to deliver, and protect it above all.

---

## Discovery Approval — 2026-06-14

**Ruling: APPROVED.** PRODUCT.md, DESIGN.md, and all 8 shape briefs (home, how-it-works, verify, verify-detail, demo, pricing, about, start) are signed off for the build. The discovery work is faithful to BRIEF.md and to every binding ruling in the Discovery Interrogation above. No blockers. The interrogation was thorough enough that the facilitators did not have to guess; they did not.

### Why it passes, checked against the vision

- **PRODUCT.md** carries the thesis correctly. "Proof, not promises" and "Lower the pulse first" are both named design principles, stated as strategy (the why), not as visual rules. The four personas (Priya scared/primary, Marcus skeptic/gatekeeper, Devon burned/high-value, Sasha internal) match the brief. The five brand adjectives (Protective, Plain-spoken, Warm, Exacting, Calm) are made concrete, not decorative. Anti-references are enforceable on sight. The accessibility commitments (AAA body where feasible, color-never-the-only-signal, reduced-motion, mobile-first Verify) are carried in. Register is correctly "brand."

- **DESIGN.md font is NOT on the ban list, and it is the right call.** Petrona is a warm humanist serif with sturdy bracketed serifs, moderate stroke contrast, generous x-height, and old-style figures: exactly the "warm, sturdy, considered" feel I specified, and exactly the trustworthy-book-jacket register the scared founder needs. It is not Fraunces, Playfair, Cormorant, Newsreader, or any banned Didone/slab. Approved. Hanken Grotesk (body) is a sturdy humanist sans with open apertures and high x-height, not Inter/DM Sans/Space Grotesk/Plus Jakarta/Outfit/Instrument/Manrope, and not a geometric or grotesque: approved, in its lane. Spline Sans Mono (data only) is a rounded humanist mono, not IBM Plex Mono and not a cold terminal mono, scoped strictly to on-chain values: approved. The three-lanes rule (serif speaks, sans reads, mono tells the literal truth) is intact.

- **DESIGN.md color strategy is committed, not reflexively restrained.** Every OKLCH value from my interrogation is present and unchanged: warm deep clay ground (0.21 0.022 60), grown-up protective green-teal (0.62 0.085 168) deliberately lower-chroma than DeFi-mint, honey (0.78 0.115 75), and the rare earned coral (0.60 0.16 32). The Unbroken Warmth Rule, the Earned Coral Rule, and the No-Pure-Extremes Rule are all named and enforceable. Both themes are fully specified. North star ("The locksmith's quiet back room, where the proof is already on the table") is precisely on-brief. Corner scale (16 base, 20 card, 28 hero, pill CTAs, 10px floor) committed. Elevation rejects glassmorphism/glow explicitly. Good.

- **The 8 briefs reflect the vision and contain no reject-on-sight conditions.** Spot checks that matter: verify-detail.md correctly makes the verdict a warm-dark "sanctuary island" on the light proof page, makes the proof genuinely inspectable (real-format addresses, working-format Etherscan + UNCX deep links, a real ticking countdown, an 8-function admin audit with icon+text+shape per state), and protects the vault-click as the emotional climax. demo.md is a believable launch-block-zero playback with a protection on/off comparison, coral earned only in the no-protection horror state, explicitly no gamification/score/confetti. home.md is editorial-asymmetric (7/5), names the fear in the hero, routes to a live verify page, and bans the three-up icon-card "how it works" pattern. Theme-by-mood is applied correctly per surface (Home/About/Demo warm-deep; Verify/Pricing/How-It-Works/Start warm-light). Every brief bans em dashes and crypto-casino/Linear-glass/fintech-blue/sibling tells. No fidelity-floor issues are baked into the specs: real images specified (bespoke shield-seal SVG used at three scales; warm Unsplash team portraits with named alt text), dark-mode assets called out, mobile-first Verify at 375px, contrast and disabled states addressed, the Start intake correctly a wizard not a wall.

- **Founder-name consistency verified.** Halvard Brun is consistent across about/start/home. The stale "Halyard / Aphelion Labs" foreign file noted on the invent spawn did not leak into any artifact.

### Phase 7 follow-ups (NOT blockers; do not round-trip discovery for these)

1. **Double-hyphen-as-dash housekeeping in two briefs.** `node scripts/find-em-dashes.mjs` flags 10 double-hyphens used as dashes: `briefs/home.md` lines 120, 175, 183, 191, 233 (tier-label and descriptive separators) and `briefs/start.md` lines 184, 185, 186, 187, 303 (the four sniper-tax dropdown option strings and one prose line). These are house-style violations (no em dash and no double-hyphen-as-dash, ever, including specs). They sit in the brief documents, not yet in shipped UI copy, so they are not a vision or fidelity-floor risk, but the build agents lift copy from these briefs, so the dropdown-option strings in start.md (184-187) especially should be rewritten without the `--` before that copy is authored into the form (use a colon or parentheses). Lowest-cost fix: a pass to replace each `--` with a colon, comma, or parenthetical. The repo edit-hook should also catch any that try to enter source during the build.

2. **Watch one numeric framing at build time (not a spec change).** demo.md's "91.3% of supply protected" is derived from a redirected-snipe-volume framing rather than raw supply share (the brief itself shows the math and flags the framing). It is internally labeled and defensible, but since Marcus and Devon are specified to scrutinize the supply math, the build should make sure the on-screen label states what the percentage measures so a careful reader cannot call it inflated. Keep the number; make the wording precise.

Neither follow-up blocks the build. Proceed to the build phase.

---
