# Imagery Plan, SafeLaunch (Sentinel Forge)

This is the source of truth for the visual asset layer. It is derived from `DESIGN.md`,
`.impeccable/design.json`, `BRIEF.md`, `PRODUCT.md`, `.portfolio-factory/client-decisions.md`,
and the per-surface shape briefs in `briefs/`. Components import every image from
`lib/images.ts` and never hardcode a URL; the resolver picks generated-or-fallback and
light-or-dark once, there.

`codex` is available, so the high-impact slots below are flagged for generation by the
`image-gen` agent. Every slot still carries a valid stock-photo fallback URL (or a
`build-as-css-svg` note) so the site has a real, on-mood asset even where a generation
fails or is skipped.

No em dashes anywhere in this plan.

---

## 1. Global style spec (the consistency anchor for every generated image)

Every generated image MUST share this visual language. This is passed verbatim to every
`image-gen` batch.

- **North star:** "The locksmith's quiet back room, where the proof is already on the table."
  Warm, lamp-lit, human, calm. A trusted craftsperson's workshop and a private bank's quiet
  consultation room. The opposite of a crypto casino.
- **Medium:**
  - For people: warm, editorial **portrait photography**. Natural window light or warm lamp
    light, shallow-to-moderate depth of field, a real human face looking calm and trustworthy.
    Not corporate-headshot-on-grey, not stock-handshake, not developer-pointing-at-a-laptop.
  - For environments: warm, ambient, slightly out-of-focus **interior photography or
    photographic texture** of a craftsman's back room (warm wood, brass, soft lamplight,
    leather, paper), used as a quiet atmosphere behind type, never a literal "tech office"
    or "server room" or "vault" stock cliche.
  - For the brand/OG card: a warm, composed, branded still using the site's own palette and
    type feel (clay-cream and warm-deep grounds, the protective green-teal as the single
    accent), not a photo.
- **Palette (OKLCH, the canonical values):** warm deep clay ground `oklch(0.21 0.022 60)`
  and its raised step `oklch(0.26 0.024 62)`; warm clay-cream `oklch(0.96 0.012 80)` /
  `oklch(0.985 0.008 85)`; protective green-teal accent `oklch(0.62 0.085 168)` (calm,
  grown-up, low-chroma, NOT neon, NOT DeFi-mint); honey-amber `oklch(0.78 0.115 75)` for
  warmth; warm cream text `oklch(0.94 0.012 75)`. Coral `oklch(0.60 0.16 32)` is reserved
  for real danger and must NOT appear in any imagery.
- **Temperature and contrast:** unbroken warmth. Every neutral carries a warm hue between 60
  and 85 at low chroma. Nothing reads slate, blue-grey, cold, or clinical. Mood is calm and
  generous, mid-to-low contrast, soft warm shadows, never harsh or high-key-clinical and
  never inky crypto-black.
- **Texture:** soft, warm, photographic grain is welcome. No halftone, no riso, no
  ink-on-graph-paper (that is sibling-studio territory). No glow, no glass, no gradient mesh.
- **Corner/shape language:** the warmth is rounded and substantial. Generated rasters are
  rectangular files (the rounding is applied by the component via `border-radius`), but
  composition should feel calm, centered-enough, and holdable, never knife-edged or frantic.
- **What the imagery must NOT do (do's-and-don'ts, enforced):**
  - No crypto-casino energy: no neon, no glowing terminals, no rocket/moon, no coins, no
    candlestick charts, no "to the moon" anything.
  - No padlock clip-art, no stock shield glyph, no vault-door cliche, no key clip-art. The
    shield/lock motif is a hand-drawn SVG built by the craft runner, NOT a generated raster
    (see section 4).
  - No fintech-blue trust theater: no navy/light-blue bank palette, no suited handshake.
  - No literal on-the-nose stock of "safe spaces," "security," "protection," "data," or
    "developers at laptops." Warmth and humanity, not literalism.
  - No text, no logos, no watermarks baked into any photographic image (the OG card is the
    one exception and its text is specified).
  - No cool or pure-black shadows, no pure white, no pure black.

