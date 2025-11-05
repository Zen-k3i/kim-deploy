/**
 * Formats a numeric value according to dashboard display rules:
 * - If |value| >= 1,000,000: divide by 1M and add 'M' suffix (e.g., 1, 200M for 1,200,000,000, -1, 200M for -1,200,000,000)
 * - Otherwise: display as-is with comma formatting if > 3 digits (e.g., 200, 000 or -200, 000)
 *
 * @param value - The numeric value to format (can be negative)
 * @returns Formatted string (e.g., "1, 200M", "-1, 200M", "200, 000", or "-200, 000")
 */
function addSpaceAfterCommas(value: string): string {
  return value.replace(/,/g, ", ");
}

export function formatDashboardValue(value: number): string {
  const absValue = Math.abs(value);
  const isNegative = value < 0;

  if (absValue >= 1_000_000) {
    // Divide by 1 million and add M suffix
    const millions = absValue / 1_000_000;
    const formatted = `${millions.toLocaleString("en-US", {
      maximumFractionDigits: 0,
    })}M`;
    const withSpaces = addSpaceAfterCommas(formatted);
    return isNegative ? `-${withSpaces}` : withSpaces;
  } else {
    // Display as-is with comma formatting
    const formatted = value.toLocaleString("en-US", {
      maximumFractionDigits: 0,
    });
    return addSpaceAfterCommas(formatted);
  }
}

/**
 * Formats a numeric value with currency prefix (₩)
 */
export function formatDashboardValueWithCurrency(value: number): string {
  const formatted = formatDashboardValue(value);
  return `₩ ${formatted}`;
}

/**
 * Formats a numeric value with currency prefix (₩) showing original value with commas
 * Used for tooltips to display the full original value
 */
export function formatDashboardValueWithCurrencyOriginal(
  value: number
): string {
  const formatted = value.toLocaleString("en-US", { maximumFractionDigits: 0 });
  return `₩ ${addSpaceAfterCommas(formatted)}`;
}

/**
 * Formats an ISO date string into a compact month-year label for axes.
 * Example: "2025-11-01" -> "Nov 2025"
 */
export function formatMonthLabel(value: string | Date): string {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  const month = date.toLocaleString("en-US", { month: "short" });
  const year = date.getFullYear();
  return `${month} ${year}`;
}
