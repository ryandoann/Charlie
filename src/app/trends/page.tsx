import { Topbar } from "@/components/layout/Topbar";
import { Card } from "@/components/ui/Card";
import { HRVChart } from "@/components/charts/HRVChart";
import { SleepChart } from "@/components/charts/SleepChart";
import { LoadChart } from "@/components/charts/LoadChart";
import { Disclaimer } from "@/components/ui/Disclaimer";
import { mockTrend } from "@/lib/mock";

export default function TrendsPage() {
  const trend = mockTrend();
  const hrvData = trend.map((d) => ({ date: d.date, hrv: d.hrv, rhr: d.restingHr }));
  const sleepData = trend.map((d) => ({ date: d.date, sleepScore: d.sleepScore }));
  const loadData = trend.map((d) => ({ date: d.date, acute: d.acuteLoad, chronic: d.chronicLoad }));
  return (
    <>
      <Topbar title="Trends" subtitle="14-day rolling view across the core signals." />
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card title="HRV"><HRVChart data={hrvData} /></Card>
        <Card title="Sleep score"><SleepChart data={sleepData} /></Card>
        <Card title="Training load" className="md:col-span-2"><LoadChart data={loadData} /></Card>
      </section>
      <Disclaimer />
    </>
  );
}
