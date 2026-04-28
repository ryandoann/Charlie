import { NextResponse } from "next/server";
import { z } from "zod";
import { mockMeals } from "@/lib/mock";

const Body = z.object({
  name: z.string().min(1),
  calories: z.number().int().nonnegative(),
  proteinG: z.number().nonnegative(),
  carbsG: z.number().nonnegative(),
  fatG: z.number().nonnegative(),
});

export async function GET() {
  return NextResponse.json({ meals: mockMeals });
}

export async function POST(req: Request) {
  const json = await req.json();
  const parsed = Body.safeParse(json);
  if (!parsed.success) return NextResponse.json({ error: "invalid" }, { status: 400 });
  // In production this writes to Prisma. For MVP we return the echoed log.
  const meal = {
    id: crypto.randomUUID(),
    consumedAt: new Date().toISOString(),
    ...parsed.data,
  };
  return NextResponse.json({ meal });
}
