import { NextResponse } from "next/server";
import { strava } from "@/lib/integrations/strava";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const code = url.searchParams.get("code");
  if (!code) return NextResponse.json({ error: "missing code" }, { status: 400 });
  try {
    const tokens = await strava.exchangeCode(code);
    // TODO: persist via prisma.integrationToken.upsert(...)
    return NextResponse.redirect(new URL("/settings/integrations?connected=strava", req.url));
  } catch (e) {
    const msg = e instanceof Error ? e.message : "strava error";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