---

## 2. Surface-by-surface imagery audit (where raster imagery does and does not belong)

A deliberate, documented decision per surface. The governing rule: a slot exists only if it
has a real, named, visible place. A generated image buried at 2 to 5 percent opacity where
nothing reads is a defect, so several surfaces correctly carry NO raster imagery.

- **Home (`/`, warm-deep):** The hero is anchored by the hand-drawn shield-seal SVG (owned by
  the motion-designer) and editorial type, not a photo. The brief bans a stock-photo hero.
  The one defensible raster is a quiet, warm, lamp-lit ambient atmosphere behind the hero
  section, sitting under a gradient scrim at a low-but-genuinely-visible opacity to give the
  "quiet back room" its room. PLANNED: `home.hero.ambient` (light + dark). Tier cards,
  how-it-works strip, testimonials, and footer are type/structure/SVG only, NO raster.
- **How Safe Launch Works (`/how-it-works`, warm-light):** Reading-and-depth surface. The
  decaying-sniper-tax curve and the pipeline diagram are hand-built SVG (craft runner / motion
  plan), the code samples are real text, the explanations are type. A photographic header here
  would be decorative-at-low-opacity and on-the-nose. NO raster slots.
- **Token Verification index (`/verify`, warm-light):** A calm registry/table. The data IS the
  imagery (badges, the small static shield-seal SVG beside each row, address pills). A
  photograph would read as crypto-dashboard noise. NO raster slots.
- **Token Verification detail (`/verify/[token]`, warm-light with a warm-dark verdict island):**
  The emotional climax. The shield-seal SVG, the live countdown, the structured proof panels
  are the visuals. A raster here would dilute the "proof is the hero" thesis and the protected
  vault-click moment. NO raster slots.
- **Anti-Bot Demo (`/demo`, warm-deep):** Pure interactive data-viz (block playback, the
  caught-sniper dashboard, the decaying-tax curve). All hand-built. A photo would read as the
  exact "decorative animation" the brief forbids. NO raster slots.
- **Pricing & Tiers (`/pricing`, warm-light):** Tier cards, the "which tier" helper, the launch
  checklist. Type and structure. NO raster slots.
- **About Sentinel Forge (`/about`, warm-deep):** The ONE surface the brief explicitly assigns
  photography: warm, human portraits of the five-person team, because the buyer is choosing
  whom to trust. PLANNED: five team portraits as a cohesion set. The About hero/header uses a
  warm CSS/SVG gradient treatment (NOT a raster ambient), to avoid a near-duplicate of the
  Home ambient and to keep the generation budget on the portraits where it matters.
- **Intake flow (`/start`, warm-light):** A calm step-by-step wizard. Form fields, progress,
  reassurance copy. NO raster slots.
- **Site-wide / social:** The verification page and the brand are designed to be shared into
  Discord, Telegram, and X. The link-unfurl card is a real, visible surface. PLANNED:
  `site.og.default` (one branded OG/social card).

---

## 3. Image slots (the manifest contract)

Status legend: `to-generate` = flagged for the image-gen agent (codex available);
`fallback:<url>` = resolves to the stock URL; `build-as-css-svg` = the craft runner builds it
inline; `for-motion-designer` = the motion-designer owns it as animated SVG.

### 3.1 Team portraits (cohesion group: `team-portraits`)

Five warm editorial portraits of the Sentinel Forge team. They appear on `/about` in the team
grid, each as a fully opaque cover image inside a rounded 20px card (the card and any ring are
drawn by the component; the raster is a plain rectangular portrait). Because each is a framed
photograph of a human face (not a texture or a line treatment), it reads correctly inside a
warm-dark card AND a warm-light card, so per the dark-variant rule these are **exempt from a
dark variant** (stated explicitly). They are opaque JPG/PNG, no alpha.

