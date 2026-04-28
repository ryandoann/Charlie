import { Topbar } from "@/components/layout/Topbar";
import { Card } from "@/components/ui/Card";
import { Stat } from "@/components/ui/Stat";
import { SleepChart } from "@/components/charts/SleepChart";
import { mockTrend, mockToday } from "@/lib/mock";
import { Disclaimer } from "@/components/ui/Disclaimer";

export default function SleepPage() {
  const trend = mockTrend();
  const today = mockToday();
  const series = trend.map((d) => ({ date: d.date, sleepScore: d.sleepScore }));

  // mock breakdown
  const total = 7 * 60 + 22; // 7h22
  const deep = 78;
  const rem = 102;
  const light = total - deep - rem - 18;
  const awake = 18;

  const stages = [
    { name: "Deep", min: deep, color: "bg-signal-info" },
    { name: "REM", min: rem, color: "bg-accent" },
    { name: "Light", min: light, color: "bg-signal-ok/70" },
    { name: "Awake", min: awake, color: "bg-signal-bad/60" },
  ];

  return (
    <>
      <Topbar title="Sleep" subtitle="Architecture, efficiency, and trend." />
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
        <Card><Stat label="Sleep score" value={today.sleepScore} status={today.sleepScore >= 80 ? "good" : "ok"} /></Card>
        <Card><Stat label="Total" value={`${Math.floor(total / 60)}h ${total % 60}m`} /></Card>
        <Card><Stat label="Efficiency" value="92" unit="%" /></Card>
        <Card><Stat label="HR low" value="48" unit="bpm" /></Card>
      </section>
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <Card title="Last 14 days" className="md:col-span-2">
          <SleepChart data={series} />
        </Card>
        <Card title="Stages last night">
          <div className="space-y-2.5">
            {stages.map((s) => (
              <div key={s.name}>
                <div className="flex justify-between text-xs text-ink-muted mb-1">
                  <span>{s.name}</span>
                  <span>{Math.floor(s.min / 60)}h {s.min % 60}m</span>
                </div>
                <div className="h-2 rounded-full bg-bg-subtle overflow-hidden">
                  <div className={`h-full ${s.color}`} style={{ width: `${(s.min / total) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </section>
      <Disclaimer />
    </>
  );
}
