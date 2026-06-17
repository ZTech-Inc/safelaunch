import type { AdminFunction } from "@/lib/data";
import { StatusMark } from "./StatusMark";

function statusFor(fn: AdminFunction): {
  status: "clear" | "danger" | "partial";
  label: string;
} {
  if (!fn.present) return { status: "clear", label: "Absent" };
  if (fn.dangerous) return { status: "danger", label: "Present" };
  return { status: "partial", label: "Guarded" };
}

/**
 * The eight-function admin audit. Each row pairs the capability, a plain-language
 * description of what it would do if present, and a status mark (icon + label +
 * color, never color alone). For a clean token every row reads "Absent".
 */
export function AdminFunctionsTable({
  functions,
}: {
  functions: AdminFunction[];
}) {
  const clearCount = functions.filter((fn) => !fn.present).length;

  return (
    <div>
      <p className="mb-5 max-w-[68ch] text-[length:var(--font-size-body)] text-[var(--color-text-muted)]">
        {clearCount === functions.length
          ? `All ${functions.length} dangerous capabilities are absent from the contract. None of them were ever built in.`
          : `${clearCount} of ${functions.length} dangerous capabilities are absent. The rest are shown below with what they do.`}
      </p>
      <ul className="grid grid-cols-1 gap-x-10 gap-y-px md:grid-cols-2">
        {functions.map((fn) => {
          const { status, label } = statusFor(fn);
          return (
            <li
              key={fn.name}
              className="flex items-start justify-between gap-4 border-t border-[var(--color-border)] py-4"
            >
              <div className="min-w-0">
                <p className="text-[length:var(--font-size-body)] font-semibold text-[var(--color-text)]">
                  {fn.name}
                </p>
                <p className="mt-0.5 text-sm leading-relaxed text-[var(--color-text-muted)]">
                  {fn.description}
                </p>
              </div>
              <StatusMark
                status={status}
                labelText={label}
                className="shrink-0 pt-0.5"
              />
            </li>
          );
        })}
      </ul>
    </div>
  );
}
