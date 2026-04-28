import { NextResponse } from "next/server";
import { oura } from "@/lib/integrations/oura";

export async function GET() {
  if (!process.env.OURA_CLIENT_ID) {
    return NextResponse.json(
      { error: "OURA_CLIENT_ID not configured. See .env.example." },
      { status: 501 },
    );
  }
  const state = crypto.randomUUID();
  return NextResponse.redirect(oura.authUrl(state));
}
