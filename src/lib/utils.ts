import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

export function avg(xs: number[]) {
  if (!xs.length) return 0;
  return xs.reduce((a, b) => a + b, 0) / xs.length;
}

export function pct(n: number, total: number) {
  if (!total) return 0;
  return Math.round((n / total) * 100);
}

export function formatNumber(n: number, digits = 0) {
  return n.toLocaleString(undefined, {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

export function statusColor(status: string) {
  switch (status) {
    case "optimal":
    case "good":
      return "text-signal-good";
    case "adequate":
    case "ok":
      return "text-signal-ok";
    case "compromised":
    case "warn":
      return "text-signal-warn";
    case "poor":
    case "bad":
      return "text-signal-bad";
    default:
      return "text-ink-muted";
  }
}
