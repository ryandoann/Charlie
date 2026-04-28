import { NextResponse } from "next/server";
import { z } from "zod";
import { generateInsight } from "@/lib/ai/engine";
import { getAIProvider } from "@/lib/ai/provider";
import { mockToday, mockTrend } from "@/lib/mock";

const Body = z.object({
  messages: z.array(
    z.object({
      role: z.enum(["user", "assistant", "system"]),
      content: z.string(),
    }),
  ),
});

export async function POST(req: Request) {
  const json = await req.json();
  const parsed = Body.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid payload" }, { status: 400 });
  }

  const trend = mockTrend();
  const grounded = generateInsight({
    today: mockToday(),
    trend7: trend.slice(-7),
    goalAdherence: 0.72,
    proteinTarget: 180,
    calorieTarget: 2600,
  });

  const provider = getAIProvider();
  try {
    const reply = await provider.chat(parsed.data.messages, grounded);
    return NextResponse.json({ reply, provider: provider.name });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "ai error";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
