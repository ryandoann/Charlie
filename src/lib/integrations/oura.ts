import type { IntegrationProvider, DailyPayload } from "./types";

const AUTH = "https://cloud.ouraring.com/oauth/authorize";
const TOKEN = "https://api.ouraring.com/oauth/token";
const API = "https://api.ouraring.com/v2/usercollection";

export const oura: IntegrationProvider = {
  id: "oura",
  authUrl(state) {
    const p = new URLSearchParams({
      response_type: "code",
      client_id: process.env.OURA_CLIENT_ID ?? "",
      redirect_uri: process.env.OURA_REDIRECT_URI ?? "",
      scope: "daily heartrate workout personal",
      state,
    });
    return `${AUTH}?${p.toString()}`;
  },
  async exchangeCode(code) {
    const body = new URLSearchParams({
      grant_type: "authorization_code",
      code,
      redirect_uri: process.env.OURA_REDIRECT_URI ?? "",
      client_id: process.env.OURA_CLIENT_ID ?? "",
      client_secret: process.env.OURA_CLIENT_SECRET ?? "",
    });
    const res = await fetch(TOKEN, { method: "POST", body });
    if (!res.ok) throw new Error("oura token exchange failed");
    const j = await res.json();
    return {
      accessToken: j.access_token,
      refreshToken: j.refresh_token,
      expiresAt: j.expires_in ? new Date(Date.now() + j.expires_in * 1000) : undefined,
    };
  },
  async refresh(refreshToken) {
    const body = new URLSearchParams({
      grant_type: "refresh_token",
      refresh_token: refreshToken,
      client_id: process.env.OURA_CLIENT_ID ?? "",
      client_secret: process.env.OURA_CLIENT_SECRET ?? "",
    });
    const res = await fetch(TOKEN, { method: "POST", body });
    if (!res.ok) throw new Error("oura refresh failed");
    const j = await res.json();
    return {
      accessToken: j.access_token,
      refreshToken: j.refresh_token,
      expiresAt: j.expires_in ? new Date(Date.now() + j.expires_in * 1000) : undefined,
    };
  },
  async syncDay(accessToken, dateISO): Promise<DailyPayload> {
    const headers = { Authorization: `Bearer ${accessToken}` };
    const range = `?start_date=${dateISO}&end_date=${dateISO}`;
    const [sleep, ready, act] = await Promise.all([
      fetch(`${API}/daily_sleep${range}`, { headers }).then((r) => r.json()),
      fetch(`${API}/daily_readiness${range}`, { headers }).then((r) => r.json()),
      fetch(`${API}/daily_activity${range}`, { headers }).then((r) => r.json()),
    ]);
    const s = sleep.data?.[0];
    const r = ready.data?.[0];
    const a = act.data?.[0];
    return {
      date: dateISO,
      sleepScore: s?.score,
      readinessScore: r?.score,
      hrv: r?.contributors?.hrv_balance,
      restingHr: r?.contributors?.resting_heart_rate,
      bodyTempDelta: r?.temperature_deviation,
      activityScore: a?.score,
      raw: { sleep, ready, act },
    };
  },
};
