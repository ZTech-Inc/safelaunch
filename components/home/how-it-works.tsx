// "How it works" strip. Deliberately NOT a three-up icon-card row (banned in
// the brief): honey-amber numerals in Petrona, a verb phrase, one sentence of
// plain prose, separated by thin warm hairlines.

type Step = {
  n: string;
  title: string;
  body: string;
};

const steps: Step[] = [
  {
    n: "01",
    title: "Choose your chain and tier",
    body: "Tell us whether you are launching on Ethereum, BNB Smart Chain, or Solana, and pick the protection level that fits your community. No jargon, no gatekeeping.",
  },
  {
    n: "02",
    title: "We deploy a hardened token",
    body: "Your contract is built on our audited template: no hidden mint function, no honeypot sell-block, no owner functions a cheap freelancer might have left in. We verify the source on the public explorer so anyone can read it.",
  },
  {
    n: "03",
    title: "We prove it and lock the liquidity",
    body: "Ownership is renounced, or time-locked if you prefer. Liquidity is locked via UNCX or Team Finance. The unlock date is set, public, and ticking on your verification page.",
  },
  {
    n: "04",
    title: "You get a page your community can trust",
    body: "We publish your token's proof page at a link you can paste into your Discord, Telegram, or X. Verified source, renounced ownership, no mint, lock details, and a live countdown to the unlock date. Your community checks it themselves.",
  },
];

export function HowItWorks() {
  return (
    <section
      aria-labelledby="how-heading"
      className="border-t border-[var(--color-border-dark)] bg-[var(--color-ground-dark-sunken)]"
    >
      <div className="mx-auto w-full max-w-[1280px] px-[clamp(1.25rem,5vw,3rem)] py-[clamp(2.5rem,5vw,4.5rem)]">
        <div className="max-w-[46ch]">
          <h2
            id="how-heading"
            className="font-heading font-semibold text-[var(--color-cream-text)]"
            style={{
              fontSize: "var(--font-size-headline)",
              lineHeight: "var(--line-height-headline)",
              letterSpacing: "var(--letter-spacing-headline)",
              textWrap: "balance",
            }}
          >
            Four steps from idea to a token nobody can call a rug.
          </h2>
        </div>

        <ol className="mt-[var(--space-lg)] grid grid-cols-1 gap-x-[var(--space-lg)] gap-y-[var(--space-md)] sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <li
              key={step.n}
              className="border-t-2 border-[var(--color-border-dark)] pt-[var(--space-sm)]"
            >
              <span
                aria-hidden="true"
                className="block font-heading text-[2.25rem] font-semibold leading-none text-[var(--color-honey)]"
              >
                {step.n}
              </span>
              <h3 className="mt-[var(--space-xs)] font-heading text-[var(--font-size-title)] font-semibold leading-[var(--line-height-title)] text-[var(--color-cream-text)]">
                {step.title}
              </h3>
              <p className="mt-[var(--space-2xs)] font-sans text-[0.9375rem] leading-[1.55] text-[var(--color-cream-text-muted)]">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
