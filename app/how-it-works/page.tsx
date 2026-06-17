import type { Metadata } from "next";
import type { ReactNode } from "react";

import { Container } from "@/components/ui/container";
import { NavBar } from "@/components/ui/nav-bar";
import { Footer } from "@/components/ui/footer";

import { PhaseSection } from "@/components/how-it-works/phase-section";
import {
  ContractArchitectureDiagram,
  AntiBotCurveDiagram,
  AntiBotLegend,
  LpLockDiagram,
  SourceVerificationDiagram,
} from "@/components/how-it-works/phase-diagrams";
import { Accordion, type AccordionItem } from "@/components/how-it-works/accordion";
import { CtaStrip } from "@/components/how-it-works/cta-strip";

export const metadata: Metadata = {
  title: "How Safe Launch Works | Sentinel Forge",
  description:
    "The hardened contract template, anti-bot logic, LP lock, and source verification explained in plain language and real detail, with the exact parameter names you can look up in the verified source.",
};

const code = (text: string): ReactNode => <code>{text}</code>;

/* ============================================================
   Phase prose. Lifted from the confirmed shape brief; inline
   code wraps real Solidity function and parameter names.
   ============================================================ */

const phase1Paragraphs: ReactNode[] = [
  <>
    The contract Sentinel Forge deploys is not written from scratch for each
    client. It starts from a hardened, reviewed template built on OpenZeppelin&apos;s{" "}
    {code("ERC20")} (or BEP-20 on BNB Smart Chain, or SPL on Solana) standard,
    the same battle-tested base that most legitimate tokens use. But the template
    is not the standard base with extras layered on; it is the standard base with
    the dangerous extras deliberately removed. There is no {code("mint()")}{" "}
    function, which means nobody, including the founder, can ever create more
    tokens after deployment. There is no {code("setMaxTx(0)")} function, the
    mechanism cheap freelancers sometimes leave in that lets an owner freeze all
    selling. There is no owner-controlled sell-block. The dangerous capabilities
    are absent because they were never written.
  </>,
  <>
    The remaining administrative functions, configuring the anti-bot parameters
    and, once launch is stable, renouncing ownership, are protected by
    OpenZeppelin&apos;s {code("Ownable")} modifier, meaning only the contract
    owner can call them before renouncement, and nobody can call them afterward.
    Renouncing ownership is the act of calling {code("renounceOwnership()")},
    which sets the owner address to the zero address{" "}
    {code("0x0000000000000000000000000000000000000000")}. After that point the
    contract runs itself: no wallet, including the founder&apos;s, can change the
    supply, the tax, the max-transaction limit, or any other parameter. The
    contract is read-only from the outside, exactly the way a community needs it
    to be.
  </>,
  <>
    Before deployment, the template goes through Sentinel Forge&apos;s Foundry
    test suite: a set of automated tests that verify the absence of mint
    functions, the behavior of each protection, and the renouncement flow. The
    PREMIUM tier includes a basic external security review of the configured
    contract on top of the internal tests. The result is a contract you can hand
    to a skeptical engineer and say &quot;read it&quot;; the source will be public
    on Etherscan, BscScan, or Solscan, and it will say exactly what we say it
    says.
  </>,
];

