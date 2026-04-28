import { Topbar } from "@/components/layout/Topbar";
import { Card } from "@/components/ui/Card";
import { mockGoals } from "@/lib/mock";
import { Disclaimer } from "@/components/ui/Disclaimer";
import { AddGoalForm } from "@/components/forms/AddGoalForm";

export default function GoalsPage() {
  return (
    <>
      <Topbar title="Goals" subtitle="SMART goals with adaptive difficulty." />
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        {mockGoals.map((g) => (
          <Card key={g.id} title={g.category} subtitle={g.title}>
            <div className="flex justify-between items-baseline mb-3">
              <div className="text-2xl font-semibold tabular-nums">
                {Math.round(g.adherencePct * 100)}<span className="text-base text-ink-faint">% adherence</span>
              </div>
              <div className="pill">Difficulty {g.difficulty}/5</div>
            </div>
            <div className="h-2 rounded-full bg-bg-subtle overflow-hidden mb-4">
              <div className="h-full bg-accent" style={{ width: `${g.adherencePct * 100}%` }} />
            </div>
            <dl className="grid grid-cols-1 gap-1.5 text-xs">
              <div className="flex gap-2"><dt className="text-ink-faint w-20">Specific</dt><dd className="text-ink-muted">{g.smart.specific}</dd></div>
              <div className="flex gap-2"><dt className="text-ink-faint w-20">Measurable</dt><dd className="text-ink-muted">{g.smart.measurable}</dd></div>
              <div className="flex gap-2"><dt className="text-ink-faint w-20">Achievable</dt><dd className="text-ink-muted">{g.smart.achievable}</dd></div>
              <div className="flex gap-2"><dt className="text-ink-faint w-20">Relevant</dt><dd className="text-ink-muted">{g.smart.relevant}</dd></div>
              <div className="flex gap-2"><dt className="text-ink-faint w-20">Time-bound</dt><dd className="text-ink-muted">{g.smart.timeBound}</dd></div>
            </dl>
          </Card>
        ))}
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card title="Create a goal">
          <AddGoalForm />
        </Card>
        <Card title="Weekly review">
          <p className="text-sm leading-relaxed">
            You held 78% adherence this week. Sleep score remains the laggard. Next week: protect a 22:30 lights-out
            for 5 of 7 nights — that single change has historically lifted your weekly adherence by 12 pts.
          </p>
        </Card>
      </section>
      <Disclaimer />
    </>
  );
}