Cohesion contract for the set: same warm editorial treatment, same calm direct mood, same
warm lamp/window light, same mid-to-low contrast, same warm background tonality (warm wood,
clay, soft out-of-focus interior), so the five read unmistakably as one studio shot by one
hand on one afternoon. Variety in person (age, gender, look) per the real bios, consistency in
light, grade, framing (head-and-shoulders, eyes to camera or calm three-quarter), and crop.

| id | person / role | brief (intent, not a prompt) | dims | transparency | where-rendered | dark variant | fallback (verified Unsplash) | status |
|----|---------------|------------------------------|------|--------------|----------------|--------------|------------------------------|--------|
| `about.team.portrait.halvard` | Halvard Brun, founder, Solidity/Foundry engineer, Oslo | A calm, warm head-and-shoulders portrait of the studio's founder: a man in his late 30s to early 40s who looks like a careful, trustworthy craftsman, not a hype founder. Warm lamp light, soft warm interior behind. The feeling is "this person takes your safety personally." Eyes to camera, quiet confidence. | 800x800 | opaque | `/about`, team grid, lead card, 1:1 cover at card width (~320 to 400px), fully opaque, rounded by the card | exempt (framed face reads on both grounds) | `https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80` | to-generate |
| `about.team.portrait.mireille` | Mireille Okonkwo, smart-contract engineer, ex-protocol, Lagos | A warm, confident portrait of a Black woman engineer in her 30s, calm and capable, warm window light, soft warm interior. The feeling is "rigorous and human." Same grade and framing as the set. | 800x800 | opaque | `/about`, team grid, 1:1 cover at card width, fully opaque | exempt | `https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80` | to-generate |
| `about.team.portrait.dorin` | Dorin Crandall, Rust engineer, Solana/SPL + lockers, Lisbon | A warm portrait of a man in his 30s with a thoughtful, steady look, warm lamp light, soft warm interior. The feeling is "quietly precise." Same grade and framing as the set. | 800x800 | opaque | `/about`, team grid, 1:1 cover at card width, fully opaque | exempt | `https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80` | to-generate |
| `about.team.portrait.yuki` | Yuki Tanabe, front-end, verification pages + dashboard, Osaka | A warm portrait of an East Asian person in their late 20s to 30s, calm and friendly, warm light, soft warm interior. The feeling is "makes hard things legible." Same grade and framing as the set. | 800x800 | opaque | `/about`, team grid, 1:1 cover at card width, fully opaque | exempt | `https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=800&q=80` | to-generate |
| `about.team.portrait.sasha` | Sasha Veidt, launch-ops, founder hand-holding + plain-language copy, remote | A warm, approachable portrait of a woman who reads as the calm, kind human point of contact, warm window light, soft warm interior. The feeling is "the person who answers when you are scared." Same grade and framing as the set. | 800x800 | opaque | `/about`, team grid, 1:1 cover at card width, fully opaque | exempt | `https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80` | to-generate |

### 3.2 Home hero ambient (standalone, themed light + dark)

A single quiet, warm, lamp-lit atmosphere behind the Home hero. Not a literal scene with a
subject, just warm depth: soft out-of-focus warm wood, brass, leather, lamplight, the
suggestion of a craftsman's back room at night, so the hero "breathes" in a real room rather
than on a flat fill. It sits behind the hero content under a gradient scrim, so it must read at
a low-but-genuine opacity and never fight the cream type or the shield-seal.

