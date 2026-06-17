import { cn } from "@/lib/utils";
import { COMPARISON_ROWS, type ComparisonCell } from "./pricing-data";

// The three launch tiers as columns, with the price range shown under each
// name. RETAINER is excluded by design (it is a recurring add-on, not a launch
// tier). Prices are pulled straight from the confirmed brief so the header reads
// correctly even before the shared service data settles.
const COLUMNS = [
  { key: "basic" as const, name: "Verified Token", price: "$200 to $400" },
  { key: "standard" as const, name: "Fair Launch", price: "$600 to $1,500", highlighted: true },
  { key: "premium" as const, name: "Guarded Launch", price: "$1,800 to $3,500" },
];

/**
 * The feature-by-feature comparison. The page itself scrolls vertically, so the
 * header row sticks to the top of the viewport while you read the rows, and the
 * feature-name column sticks to the left when the table scrolls horizontally on
 * a narrow screen. Included / excluded is carried by a colored mark, a distinct
 * shape, AND a ✓ / ✗ character, so the meaning never depends on color alone.
 */
export function ComparisonTable() {
  return (
    <div
      className={cn(
        "w-full max-w-full rounded-[var(--radius-card)] border border-[var(--color-border)]",
        // Mobile: a contained horizontal scroller. position: relative makes this
        // the containing block for the table's sticky cells, so the wide table
        // scrolls inside this box and never widens the page; the feature-name
        // column stays put via position: sticky; left: 0.
        "relative overflow-x-auto",
        // Desktop / tablet: the table fits, so drop the scroll context entirely
        // (static + visible). That lets the header row stick to the top of the
        // viewport as the page scrolls down through the rows (brief State 3),
        // which a scroll-container ancestor would otherwise prevent.
        "md:static md:overflow-visible",
      )}
      role="region"
      aria-label="Feature comparison across the three launch tiers"
      tabIndex={0}
    >
      <table className="w-full min-w-[640px] border-collapse text-left">
        <caption className="sr-only">
          Features included in the Verified Token, Fair Launch, and Guarded
          Launch tiers.
        </caption>
        <thead>
          <tr>
            <th
              scope="col"
              className={cn(
                "sticky left-0 top-0 z-[3]",
                "bg-[var(--color-panel-sunken)] align-bottom",
                "px-4 py-4 sm:px-5",
                "font-heading text-[var(--font-size-title)] font-semibold text-[var(--color-text)]",
              )}
            >
              What is included
            </th>
            {COLUMNS.map((col) => (
              <th
                key={col.key}
                scope="col"
                className={cn(
                  "sticky top-0 z-[2] min-w-[110px] align-bottom",
                  "px-4 py-4 text-center sm:px-5",
                  col.highlighted
                    ? "bg-[var(--color-success-subtle)]"
                    : "bg-[var(--color-panel-sunken)]",
                )}
              >
                <span className="block font-heading text-[var(--font-size-title)] font-semibold leading-tight text-[var(--color-text)]">
                  {col.name}
                </span>
                <span className="mt-1 block text-[0.8rem] font-normal text-[var(--color-text-muted)] [font-variant-numeric:tabular-nums]">
                  {col.price}
                </span>
                {col.highlighted && (
                  <span className="mt-1 block text-[var(--font-size-label)] font-semibold tracking-[0.04em] text-[var(--color-success-text)]">
                    Most common
                  </span>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {COMPARISON_ROWS.map((row, rowIndex) => (
            <tr
              key={row.feature}
              className="group border-t border-[var(--color-border)] transition-colors duration-[var(--motion-duration-fast)] hover:bg-[var(--color-panel-sunken)]/60"
            >
              <th
                scope="row"
                className={cn(
                  "sticky left-0 z-[1] min-w-[200px] max-w-[280px]",
                  // Solid ground so horizontally-scrolled cells do not bleed under it.
                  rowIndex % 2 === 0
                    ? "bg-[var(--color-ground)]"
                    : "bg-[var(--color-panel)]",
                  "px-4 py-3.5 text-left text-[0.95rem] font-medium text-[var(--color-text)] sm:px-5",
                  "group-hover:bg-[var(--color-panel-sunken)]",
                )}
              >
                {row.feature}
              </th>
              <Cell cell={row.basic} striped={rowIndex % 2 === 0} />
              <Cell cell={row.standard} striped={rowIndex % 2 === 0} highlighted />
              <Cell cell={row.premium} striped={rowIndex % 2 === 0} />
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Cell({
  cell,
  striped,
  highlighted = false,
}: {
  cell: ComparisonCell;
  striped: boolean;
  highlighted?: boolean;
}) {
  return (
    <td
      className={cn(
        "px-4 py-3.5 text-center align-middle sm:px-5",
        // Keep the STANDARD column gently tinted down the whole table so it ties
        // back to the highlighted card without shouting.
        highlighted
          ? "bg-[var(--color-success-subtle)]/45"
          : striped
            ? "bg-[var(--color-ground)]/40"
            : undefined,
      )}
    >
      {cell.kind === "text" ? (
        <span className="text-[0.9rem] font-medium text-[var(--color-text)] [font-variant-numeric:tabular-nums]">
          {cell.value}
        </span>
      ) : cell.included ? (
        <span className="inline-flex items-center justify-center">
          <span
            aria-hidden="true"
            className="text-[1.05rem] font-bold leading-none text-[var(--color-accent-teal-deep)]"
          >
            ✓
          </span>
          <span className="sr-only">Included</span>
        </span>
      ) : (
        <span className="inline-flex items-center justify-center">
          <span
            aria-hidden="true"
            className="text-[1.05rem] leading-none text-[var(--color-text-muted)]"
          >
            ✗
          </span>
          <span className="sr-only">Not included</span>
        </span>
      )}
    </td>
  );
}
