import type { IntegrationProvider, DailyPayload } from "./types";

const AUTH = "https://www.strava.com/oauth/authorize";
const TOKEN = "https://www.strava.com/oauth/token";
const API = "https://www.strava.com/api/v3";

export const strava: IntegrationProvider = {
  id: "strava",
  authUrl(state) {
    const p = new URLSearchParams({
      client_id: process.env.STRAVA_CLIENT_ID ?? "",
      response_type: "code",
      redirect_uri: process.env.STRAVA_REDIRECT_URI ?? "",
      approval_prompt: "auto",
      scope: "read,activity:read_all,profile:read_all",
      state,
    });
    return `${AUTH}?${p.toString()}`;
  },
  async exchangeCode(code) {
    const res = await fetch(TOKEN, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        client_id: process.env.STRAVA_CLIENT_ID,
        client_secret: process.env.STRAVA_CLIENT_SECRET,
        code,
        grant_type: "authorization_code",
      }),
    });
    if (!res.ok) throw new Error("strava token exchange failed");
    const j = await res.json();
    return {
      accessToken: j.access_token,
      refreshToken: j.refresh_token,
      expiresAt: j.expires_at ? new Date(j.expires_at * 1000) : undefined,
    };
  },
  async refresh(refreshToken) {
    const res = await fetch(TOKEN, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        client_id: process.env.STRAVA_CLIENT_ID,
        client_secret: process.env.STRAVA_CLIENT_SECRET,
        refresh_token: refreshToken,
        grant_type: "refresh_token",
      }),
    });
    if (!res.ok) throw new Error("strava refresh failed");
    const j = await res.json();
    return {
      accessToken: j.access_token,
      refreshToken: j.refresh_token,
      expiresAt: j.expires_at ? new Date(j.expires_at * 1000) : undefined,
    };
  },
  async syncDay(accessToken, dateISO): Promise<DailyPayload> {
    const start = Math.floor(new Date(dateISO + "T00:00:00Z").getTime() / 1000);
    const end = start + 86400;
    const res = await fetch(
      `${API}/athlete/activities?after=${start}&before=${end}&per_page=50`,
      { headers: { Authorization: `Bearer ${accessToken}` } },
    );
    if (!res.ok) throw new Error("strava activities failed");
    const list: Array<{
      moving_time: number;
      suffer_score?: number;
      average_heartrate?: number;
    }> = await res.json();
    const trainingLoad = list.reduce(
      (acc, a) => acc + (a.suffer_score ?? a.moving_time / 60),
      0,
    );
    return { date: dateISO, trainingLoad, raw: list };
  },
};