| id | brief | dims | transparency | where-rendered | dark variant | fallback | status |
|----|-------|------|--------------|----------------|--------------|----------|--------|
| `home.hero.ambient` | A warm, dim, lamp-lit craftsman's-back-room atmosphere, mostly out of focus: warm wood and brass tones, soft pools of warm light, a feeling of safety and quiet at night. No people, no logos, no readable objects, no tech, no vault, no padlock. Just warm depth that gives the hero a room to sit in. | 2560x1440 | opaque | `/`, hero section, full-bleed background of the hero band behind the content, under a warm-dark gradient scrim at roughly 28 to 38 percent effective visibility; the cream headline, subline, CTAs, and shield-seal sit on top. | YES, paired. Dark = the warm-deep night version (default). Light = a warm clay-cream daytime version of the same back room (brighter, warm window light) for when the theme toggle is light, so a dark texture never sits on the cream ground. | dark: `https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=2560&q=80` (warm dim workshop) / light: `https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=2560&q=80` (warm cozy room) | to-generate (light+dark) |

### 3.3 Brand / social card (standalone)

| id | brief | dims | transparency | where-rendered | dark variant | fallback | status |
|----|-------|------|--------------|----------------|--------------|----------|--------|
| `site.og.default` | A warm, composed brand card for link unfurls when the verify page or the site is shared into Discord, Telegram, or X. Warm-deep clay ground with the protective green-teal as the single calm accent, the words "SafeLaunch" and "Proof, not promises." set in the site's serif feel (Petrona-like warm humanist serif), and a small handcrafted shield-seal mark. Calm, premium, human, unmistakably not a crypto launchpad. Text IS allowed here (and only here): "SafeLaunch" and "Proof, not promises." | 1536x864 | opaque | Open Graph / Twitter card image referenced from the root metadata (the link-preview thumbnail in chats and social), and usable as a quiet share-banner if a page wants one. | not needed (a fixed social card, never rendered on a themed page surface) | `https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1536&q=80` (warm dim workshop, a safe non-text fallback if generation fails) | to-generate |

### 3.4 The shield/lock/seal motif (NOT in the raster manifest)

The original shield-seal with an integrated lock is the brand's signature element. Per
`DESIGN.md` and `client-decisions.md` Q10, it is **hand-drawn SVG**, warm and handcrafted, used
at three scales (Home hero full, Verify badge medium, header/footer small), and it performs the
page-load assembly on Home and the vault-click resolution on Verify. It is therefore
`for-motion-designer: build as animated SVG` and `build-as-css-svg`, and it is **deliberately
absent from `lib/images.ts`** (it is not a raster). A generated raster shield would be
padlock-clip-art-adjacent and an instant send-back. Do not plan a slot for it.

Other small marks (check icons, the partial half-seated mark, the hazard mark, chain badges,
copy icons, sort arrows) are `lucide-react` or inline SVG built by the craft runner, also not
in the manifest.

---

## 4. Generation budget and batches

Mode is **full**, so the whole site is planned in one pass and the high-impact slots are
generated. Total generated slots: **7** (5 portraits + 1 home ambient + 1 OG card), totalling
**8 generated assets** (the home ambient counts as two, light + dark). Everything else on the
site is type, structure, hand-built SVG, or real data, by design, so the budget is spent only
where a visible photographic/branded asset genuinely earns its place.

Batching principle: same batch only where images must look like a set; a fresh image-gen agent
per batch so one batch's context does not drift another's. Cap ~3 images per batch.

### Batch A1, team portraits (lead sub-batch)
- **Cohesion rationale:** these three are the first half of the `team-portraits` set and must
  establish the shared treatment (warm editorial light, calm direct mood, warm interior,
  matching grade and crop) that the whole team grid inherits. Grouped together so the
  image-gen agent's own first portrait sits in its context and carries the look to the next two.
- **Ordered slots:** `about.team.portrait.halvard` (lead, sets the look), then
  `about.team.portrait.mireille`, then `about.team.portrait.dorin`.
- **Anchor description:** warm editorial head-and-shoulders portraits, warm lamp/window light,
  soft warm out-of-focus interior, mid-to-low contrast, eyes-to-camera calm, clay/wood
  background tonality, square crop, NO text/logos/watermark, opaque.
- **Spawn:** one `image-gen` agent.

