import { Topbar } from "@/components/layout/Topbar";
import { Card } from "@/components/ui/Card";
import { Stat } from "@/components/ui/Stat";
import { LoadChart } from "@/components/charts/LoadChart";
import { mockTrend, mockWorkouts } from "@/lib/mock";
import { format } from "date-fns";
import { Disclaimer } from "@/components/ui/Disclaimer";
import { AddWorkoutForm } from "@/components/forms/AddWorkoutForm";

export default function TrainingPage() {
  const trend = mockTrend();
  const series = trend.map((d) => ({ date: d.date, acute: d.acuteLoad, chronic: d.chronicLoad }));
  const acute = trend.at(-1)?.acuteLoad ?? 0;
  const chronic = trend.at(-1)?.chronicLoad ?? 0;
  const acr = chronic ? acute / chronic : 1;
  const status = acr > 1.4 ? "warn" : acr < 0.8 ? "ok" : "good";
  const weeklyKm = 32.4;

  return (
    <>
      <Topbar title="Training" subtitle="Load balance and recent sessions." />
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
        <Card><Stat label="Acute (7d)" value={acute} /></Card>
        <Card><Stat label="Chronic (28d)" value={chronic} /></Card>
        <Card><Stat label="Load ratio" value={acr.toFixed(2)} status={status} delta={acr > 1.4 ? "Pull back" : acr < 0.8 ? "Detraining risk" : "Sweet spot"} /></Card>
        <Card><Stat label="Weekly km" value={weeklyKm.toFixed(1)} unit="km" /></Card>
      </section>
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <Card title="Acute vs chronic load" className="md:col-span-2">
          <LoadChart data={series} />
        </Card>
        <Card title="Recent sessions">
          <ul className="divide-y divide-border">
            {mockWorkouts.map((w) => (
              <li key={w.id} className="py-2.5">
                <div className="flex justify-between gap-2">
                  <span className="text-sm">{w.title}</span>
                  <span className="text-xs text-ink-faint">{format(new Date(w.performedAt), "EEE")}</span>
                </div>
                <div className="text-xs text-ink-muted mt-0.5">
                  {w.type} · {w.durationMin} min · RPE {w.rpe ?? "—"}
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </section>
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card title="Log a workout">
          <AddWorkoutForm />
        </Card>
        <Card title="PR tracking">
          <ul className="space-y-2.5 text-sm">
            <li className="flex justify-between"><span>5k</span><span className="tabular-nums">20:14</span></li>
            <li className="flex justify-between"><span>Bench press</span><span className="tabular-nums">102.5 kg</span></li>
            <li className="flex justify-between"><span>Back squat</span><span className="tabular-nums">140 kg</span></li>
            <li className="flex justify-between"><span>Deadlift</span><span className="tabular-nums">170 kg</span></li>
          </ul>
        </Card>
      </section>
      <Disclaimer />
    </>
  );
}