const phase2Paragraphs: ReactNode[] = [
  <>
    When a token launches, sniper bots monitor the mempool for the
    liquidity-add transaction and attempt to buy large quantities in the same
    block or the very next one, before real holders can react. If unchecked, they
    can capture 20 to 40 percent of the circulating supply before the first
    organic buyer gets a transaction confirmed, then dump on those buyers seconds
    later. The result is a price chart that spikes and immediately collapses, real
    holders holding bags, and a project that effectively dies on launch day. The
    founder did nothing wrong; the protection was simply missing.
  </>,
  <>
    The SafeLaunch template applies three layers simultaneously. First,{" "}
    {code("maxTransactionAmount")}: a per-transaction cap that limits how much of
    the supply any single wallet can buy in one block (configured per launch,
    typically 0.5 to 1 percent of supply for STANDARD and PREMIUM tiers). A
    sniper can still buy, but they cannot take a whale position in a single
    transaction. Second, {code("cooldownSeconds")}: a per-wallet timer that
    enforces a minimum wait between successive purchases from the same address. A
    bot running rapid sequential buys across the first seconds of a launch will
    find each transaction after the first rejected until the cooldown expires,
    slowing their accumulation to the same pace as a human buyer. Third, the
    decaying sniper tax: buys in blocks 0 through 4 are taxed at 85 percent, the
    rate steps down to 50 percent from blocks 5 through 10, then 20 percent from
    blocks 11 through 19, and reaches zero at block 20. A sniper buying at block
    zero pays an 85 percent tax on that purchase, making the economics deeply
    unfavorable. By block 11 the tax is low enough that it no longer punishes a
    slow human buyer who is simply late to the launch.
  </>,
  <>
    These three layers work together, not independently. A determined bot that is
    willing to pay the tax is still capped by {code("maxTransactionAmount")}, and
    if it tries to spread buys across multiple transactions it hits{" "}
    {code("cooldownSeconds")}. The combination means a sniper&apos;s effective
    maximum position in the first 20 blocks is small, expensive, and slow. Real
    holders who discover the token in the first minutes of trading face a
    meaningfully lower tax by the time they transact. The anti-bot parameters are
    configured as part of the SafeLaunch setup and are visible in the published
    contract source and on the verification page; there is no hidden override, and
    they cannot be changed after ownership is renounced.
  </>,
];

const phase3Paragraphs: ReactNode[] = [
  <>
    A liquidity pool is the reserve of tokens and paired currency (ETH, BNB, or
    SOL) that makes trading possible. When a founder locks liquidity, they are
    sending the LP tokens that represent ownership of that reserve into a
    third-party locker contract, UNCX Network or Team Finance, both established,
    audited platforms that are independent of Sentinel Forge and independent of
    the founder. Once locked, neither the founder nor Sentinel Forge can withdraw
    the liquidity before the unlock date. The locker contract is deployed on the
    same chain as the token; its address is public; anyone can inspect it on the
    same block explorer where the token source is verified. The unlock date and
    locked amount are visible without trusting anyone&apos;s word.
  </>,
  <>
    Sentinel Forge sets the minimum lock duration based on the tier: 6 months for
    STANDARD Fair Launch, 12 months for PREMIUM Guarded Launch. The unlock date
    is configured before locking and cannot be shortened afterward; it can only
    be extended. The LP lock details, the locker provider, the locked LP token
    amount, the percentage of total supply it represents, and the exact unlock
    date with a live ticking countdown, appear on the verification page that
    Sentinel Forge publishes with every launch. When Priya shares that page in her
    Discord, her community can click through to the locker contract directly and
    confirm the details themselves. This is what turns &quot;the liquidity is
    locked&quot; from a claim into a fact.
  </>,
];

const phase4Paragraphs: ReactNode[] = [
  <>
    When a contract is deployed to Ethereum, BNB Smart Chain, or Solana, the
    blockchain stores the compiled bytecode. Bytecode is not readable by humans.
    Source verification is the process of submitting the original Solidity (or
    Rust, for SPL) source code to the block explorer, Etherscan, BscScan, or
    Solscan, which compiles it and confirms that the result matches the deployed
    bytecode exactly. Once verified, the explorer displays the human-readable
    source under a Contract tab with a green checkmark, and anyone can read every
    function, every modifier, and every parameter in plain Solidity. An
    unverified contract is a black box; a verified one is an open book.
  </>,
  <>
    Source verification is a non-optional step in the SafeLaunch process for
    every tier. After deployment and anti-bot configuration, Sentinel Forge
    submits the source, confirms the green checkmark on the explorer, and includes
    a working deep link to the verified source in the delivery. The verification
    page published with the launch surfaces this as one of the primary checks:
    &quot;Source verified on Etherscan&quot; with a direct link to the
    contract&apos;s Code tab. A skeptical community member like Marcus does not
    have to take anyone&apos;s word for it; he clicks the link, reads the
    contract, and confirms for himself that there is no {code("mint()")}, no
    hidden backdoor, and that the {code("maxTransactionAmount")} and{" "}
    {code("cooldownSeconds")} values match what the founder told him. That is the
    whole point: the proof is there, it is real, and it is inspectable.
  </>,
];

