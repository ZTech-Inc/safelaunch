import type { Token } from "@/lib/data";

function Explainer({
  term,
  href,
  children,
}: {
  term: string;
  href: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h3 className="font-heading text-[length:var(--font-size-title)] font-semibold leading-[var(--line-height-title)] text-[var(--color-text)]">
        {term}
      </h3>
      <p className="mt-2 text-[length:var(--font-size-body)] leading-[var(--line-height-body)] text-[var(--color-text-muted)]">
        {children}{" "}
        <a
          href={href}
          className="underline-draw font-medium text-[var(--color-accent-teal-deep)]"
        >
          See the detail below.
        </a>
      </p>
    </div>
  );
}

export function WhatThisMeans({ token }: { token: Token }) {
  return (
    <div className="flex flex-col gap-8">
      <Explainer term="No mint function" href="#admin-functions">
        The contract has no mechanism to create new tokens. Nobody, not even the
        founder, can increase the supply after launch. What you see is what there
        will ever be: {new Intl.NumberFormat("en-US").format(token.totalSupply)}{" "}
        {token.symbol}.
      </Explainer>

      <Explainer term="Owner renounced" href="#owner-status">
        {token.ownerRenounced
          ? "The founder permanently gave up administrative control of the contract. No one can change the rules, the taxes, or the supply. The contract runs itself."
          : "Renouncing means the founder gives up the ability to change the rules later. On this token that step is still pending, shown plainly rather than hidden."}
      </Explainer>

      <Explainer term={`LP locked ${token.lpLockedPercent}%`} href="#lp-lock">
        The liquidity that lets people buy and sell this token is held in a
        third-party vault until the unlock date shown below. The founder cannot
        pull it before then.
      </Explainer>
    </div>
  );
}
