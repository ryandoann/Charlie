import { NextResponse } from "next/server";
import { z } from "zod";
import { mockWorkouts } from "@/lib/mock";

const Body = z.object({
  type: z.enum(["strength", "run", "ride", "mobility", "other"]),
  title: z.string().min(1),
  durationMin: z.number().int().positive(),
  rpe: z.number().int().min(1).max(10).optional(),
  load: z.number().nonnegative().optional(),
  notes: z.string().optional(),
});

export async function GET() {
  return NextResponse.json({ workouts: mockWorkouts });
}

export async function POST(req: Request) {
  const json = await req.json();
  const parsed = Body.safeParse(json);
  if (!parsed.success) return NextResponse.json({ error: "invalid" }, { status: 400 });
  const workout = {
    id: crypto.randomUUID(),
    performedAt: new Date().toISOString(),
    ...parsed.data,
  };
  return NextResponse.json({ workout });
}