/* ============================================================
   Technical specification accordion (10 items).
   ============================================================ */

const specItems: AccordionItem[] = [
  {
    id: "oz-base",
    question: "OpenZeppelin ERC-20 base",
    answer: (
      <>
        The token inherits from OpenZeppelin&apos;s <code>ERC20</code> contract
        (v5.x), the most widely reviewed ERC-20 implementation in use. The full
        inheritance chain is visible in the verified source. No custom transfer
        logic overrides the base without explicit modifiers; the base behavior is
        preserved.
      </>
    ),
  },
  {
    id: "no-mint",
    question: <>No <code>mint()</code> function</>,
    answer: (
      <>
        The template does not include any function that creates new tokens after
        deployment. The initial supply is minted once in the constructor and
        distributed to the configured recipient addresses. There is no{" "}
        <code>mint()</code>, <code>mintTo()</code>, <code>_mintExtra()</code>, or
        equivalent function in the contract. The absence of a mint function is
        visible in the verified source and is checked as part of the verification
        page output.
      </>
    ),
  },
  {
    id: "no-honeypot",
    question: <>No <code>setMaxTx(0)</code> honeypot mechanism</>,
    answer: (
      <>
        Some contracts include a <code>setMaxWalletSize()</code> or{" "}
        <code>setMaxTx()</code> function that an owner can call to set the maximum
        transaction amount to zero, effectively freezing all trading. The
        SafeLaunch template does not include this function. The{" "}
        <code>maxTransactionAmount</code> parameter is set at launch and is
        reduced toward zero only as part of the anti-bot cooldown schedule; it
        cannot be set to zero by an owner after renouncement.
      </>
    ),
  },
  {
    id: "only-owner",
    question: <><code>onlyOwner</code> modifier on administrative functions</>,
    answer: (
      <>
        The functions that can change contract state before renouncement (
        <code>setMaxTransactionAmount</code>, <code>setCooldownSeconds</code>,{" "}
        <code>renounceOwnership</code>) are protected by OpenZeppelin&apos;s{" "}
        <code>Ownable</code> <code>onlyOwner</code> modifier. Only the wallet that
        deployed the contract can call them. After <code>renounceOwnership()</code>{" "}
        is called, no wallet can call them.
      </>
    ),
  },
  {
    id: "renounce",
    question: <><code>renounceOwnership()</code> built in</>,
    answer: (
      <>
        The template includes OpenZeppelin&apos;s standard{" "}
        <code>renounceOwnership()</code> function. Calling it sets{" "}
        <code>_owner</code> to the zero address{" "}
        <code>0x0000000000000000000000000000000000000000</code>. After this call,
        no wallet can call any <code>onlyOwner</code> function. The renouncement
        transaction is on-chain and is shown on the verification page with a link
        to the explorer transaction.
      </>
    ),
  },
  {
    id: "max-tx",
    question: <><code>maxTransactionAmount</code>: per-block buy cap</>,
    answer: (
      <>
        Configured at launch as a percentage of total supply (typically 0.5 to 1
        percent for STANDARD and PREMIUM). Stored as an absolute token amount in
        the contract. Any single buy transaction that exceeds this amount is
        reverted. The parameter is visible in the verified source and on the
        verification page.
      </>
    ),
  },
  {
    id: "cooldown",
    question: <><code>cooldownSeconds</code>: per-wallet buy interval</>,
    answer: (
      <>
        A minimum number of seconds that must pass between successive buy
        transactions from the same wallet address. Configured at launch (typically
        15 to 30 seconds for STANDARD and PREMIUM). Enforced by storing the
        last-buy timestamp per address and reverting transactions that arrive
        before the cooldown expires. This parameter is visible in the verified
        source.
      </>
    ),
  },
  {
    id: "decaying-tax",
    question: "Decaying sniper tax: block-by-block schedule",
    answer: (
      <>
        Applied to buy transactions across the first 20 blocks after launch. The
        recommended steep-decay schedule: 85 percent at blocks 0 through 4, 50
        percent at blocks 5 through 10, 20 percent at blocks 11 through 19, and 0
        percent at block 20 and beyond. The block number at launch is stored in the
        contract; the effective tax for any given buy is calculated from the current
        block minus the launch block. Event emissions{" "}
        <code>TaxApplied(address buyer, uint256 block, uint256 taxRate)</code> are
        on-chain and inspectable. The schedule is configurable per launch; moderate
        and light variants are available for communities with different needs.
      </>
    ),
  },
  {
    id: "events",
    question: "Event emissions for all state changes",
    answer: (
      <>
        Every significant action emits a named event:{" "}
        <code>MaxTransactionAmountUpdated</code>, <code>CooldownUpdated</code>,{" "}
        <code>TaxApplied</code>, <code>OwnershipTransferred</code> (from
        OpenZeppelin). These events are visible in the transaction logs on the
        block explorer and provide a complete, on-chain audit trail of every
        action taken on the contract.
      </>
    ),
  },
  {
    id: "chains",
    question: "Chain support: Ethereum, BNB Smart Chain, Solana",
    answer: (
      <>
        The ERC-20 template deploys to Ethereum Mainnet (verified on Etherscan)
        and BNB Smart Chain (verified on BscScan). The SPL token variant deploys
        to Solana Mainnet (verified on Solscan) and is handled separately by Dorin
        Crandall&apos;s Rust-based pipeline. Chain selection is one of the first
        questions in the intake flow.
      </>
    ),
  },
];

