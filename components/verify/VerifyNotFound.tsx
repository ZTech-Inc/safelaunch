import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { SignatureSeal } from "./signature-seal";

/**
 * The 404-within-page state (Key State 6). The page chrome stays; the verdict
 * island shows a calm honey shield outline and a helpful, non-alarming message.
 * No coral anywhere: a missing record is a typo, not a danger.
 */
export function VerifyNotFound({ query }: { query: string }) {
  return (
    <>
      <div className="w-full bg-[var(--color-ground-dark)] py-[clamp(4rem,7vw,7rem)]">
        <div className="mx-auto max-w-[680px] px-6 text-center">
          <div className="mb-8 flex justify-center">
            <SignatureSeal state="outline" />
          </div>
          <h1 className="mb-4 font-heading text-[length:var(--font-size-headline)] font-semibold leading-[var(--line-height-headline)] tracking-[var(--letter-spacing-headline)] text-[var(--color-cream-text)]">
            We could not find a verified token at this address.
          </h1>
          <p className="mx-auto max-w-[48ch] text-[length:var(--font-size-body)] leading-[var(--line-height-body)] text-[var(--color-cream-text-muted)]">
            Nothing is wrong with the token itself. We just do not have a
            verification record for{" "}
            <span className="font-mono break-all text-[var(--color-cream-text)]">
              {query}
            </span>
            .
          </p>
        </div>
      </div>

      <Container className="py-[clamp(2.5rem,5vw,4rem)]">
        <div className="mx-auto max-w-[560px] rounded-[var(--radius-card)] bg-[var(--color-panel)] p-[clamp(1.5rem,3vw,2.5rem)] shadow-[var(--shadow-raised)]">
          <p className="text-[length:var(--font-size-body)] leading-[var(--line-height-body)] text-[var(--color-text)]">
            Check that the address is complete. Token addresses are 42 characters
            and start with 0x. Paste the whole thing and try again.
          </p>
          <p className="mt-3 text-[length:var(--font-size-body)] leading-[var(--line-height-body)] text-[var(--color-text-muted)]">
            Or browse the tokens that already have a public proof page.
          </p>
          <Button
            render={<Link href="/verify" />}
            nativeButton={false}
            variant="primary"
            className="mt-6"
          >
            See verified tokens
          </Button>
        </div>
      </Container>
    </>
  );
}
