import { NextResponse } from "next/server";
import { z } from "zod";
import { mockGoals } from "@/lib/mock";

const Body = z.object({
  category: z.enum(["SLEEP", "RECOVERY", "TRAINING", "NUTRITION", "BODY", "HABIT"]),
  title: z.string().min(1),
  targetValue: z.union([z.number(), z.string(), z.literal("")]).optional(),
  unit: z.string().optional(),
});

export async function GET() {
  return NextResponse.json({ goals: mockGoals });
}

export async function POST(req: Request) {
  const json = await req.json();
  const parsed = Body.safeParse(json);
  if (!parsed.success) return NextResponse.json({ error: "invalid" }, { status: 400 });
  const goal = {
    id: crypto.randomUUID(),
    active: true,
    difficulty: 3,
    adherencePct: 0,
    createdBy: "user" as const,
    smart: {
      specific: parsed.data.title,
      measurable: `${parsed.data.targetValue ?? ""} ${parsed.data.unit ?? ""}`.trim(),
      achievable: "Set by user — engine will tune difficulty after 7 days.",
      relevant: "User-selected priority.",
      timeBound: "Reviewed weekly.",
    },
    ...parsed.data,
  };
  return NextResponse.json({ goal });
}
