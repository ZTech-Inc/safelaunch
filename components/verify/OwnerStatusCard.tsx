import type { Token } from "@/lib/data";
import { AddressPill } from "./AddressPill";
import { StatusMark } from "./StatusMark";

export function OwnerStatusCard({ token }: { token: Token }) {
  const renounced = token.ownerRenounced;

  return (
    <div>
      <div className="mb-5 flex items-center justify-between gap-3">
        <p className="text-[length:var(--font-size-body)] font-semibold text-[var(--color-text)]">
          Ownership
        </p>
        <StatusMark
          status={renounced ? "clear" : "partial"}
          labelText={renounced ? "Renounced" : "Not yet renounced"}
        />
      </div>

      <p className="text-[length:var(--font-size-body)] leading-relaxed text-[var(--color-text-muted)]">
        {renounced
          ? "This contract points at the null address. Administrative control has been permanently given up: the rules, the taxes, and the supply can never be changed by anyone."
          : "The founder still holds administrative control. This is typically renounced at launch. It is a pending step, not a danger, and you can check the current owner address below."}
      </p>

      <div className="mt-5">
        <p className="mb-1.5 text-[length:var(--font-size-label)] font-semibold uppercase tracking-[var(--letter-spacing-label)] text-[var(--color-text-muted)]">
          Owner address
        </p>
        <AddressPill
          address={token.ownerAddress}
          copyLabel={`Copy owner address ${token.ownerAddress}`}
        />
      </div>
    </div>
  );
}