### Batch A2, team portraits (continuation sub-batch)
- **Cohesion rationale:** the remaining two of the same set. Kept in a second sub-batch to
  honor the ~3-per-batch cap while staying in the SAME treatment as A1.
- **Ordered slots:** `about.team.portrait.yuki` (lead of this sub-batch), then
  `about.team.portrait.sasha`.
- **Anchor description:** identical to Batch A1's anchor. If `about.team.portrait.halvard` from
  A1 is already delivered, pass its file as an `-i` reference so this sub-batch matches the
  established grade and framing.
- **Spawn:** one `image-gen` agent.

### Batch B, home hero ambient (light + dark)
- **Cohesion rationale:** a single ambient atmosphere in two theme variants; it belongs in its
  own batch because its mood (a quiet empty warm room) has nothing to do with the portraits or
  the OG card, and the light and dark variants must match each other (same room, two lightings),
  which one agent doing both in-context delivers.
- **Ordered slots:** `home.hero.ambient` dark variant (lead, the default), then the matching
  light variant; deliver both as `home/hero-ambient-dark.png` and `home/hero-ambient.png`.
- **Anchor description:** warm dim craftsman's-back-room atmosphere, out of focus, no subject,
  no tech, no padlock/vault; the light variant is the same room in warm daytime window light.
- **Spawn:** one `image-gen` agent.

### Batch C, brand / OG card
- **Cohesion rationale:** a one-off branded still with baked-in text and the palette; unrelated
  in medium to the photographs, so it gets its own fresh-context agent.
- **Ordered slots:** `site.og.default`.
- **Anchor description:** warm-deep clay ground, protective green-teal single accent, warm
  humanist serif wordmark "SafeLaunch" and "Proof, not promises.", small handcrafted
  shield-seal mark; calm and premium; 1536x864.
- **Spawn:** one `image-gen` agent.

### Destination paths (where delivered generations land)
- `public/generated/about/team-halvard.png`
- `public/generated/about/team-mireille.png`
- `public/generated/about/team-dorin.png`
- `public/generated/about/team-yuki.png`
- `public/generated/about/team-sasha.png`
- `public/generated/home/hero-ambient.png` (light)
- `public/generated/home/hero-ambient-dark.png` (dark)
- `public/generated/site/og-default.png`

---

## 5. Post-generation update procedure

After the orchestrator reports delivered destinations:
1. In `lib/images.ts`, repoint each delivered slot's `src` (or `light`/`dark`) from its
   fallback URL to its `/generated/...` path. For `home.hero.ambient`, set both `light` and
   `dark` only if both variants delivered; if only one delivered, repoint that one and leave the
   other on its fallback.
2. Update each slot's status in section 3 to `generated` or `generated (light+dark)`; leave any
   failed generation on `fallback:<url>` and note it.
3. Confirm every slot still carries its `where-rendered` note (the craft runner's placement
   contract) and that `home.hero.ambient` has a dark asset (generated or fallback). If the dark
   ambient generation failed and no good dark fallback holds, leave a documented "dark treatment:
   build by hand (warm-dark CSS gradient atmosphere)" note for the craft runner.
4. Run `npx tsc --noEmit` (and later `pnpm run build`) to confirm `lib/images.ts` type-checks.

---

## 6. Fallback integrity

All fallback Unsplash IDs were verified to resolve (HTTP 200) at plan time:
- Portraits: `photo-1507003211169-0a1dd7228f2d`, `photo-1494790108377-be9c29b29330`,
  `photo-1500648767791-00dcc994a43e`, `photo-1492562080023-ab3db95bfbce`,
  `photo-1580489944761-15a19d654956`.
- Ambient: `photo-1504307651254-35680f356dfd` (dark), `photo-1519710164239-da123dc03ef4` (light).
- OG fallback: `photo-1504307651254-35680f356dfd`.

`images.unsplash.com` is whitelisted in `next.config.ts`, so `next/image` resolves these
fallbacks. A made-up ID would 404 and show a broken image; none of the above are made up.
