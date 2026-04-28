import { Card } from "@/components/ui/Card";
import type { InsightOutput } from "@/types";
import Link from "next/link";

export function AIRecommendation({ insight }: { insight: InsightOutput }) {
  const items = [
    { label: "Train", text: insight.trainingRec, color: "text-signal-info" },
    { label: "Eat", text: insight.nutritionRec, color: "text-signal-good" },
    { label: "Sleep", text: insight.sleepRec, color: "text-signal-ok" },
    { label: "Goals", text: insight.goalAdjustment, color: "text-accent" },
  ];
  return (
    <Card
      title="Today's AI prescription"
      subtitle="Grounded in your last 7 days of data"
      action={
        <Link href="/chat" className="text-xs text-accent hover:underline">
          Ask the coach →
        </Link>
      }
    >
      <ul className="space-y-3">
        {items.map((it) => (
          <li key={it.label} className="flex gap-3">
            <span className={`text-xs uppercase tracking-wider w-12 pt-0.5 ${it.color}`}>{it.label}</span>
            <span className="text-sm text-ink leading-relaxed">{it.text}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
