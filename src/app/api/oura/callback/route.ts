import { NextResponse } from "next/server";
import { oura } from "@/lib/integrations/oura";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const code = url.searchParams.get("code");
  if (!code) return NextResponse.json({ error: "missing code" }, { status: 400 });
  try {
    const tokens = await oura.exchangeCode(code);
    // TODO: persist via prisma.integrationToken.upsert(...)
    return NextResponse.redirect(new URL("/settings/integrations?connected=oura", req.url));
  } catch (e) {
    const msg = e instanceof Error ? e.message : "oura error";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
