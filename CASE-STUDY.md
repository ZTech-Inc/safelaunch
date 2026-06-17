# SafeLaunch by Sentinel Forge

**Client:** Sentinel Forge
**Engagement:** Token launch safety platform
**Deliverable:** Full-stack marketing and product site, 8 routes

## The Problem

Non-technical founders launching tokens face two threats that arrive before their first trade. Sniper bots vacuum up supply in block zero, before organic buyers can reach the contract. And even a clean launch reads as a rug pull to a community that has seen too many: no source verification, no LP lock record, no proof the owner key is burned.

Sentinel Forge already had the engineering to fix both. What it did not have was a public-facing product that made a scared founder feel safe enough to hand over a launch, or gave that founder's community something solid to point at.

## The Solution

We built SafeLaunch: a trust-first service site where the verification page is the product, not the brochure.

The core of the engagement is /verify/[token], a per-token proof page that shows source verification, owner renounce status, LP lock with a live block countdown, and a plain-language verdict a founder can share in Telegram before the launch goes live. The GSAP shield-seal assembly, a five-stage SVG animation that runs on page load, turns the technical audit record into a moment a community can see and remember.

Supporting that page are seven others: a hero that names the fear before it pitches the service, a how-it-works walkthrough of all four protection phases, an interactive anti-bot simulation showing caught wallets in real time, a four-tier pricing table, an about page with count-up credibility stats, and a multi-step intake form that lets a founder self-select their tier and describe their community without a sales call in the way.

## Technical Details

The site runs on Next.js 16 App Router with TypeScript strict mode and Tailwind CSS v4 using an OKLCH token palette. The dual-theme system (dark for emotional surfaces, light for proof and reading pages) is controlled by a data-theme attribute rather than a media query, so the mood shifts by route without a system-level toggle. GSAP 3.15 handles the shield-seal assembly and ScrollTrigger scroll reveals; Framer Motion covers hover, press, and reveal states throughout. All data flows through a typed adapter interface in lib/data/, so the mock seed can be swapped for a live API or database without touching a single component.

## What It Delivered

A founder can now hand a community member the /verify/[token] URL before launch. The page loads with the proof already assembled. The community does not have to trust the founder's word.

"I showed the verify page to my mods the night before launch. They asked if we could pin it permanently. That was the first time I felt like a launch was going to be okay."
-- Priya A., DeFi community founder, 9,000-member community
