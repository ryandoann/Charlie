import { Topbar } from "@/components/layout/Topbar";
import { Card } from "@/components/ui/Card";
import { Stat } from "@/components/ui/Stat";
import { mockMeals, mockToday } from "@/lib/mock";
import { AddMealForm } from "@/components/forms/AddMealForm";
import { Disclaimer } from "@/components/ui/Disclaimer";
import { format } from "date-fns";

export default function NutritionPage() {
  const today = mockToday();
  const calorieTarget = 2600;
  const proteinTarget = 180;

  const macros = [
    { name: "Protein", g: today.proteinG, target: proteinTarget, color: "bg-accent" },
    { name: "Carbs", g: today.carbsG, target: 320, color: "bg-signal-info" },
    { name: "Fat", g: today.fatG, target: 80, color: "bg-signal-ok" },
  ];

  return (
    <>
      <Topbar title="Nutrition" subtitle="Macros, hydration, and AI nutrition guidance." />
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
        <Card><Stat label="Calories" value={today.calories} unit={`/ ${calorieTarget} kcal`} /></Card>
        <Card><Stat label="Protein" value={today.proteinG} unit={`/ ${proteinTarget} g`} status={today.proteinG >= proteinTarget * 0.85 ? "good" : "warn"} /></Card>
        <Card><Stat label="Carbs" value={today.carbsG} unit="g" /></Card>
        <Card><Stat label="Hydration" value={(today.hydrationMl / 1000).toFixed(1)} unit="L" /></Card>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <Card title="Macro split" className="md:col-span-1">
          <div className="space-y-3">
            {macros.map((m) => {
              const pct = Math.min(100, (m.g / m.target) * 100);
              return (
                <div key={m.name}>
                  <div className="flex justify-between text-xs text-ink-muted mb-1">
                    <span>{m.name}</span>
                    <span className="tabular-nums">{Math.round(m.g)} / {m.target} g</span>
                  </div>
                  <div className="h-2 rounded-full bg-bg-subtle overflow-hidden">
                    <div className={`h-full ${m.color}`} style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
        <Card title="Today's meals" className="md:col-span-2">
          <ul className="divide-y divide-border">
            {mockMeals.map((m) => (
              <li key={m.id} className="py-2.5 flex justify-between gap-3">
                <div>
                  <div className="text-sm">{m.name}</div>
                  <div className="text-xs text-ink-muted mt-0.5">
                    {m.calories} kcal · P {m.proteinG} · C {m.carbsG} · F {m.fatG}
                  </div>
                </div>
                <div className="text-xs text-ink-faint">{format(new Date(m.consumedAt), "HH:mm")}</div>
              </li>
            ))}
          </ul>
        </Card>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card title="Log a meal">
          <AddMealForm />
        </Card>
        <Card title="AI nutrition take">
          <p className="text-sm leading-relaxed text-ink">
            You're tracking towards a 2,600 kcal day with {today.proteinG}g protein. To support tomorrow's
            higher-load session, add a 30g protein + 60g carb snack within 90 min post-workout. Hit 3L of water.
          </p>
        </Card>
      </section>
      <Disclaimer />
    </>
  );
}
