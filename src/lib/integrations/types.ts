/**
 * Common integration interface. New providers (Apple Health, Garmin, Whoop,
 * Cronometer/MyFitnessPal) implement this and slot into the sync pipeline.
 */
export interface IntegrationProvider {
  id: "oura" | "strava" | "apple_health" | "garmin" | "whoop" | "cronometer";
  authUrl(state: string): string;
  exchangeCode(code: string): Promise<{
    accessToken: string;
    refreshToken?: string;
    expiresAt?: Date;
  }>;
  refresh(refreshToken: string): Promise<{
    accessToken: string;
    refreshToken?: string;
    expiresAt?: Date;
  }>;
  syncDay(accessToken: string, dateISO: string): Promise<DailyPayload>;
}

export interface DailyPayload {
  date: string;
  sleepScore?: number;
  readinessScore?: number;
  hrv?: number;
  restingHr?: number;
  bodyTempDelta?: number;
  activityScore?: number;
  trainingLoad?: number;
  raw?: unknown;
}
