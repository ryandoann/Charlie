import { Topbar } from "@/components/layout/Topbar";
import { Card } from "@/components/ui/Card";
import { Stat } from "@/components/ui/Stat";
import { Sparkline } from "@/components/ui/Sparkline";
import { RecoveryCard } from "@/components/dashboard/RecoveryCard";
import { AIRecommendation } from "@/components/dashboard/AIRecommendation";
import { Disclaimer } from "@/components/ui/Disclaimer";
import { mockTrend, mockToday, mockGoals } from "@/lib/mock";
import { generateInsight } from "@/lib/ai/engine";
import Link from "next/link";

export default function DashboardPage() {
  const trend = mockTrend();
  const today = mockToday();
  const insight = generateInsight({
    today,
    trend7: trend.slice(-7),
    goalAdherence: 0.72,
    proteinTarget: 180,
    calorieTarget: 2600,
  });

  const hrvSeries = trend.map((d) => d.hrv);
  const rhrSeries = trend.map((d) => d.restingHr);
  const sleepSeries = trend.map((d) => d.sleepScore);
  const loadSeries = trend.map((d) => d.acuteLoad);

  return (
    <>
      <Topbar title="Good day" subtitle="Here's how your body is showing up today." />

      <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <RecoveryCard insight={insight} />
        <AIRecommendation insight={insight} />
      </section>

      <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
        <Card>
          <Stat label="HRV" value={today.hrv.toFixed(0)} unit="ms" status={today.hrv > 55 ? "good" : "warn"} />
          <Sparkline data={hrvSeries} color="#7cf2c8" />
        </Card>
        <Card>
          <Stat label="Resting HR" value={today.restingHr} unit="bpm" status={today.restingHr < 56 ? "good" : "warn"} />
          <Sparkline data={rhrSeries} color="#f59e6a" />
        </Card>
        <Card>
          <Stat label="Sleep score" value={today.sleepScore} status={today.sleepScore >= 80 ? "good" : today.sleepScore >= 65 ? "ok" : "warn"} />
          <Sparkline data={sleepSeries} color="#7aa2f7" />
        </Card>
        <Card>
          <Stat label="Acute load" value={today.acuteLoad} unit="au" />
          <Sparkline data={loadSeries} color="#f0c674" />
        </Card>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card title="Nutrition today">
          <div className="grid grid-cols-3 gap-4">
            <Stat label="Calories" value={today.calories} unit="kcal" />
            <Stat label="Protein" value={today.proteinG} unit="g" status={today.proteinG >= 150 ? "good" : "warn"} />
            <Stat label="Hydration" value={(today.hydrationMl / 1000).toFixed(1)} unit="L" />
          </div>
          <Link href="/nutrition" className="text-xs text-accent hover:underline mt-4 inline-block">Log a meal →</Link>
        </Card>
        <Card title="Active goals">
          <ul className="space-y-2.5">
            {mockGoals.slice(0, 3).map((g) => (
              <li key={g.id} className="flex items-center justify-between gap-3">
                <span className="text-sm text-ink truncate">{g.title}</span>
                <span className="pill">{Math.round(g.adherencePct * 100)}%</span>
              </li>
            ))}
          </ul>
          <Link href="/goals" className="text-xs text-accent hover:underline mt-4 inline-block">All goals →</Link>
        </Card>
        <Card title="Quick actions">
          <div className="flex flex-col gap-2">
            <Link href="/nutrition" className="btn-ghost justify-start">+ Log a meal</Link>
            <Link href="/training" className="btn-ghost justify-start">+ Log a workout</Link>
            <Link href="/goals" className="btn-ghost justify-start">+ Create a goal</Link>
            <Link href="/chat" className="btn-primary justify-start">Ask the AI coach</Link>
          </div>
        </Card>
      </section>

      <Disclaimer />
    </>
  );
}
