import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Chart formatting utilities
export function formatMonth(label: string) {
  const month = Number(label.slice(4, 6));
  const names = [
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
  return names[month - 1] ?? label;
}

export function formatDay(label: string) {
  const day = Number(label.slice(6, 8));
  return day.toString();
}

// yyyymmdd -> "Mon D" (e.g., 20230102 -> "Jan 2")
export function formatMonthDay(label: string) {
  if (!label || label.length < 8) return label;
  const month = Number(label.slice(4, 6));
  const day = Number(label.slice(6, 8));
  const names = [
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
  const mon = names[month - 1] ?? "";
  return mon ? `${mon} ${day}` : label;
}

// yyyymm -> "Mon YYYY" (e.g., 202502 -> "Feb 2025")
export function formatYearMonth(label: string) {
  if (!label || label.length < 6) return label;
  const year = label.slice(0, 4);
  const month = Number(label.slice(4, 6));
  const names = [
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
  const mon = names[month - 1] ?? "";
  return mon ? `${mon}` : label;
}

export function formatShortNumber(value: number) {
  const abs = Math.abs(value);
  if (abs >= 1_000_000_000) return `${(value / 1_000_000_000).toFixed(1)}B`;
  if (abs >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (abs >= 1_000) return `${(value / 1_000).toFixed(1)}K`;
  return `${value}`;
}

export function formatKRWShort(value: number) {
  return `₩${formatShortNumber(value)}`;
}

// Transform Date object to YYYYMMDD format
export function formatDateToSlash(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}${month}${day}`;
}

// Format date based on report type
export function formatDateByReportType(
  date: Date,
  reportType: "daily" | "monthly" | "yearly" | "custom"
): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  switch (reportType) {
    case "daily":
      return `${year}${month}${day}`; // YYYYMMDD (8 digits)
    case "monthly":
      return `${year}${month}`; // YYYYMM (6 digits)
    case "yearly":
      return `${year}`; // YYYY (4 digits)
    case "custom":
      return `${year}${month}`; // YYYYMM (6 digits)
    default:
      return `${year}${month}${day}`;
  }
}

// Returns list of months between two ISO dates (inclusive)
// format: 'yyyymm' (default) or 'label' for short month labels like 'Jan 2023'
export function monthsBetween(
  startIso: string,
  endIso: string,
  format: "yyyymm" | "label" = "yyyymm"
): string[] {
  if (!startIso || !endIso) return [];
  const start = new Date(startIso);
  const end = new Date(endIso);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return [];

  // Normalize to first day of month
  const cursor = new Date(start.getFullYear(), start.getMonth(), 1);
  const last = new Date(end.getFullYear(), end.getMonth(), 1);

  const names = [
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

  const out: string[] = [];
  while (cursor <= last) {
    const y = cursor.getFullYear();
    const m = cursor.getMonth() + 1;
    if (format === "label") {
      out.push(`${names[m - 1]} ${y}`);
    } else {
      const mm = m < 10 ? `0${m}` : `${m}`;
      out.push(`${y}${mm}`);
    }
    // advance 1 month
    cursor.setMonth(cursor.getMonth() + 1);
  }
  return out;
}
