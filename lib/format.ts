const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export function formatMonthYear(dateStr: string | null): string {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  return `${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

export function formatDateRange(
  start: string | null,
  end: string | null
): string {
  const startLabel = formatMonthYear(start);
  const endLabel = end ? formatMonthYear(end) : "Present";
  return startLabel ? `${startLabel} – ${endLabel}` : endLabel;
}

function formatYear(dateStr: string | null): string {
  if (!dateStr) return "";
  return `${new Date(dateStr).getUTCFullYear()}`;
}

export function formatYearRange(
  start: string | null,
  end: string | null
): string {
  const startLabel = formatYear(start);
  const endLabel = end ? formatYear(end) : "Present";
  return startLabel ? `${startLabel} – ${endLabel}` : endLabel;
}

export function prettifyStatus(status: string | null): string {
  if (!status) return "";
  return status
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
