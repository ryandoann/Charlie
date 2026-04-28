import { NextResponse } from "next/server";
import { strava } from "@/lib/integrations/strava";

export async function GET() {
  if (!process.env.STRAVA_CLIENT_ID) {
    return NextResponse.json(
      { error: "STRAVA_CLIENT_ID not configured. See .env.example." },
      { status: 501 },
    );
  }
  const state = crypto.randomUUID();
  return NextResponse.redirect(strava.authUrl(state));
}
