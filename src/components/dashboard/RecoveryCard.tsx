import { Card } from "@/components/ui/Card";
import { Ring } from "@/components/ui/Ring";
import type { InsightOutput } from "@/types";

const COLOR: Record<string, string> = {
  optimal: "#42d392",
  adequate: "#7cf2c8",
  compromised: "#f0c674",
  poor: "#ef6b6b",
};

export function RecoveryCard({ insight }: { insight: InsightOutput }) {
  return (
    <Card title="Recovery" subtitle="Composite of sleep, HRV, RHR, load, energy" className="md:col-span-1">
      <div className="flex items-center gap-6">
        <Ring
          value={insight.recoveryScore}
          color={COLOR[insight.recoveryStatus]}
          label={insight.recoveryStatus}
        />
        <div className="flex-1 min-w-0">
          <p className="text-sm text-ink leading-relaxed">{insight.summary}</p>
          {insight.riskFlags.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {insight.riskFlags.map((f) => (
                <span key={f} className="pill text-signal-warn border-signal-warn/30">
                  ⚠ {f.replace(/_/g, " ")}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}
