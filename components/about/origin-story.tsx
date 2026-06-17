import { Container } from "@/components/ui/container";

/**
 * Section 2: Origin story.
 * Four paragraphs in a centered ~720px reading column, Petrona headline above.
 * data-motion hooks are structural markup for the Phase 4.5 staggered reveal;
 * the page renders fully legible without motion.
 */
const paragraphs = [
  "In 2023, a founder we knew lost $40,000 in the first eight minutes of her token launch. She was not a scammer. She had paid a developer she found through a referral, launched a token for a community she genuinely cared about, and within two blocks sniper bots had grabbed 31% of the supply and dumped it before her real holders could buy. A wallet posted a thread calling it a rug, and her community evaporated before she had time to respond. She had not done anything wrong. She had simply not known what to check.",
  "Halvard had spent three years doing pre-launch security reviews, and he had watched that same story land on honest people more times than he could count. So he built something for a friend who was about to launch: a hardened template with the dangerous owner functions simply absent, anti-bot logic baked in from the first block, and a public page any community member could read without knowing a line of Solidity. The launch went quietly, safely, and without a single accusation.",
  "Then the friend told another founder, and that founder told two more. It turned out an enormous number of people were standing exactly where the first founder had stood: not malicious, not careless, just one preventable disaster away from losing everything and being branded for it. Mireille started sharpening the anti-bot logic, Dorin asked why it only covered one chain, and within six months the evenings-and-weekends favor had become a studio.",
  "Sentinel Forge exists because trust me is not a safety feature. We design the launch so the dangerous moves are structurally impossible rather than merely promised against, then we hand the founder a page she can show her entire community as proof. That is the whole company: make the bad outcomes impossible to stumble into, and make the safety something anyone can check for themselves.",
];

export function OriginStory() {
  return (
    <section className="py-[clamp(3.5rem,7vw,6rem)]">
      <Container>
        <div className="mx-auto max-w-[46rem]">
          <h2
            data-motion="about-origin-heading"
            className="text-balance font-heading text-[length:var(--font-size-headline)] font-semibold leading-[var(--line-height-headline)] tracking-[var(--letter-spacing-headline)] text-[var(--color-cream-text)]"
          >
            How Sentinel Forge started
          </h2>
          <div className="mt-[var(--space-md)] flex flex-col gap-[var(--space-md)]">
            {paragraphs.map((text, i) => (
              <p
                key={i}
                data-motion="about-origin-paragraph"
                className="text-pretty font-sans text-[length:var(--font-size-body)] leading-[var(--line-height-body)] text-[var(--color-cream-text)]/95"
              >
                {text}
              </p>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
