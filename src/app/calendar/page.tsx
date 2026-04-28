import { Topbar } from "@/components/layout/Topbar";
import { Card } from "@/components/ui/Card";
import { mockTrend, mockPlanned, mockWorkouts } from "@/lib/mock";
import { Disclaimer } from "@/components/ui/Disclaimer";
import { startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, format, isSameMonth, isToday } from "date-fns";
import { cn } from "@/lib/utils";

export default function CalendarPage() {
  const trend = mockTrend();
  const today = new Date();
  const monthStart = startOfMonth(today);
  const monthEnd = endOfMonth(today);
  const calStart = startOfWeek(monthStart, { weekStartsOn: 1 });
  const calEnd = endOfWeek(monthEnd, { weekStartsOn: 1 });
  const days = eachDayOfInterval({ start: calStart, end: calEnd });

  function dotsFor(iso: string) {
    const t = trend.find((d) => d.date === iso);
    const planned = mockPlanned.find((p) => p.scheduledFor === iso);
    const done = mockWorkouts.find((w) => w.performedAt.slice(0, 10) === iso);
    const dots: { color: string; title: string }[] = [];
    if (t) {
      const c = t.sleepScore >= 80 ? "bg-signal-good" : t.sleepScore >= 65 ? "bg-signal-ok" : "bg-signal-warn";
      dots.push({ color: c, title: `Sleep ${t.sleepScore}` });
    }
    if (planned) dots.push({ color: "bg-signal-info", title: `Planned: ${planned.title}` });
    if (done) dots.push({ color: "bg-accent", title: `Done: ${done.title}` });
    return dots;
  }

  return (
    <>
      <Topbar title={format(today, "MMMM yyyy")} subtitle="Sleep, planned and completed sessions." />
      <Card>
        <div className="grid grid-cols-7 text-xs uppercase tracking-wider text-ink-faint mb-2">
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
            <div key={d} className="px-2 py-1">{d}</div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {days.map((d) => {
            const iso = d.toISOString().slice(0, 10);
            const dots = dotsFor(iso);
            return (
              <div
                key={iso}
                className={cn(
                  "min-h-[80px] p-2 rounded-lg border",
                  isSameMonth(d, today) ? "border-border bg-bg-subtle" : "border-transparent bg-transparent",
                  isToday(d) && "ring-1 ring-accent",
                )}
              >
                <div className={cn("text-xs", isSameMonth(d, today) ? "text-ink-muted" : "text-ink-faint")}>
                  {format(d, "d")}
                </div>
                <div className="flex gap-1 mt-2">
                  {dots.map((dot, i) => (
                    <span key={i} className={cn("w-1.5 h-1.5 rounded-full", dot.color)} title={dot.title} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </Card>
      <Disclaimer />
    </>
  );
}
