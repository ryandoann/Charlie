import { cn } from "@/lib/utils";

interface RingProps {
  value: number; // 0–100
  size?: number;
  stroke?: number;
  label?: string;
  sublabel?: string;
  color?: string;
  className?: string;
}

export function Ring({
  value,
  size = 156,
  stroke = 12,
  label,
  sublabel,
  color = "#7cf2c8",
  className,
}: RingProps) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (Math.max(0, Math.min(100, value)) / 100) * circumference;
  return (
    <div className={cn("relative inline-flex items-center justify-center", className)} style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} stroke="#23272f" strokeWidth={stroke} fill="none" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 800ms ease" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <div className="text-4xl font-semibold tabular-nums">{Math.round(value)}</div>
        {label && <div className="text-xs uppercase tracking-wider text-ink-muted mt-1">{label}</div>}
        {sublabel && <div className="text-xs text-ink-faint mt-0.5">{sublabel}</div>}
      </div>
    </div>
  );
}
