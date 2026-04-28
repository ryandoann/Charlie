import { cn, statusColor } from "@/lib/utils";
import type { ReactNode } from "react";

interface StatProps {
  label: string;
  value: ReactNode;
  unit?: string;
  delta?: string;
  status?: "good" | "ok" | "warn" | "bad";
  className?: string;
}

export function Stat({ label, value, unit, delta, status, className }: StatProps) {
  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <div className="stat-label">{label}</div>
      <div className="flex items-baseline gap-1.5">
        <span className={cn("stat-value", status && statusColor(status))}>{value}</span>
        {unit && <span className="text-ink-faint text-sm">{unit}</span>}
      </div>
      {delta && <div className="text-xs text-ink-muted">{delta}</div>}
    </div>
  );
}
