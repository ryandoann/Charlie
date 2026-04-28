import { NextResponse } from "next/server";
import { generateInsight } from "@/lib/ai/engine";
import { mockToday, mockTrend } from "@/lib/mock";

export async function GET() {
  const trend = mockTrend();
  const insight = generateInsight({
    today: mockToday(),
    trend7: trend.slice(-7),
    goalAdherence: 0.72,
    proteinTarget: 180,
    calorieTarget: 2600,
  });
  return NextResponse.json({ insight });
}