/* ============================================================
   FAQ accordion (8 items).
   ============================================================ */

const faqItems: AccordionItem[] = [
  {
    id: "add-mint-later",
    question: "Can someone add a mint function to the contract later?",
    answer: (
      <>
        No. Solidity contracts are immutable after deployment; you cannot add or
        remove functions from a deployed contract. The absence of a{" "}
        <code>mint()</code> function is permanent from the moment the contract is
        deployed. After ownership is renounced, there is no mechanism by which
        anyone, including Sentinel Forge, can modify the contract&apos;s code or
        add new functions. What is deployed is what it is, forever.
      </>
    ),
  },
  {
    id: "locker-down",
    question:
      "What if the LP lock provider (UNCX or Team Finance) goes down or is hacked?",
    answer: (
      <>
        The LP tokens are held by the locker&apos;s smart contract on-chain, not
        by UNCX or Team Finance as a company. If the company ceased to exist, the
        on-chain contract would still hold the tokens according to its programmed
        rules. UNCX and Team Finance are both established, independently audited
        platforms with substantial locked value; their locker contracts have been
        in production for years. Sentinel Forge uses them because they are the
        industry standard for this use case, not because they are a guarantor we
        vouch for. The locker contract address is always disclosed in the
        verification page so community members can monitor it independently.
      </>
    ),
  },
  {
    id: "really-public",
    question: "Is the source code really public, or do you just say it is?",
    answer: (
      <>
        The verified source on Etherscan, BscScan, or Solscan is not a document we
        upload separately; it is a confirmation from the block explorer that the
        Solidity source we submitted compiles to exactly the same bytecode that is
        deployed at the contract address. If the source did not match the deployed
        code, the explorer would not show the green checkmark. Every verification
        page we publish includes a direct deep link to the explorer&apos;s Code
        tab for the contract, where the source is displayed. There is no barrier
        to reading it; it requires no account, no permission, and no trust in us.
      </>
    ),
  },
  {
    id: "rug-after-lock",
    question: "Can the founder rug-pull the liquidity even after the LP is locked?",
    answer: (
      <>
        No, not during the lock period. The LP tokens that represent ownership of
        the liquidity pool are in the locker contract&apos;s custody, not the
        founder&apos;s wallet. The founder&apos;s wallet does not have the ability
        to withdraw them before the unlock date. After the unlock date, the
        founder can withdraw the LP tokens (this is by design; a permanent lock is
        not necessary or standard) and could in principle remove liquidity. This
        is why the lock duration matters: 6 to 12 months gives the community time
        to establish real trading activity and for the token to trade on its own
        merits. The unlock date is always visible and public.
      </>
    ),
  },
  {
    id: "params-after-launch",
    question: "What happens to the anti-bot parameters after the launch period?",
    answer: (
      <>
        Once the sniper tax has decayed to zero and the launch is stable
        (typically a few minutes after launch, once block 20 is reached on the
        recommended steep-decay schedule), the{" "}
        <code>maxTransactionAmount</code> and <code>cooldownSeconds</code>{" "}
        parameters can be relaxed or removed by the owner before renouncement.
        Sentinel Forge includes a recommended post-launch configuration in the
        delivery. After renouncement, no parameter can be changed by anyone. The
        final parameter values at renouncement are the permanent values and are
        visible in the verified source.
      </>
    ),
  },
  {
    id: "hurt-late-buyers",
    question: "Does the decaying tax hurt normal buyers who are just late to the launch?",
    answer: (
      <>
        By design, the tax is structured so that early snipers bear the heaviest
        cost. Blocks 0 through 4 are taxed at 85 percent, which is economically
        ruinous for bots but extremely unlikely for a human buyer to hit unless
        they were already watching the mempool. By blocks 5 through 10 the tax
        drops to 50 percent, and by blocks 11 through 19 it is 20 percent. At
        15-second Ethereum block times, block 5 is about 75 seconds after launch;
        a human who sees an announcement, clicks a link, and completes a
        transaction is buying somewhere in that 50 to 20 percent window, not the
        85 percent zone. Block 20 and beyond is 0 percent: normal trading. BNB
        Smart Chain&apos;s roughly 3-second block time compresses the whole window
        to about 60 seconds. The schedule is configurable per launch; for slower
        community launches, Sentinel Forge can extend the cooldown period or slow
        the decay.
      </>
    ),
  },
  {
    id: "premium-review",
    question: "What does the PREMIUM security review actually check?",
    answer: (
      <>
        The PREMIUM tier includes a basic security review by a third-party
        contract reviewer (not a full formal audit, which would cost $10,000 to
        $50,000 and is beyond the scope of most token launches). The reviewer
        checks the configured contract against the template, looks for any
        unexpected modifications to the codebase, reviews the anti-bot parameter
        configuration for correctness, and checks for common ERC-20
        vulnerabilities. The review findings and confirmation are included in the
        delivery documentation. For reference: the template itself has been
        internally reviewed by Mireille Okonkwo, who spent three years on a
        protocol security team before joining Sentinel Forge; the per-launch review
        is an additional check on the specific configuration.
      </>
    ),
  },
  {
    id: "utility-or-meme",
    question: "Can we launch a utility token with this, or is it only for meme tokens?",
    answer: (
      <>
        The template supports any ERC-20 use case: meme tokens, community tokens,
        product utility tokens, governance tokens. The anti-bot logic and LP lock
        apply equally regardless of the token&apos;s purpose. The only difference
        between a meme launch and a utility launch is the configuration (for a
        utility token, the founder may want a longer cooldown and a presale config
        rather than a pure open launch), and the tier (PREMIUM is the right fit for
        a serious utility token with a product behind it). Solana SPL launches
        follow a parallel process and support the same protections on a slightly
        different technical path. Chain and token type are the first questions in
        the intake flow.
      </>
    ),
  },
];

