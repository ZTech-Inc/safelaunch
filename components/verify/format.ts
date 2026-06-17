// Small formatting helpers shared by the verify-detail section components.

const dateFmt = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
});

const numberFmt = new Intl.NumberFormat("en-US");

/** "March 14, 2026" from an ISO date or datetime string. */
export function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return dateFmt.format(d);
}

/** Grouped integer, e.g. 48,000,000. */
export function formatNumber(value: number): string {
  return numberFmt.format(value);
}

/** Truncate an EVM address to first 6 and last 4 characters: 0x4a7F...6f5e. */
export function truncateAddress(address: string): string {
  if (address.length <= 12) return address;
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}
