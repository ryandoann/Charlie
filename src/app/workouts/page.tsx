import { Topbar } from "@/components/layout/Topbar";
import { Card } from "@/components/ui/Card";
import { mockPlanned } from "@/lib/mock";
import { format } from "date-fns";
import { Disclaimer } from "@/components/ui/Disclaimer";

export default function WorkoutsPage() {
  const days = [...Array(7)].map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    d.setHours(0, 0, 0, 0);
    return d;
  });
  const planned = mockPlanned;

  return (
    <>
      <Topbar title="Workout planner" subtitle="AI-built weekly plan, recovery-aware." />
      <section className="grid grid-cols-1 md:grid-cols-7 gap-3 mb-6">
        {days.map((d) => {
          const iso = d.toISOString().slice(0, 10);
          const session = planned.find((p) => p.scheduledFor === iso);
          return (
            <div key={iso} className="card-pad min-h-[180px] flex flex-col">
              <div className="flex justify-between items-baseline mb-2">
                <div className="text-xs uppercase tracking-wider text-ink-faint">{format(d, "EEE")}</div>
                <div className="text-xs text-ink-muted">{format(d, "d MMM")}</div>
              </div>
              {session ? (
                <>
                  <div className="text-sm font-medium mb-1">{session.title}</div>
                  <div className="text-xs text-ink-muted capitalize mb-2">{session.type}</div>
                  <ul className="text-xs text-ink-muted space-y-1 mt-auto">
                    {session.prescription.blocks.map((b, i) => (
                      <li key={i}>
                        <span className="text-ink-faint">{b.name}:</span> {b.detail}
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <div className="text-xs text-ink-faint mt-auto">Rest / open day</div>
              )}
            </div>
          );
        })}
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card title="Progressive overload">
          <p className="text-sm text-ink leading-relaxed">
            Bench press: +2.5 kg vs. last cycle, RPE held at 7. Squat: +5 kg, RPE rose to 8 — hold next week.
          </p>
        </Card>
        <Card title="Adaptive rest">
          <p className="text-sm text-ink leading-relaxed">
            One rest day inserted Thursday because HRV dropped 18% and load ratio crossed 1.3.
          </p>
        </Card>
        <Card title="Generate new plan">
          <p className="text-sm text-ink-muted mb-3">Re-runs the planner using the latest 7 days of recovery data.</p>
          <button className="btn-primary">✦ Generate</button>
        </Card>
      </section>
      <Disclaimer />
    </>
  );
}