export default function HowItWorksPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <NavBar />
      <main className="flex-1">
        {/* ---------- Hero ---------- */}
        <header className="border-b border-[var(--color-border)]">
          <Container className="py-[clamp(3rem,7vw,6rem)]">
            <div className="max-w-[58ch]">
              <p className="font-sans text-[0.8125rem] font-semibold uppercase tracking-[0.04em] text-[var(--color-honey-text)]">
                The Process
              </p>
              <h1 className="mt-[var(--space-sm)] font-heading text-[clamp(2.4rem,5vw,4rem)] font-semibold leading-[1.05] tracking-[-0.01em] text-[var(--color-text)] text-balance">
                Safe is not a claim. It is a construction.
              </h1>
              <p className="mt-[var(--space-md)] max-w-[64ch] font-sans text-[var(--font-size-body-lead)] leading-[var(--line-height-body-lead)] text-[var(--color-text-muted)]">
                This page walks through the four things Sentinel Forge does to a
                token contract and a launch so that anyone, a skeptical advisor or
                a community member at midnight, can verify it independently. It is
                written for a smart non-technical reader and a technical advisor
                equally: plain language first, the exact parameter names
                underneath. Here is each one, in order, with the specifics.
              </p>
            </div>
          </Container>
        </header>

        {/* ---------- Phase sections ---------- */}
        <Container className="flex flex-col gap-[var(--space-xl)] py-[clamp(3rem,7vw,6rem)]">
          <PhaseSection
            step="01"
            anchorId="contract-architecture"
            heading="A template where the dangerous parts were never built in"
            paragraphs={phase1Paragraphs}
            diagram={<ContractArchitectureDiagram />}
          />
          <PhaseSection
            step="02"
            anchorId="anti-bot-logic"
            heading="Three layers that make sniper bots unprofitable"
            paragraphs={phase2Paragraphs}
            diagram={<AntiBotCurveDiagram />}
            diagramAside={<AntiBotLegend />}
            diagramFirst
          />
          <PhaseSection
            step="03"
            anchorId="lp-lock"
            heading="Liquidity your community can verify is locked"
            paragraphs={phase3Paragraphs}
            diagram={<LpLockDiagram />}
          />
          <PhaseSection
            step="04"
            anchorId="source-verification"
            heading="A contract anyone can read"
            paragraphs={phase4Paragraphs}
            diagram={<SourceVerificationDiagram />}
            diagramFirst
          />
        </Container>

        {/* ---------- Technical specification accordion ---------- */}
        <section className="border-t border-[var(--color-border)] bg-[var(--color-panel)]/40">
          <Container className="py-[clamp(3rem,6vw,5rem)]">
            <div className="max-w-[58ch]">
              <h2 className="font-heading text-[clamp(1.9rem,3.4vw,3rem)] font-semibold leading-[1.12] tracking-[-0.005em] text-[var(--color-text)] text-balance">
                What is in the template
              </h2>
              <p className="mt-[var(--space-sm)] font-sans text-[var(--font-size-body)] leading-[var(--line-height-body)] text-[var(--color-text-muted)]">
                The specific protections built into every SafeLaunch contract,
                with the exact parameter names for advisors who want to look them
                up in the verified source.
              </p>
            </div>
            {/* two columns at wide: split into two independent accordion
                groups so an expanding item never reflows across columns */}
            <div className="mt-[var(--space-md)] grid grid-cols-1 items-start gap-[var(--space-2xs)] md:grid-cols-2 md:gap-[var(--space-sm)]">
              <Accordion items={specItems.slice(0, 5)} />
              <Accordion items={specItems.slice(5)} />
            </div>
          </Container>
        </section>

        {/* ---------- FAQ accordion ---------- */}
        <section className="border-t border-[var(--color-border)]">
          <Container className="py-[clamp(3rem,6vw,5rem)]">
            <div className="mx-auto max-w-[800px]">
              <div className="max-w-[58ch]">
                <h2 className="font-heading text-[clamp(1.9rem,3.4vw,3rem)] font-semibold leading-[1.12] tracking-[-0.005em] text-[var(--color-text)] text-balance">
                  Questions from advisors and community members
                </h2>
                <p className="mt-[var(--space-sm)] font-sans text-[var(--font-size-body)] leading-[var(--line-height-body)] text-[var(--color-text-muted)]">
                  The questions Devon asks before recommending us. Answered
                  plainly.
                </p>
              </div>
              <div className="mt-[var(--space-md)]">
                <Accordion items={faqItems} />
              </div>
            </div>
          </Container>
        </section>

        {/* ---------- CTA strip ---------- */}
        <CtaStrip />
      </main>
      <Footer />
    </div>
  );
}
