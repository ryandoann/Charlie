import type { DailySnapshot } from "@/types";
import { avg, clamp } from "./utils";

/**
 * Composite recovery score (0-100). Weighted blend of:
 *  - Sleep score (Oura)            30%
 *  - HRV vs 7-day baseline         25%
 *  - RHR vs 7-day baseline         15%
 *  - Training load balance (ACR)   20%
 *  - Subjective energy             10%
 *
 * The model is intentionally simple and explainable. The deterministic
 * engine in src/lib/ai/engine.ts wraps this with prescriptive narrative.
 */
export function computeRecoveryScore(today: DailySnapshot, history: DailySnapshot[]) {
  const baseHrv = avg(history.map((d) => d.hrv).filter(Boolean)) || today.hrv;
  const baseRhr = avg(history.map((d) => d.restingHr).filter(Boolean)) || today.restingHr;
  const acute = avg(history.slice(-7).map((d) => d.acuteLoad ?? 0));
  const chronic = avg(history.slice(-28).map((d) => d.chronicLoad ?? acute));

  const sleepComp = clamp(today.sleepScore, 0, 100);
  const hrvDelta = baseHrv ? ((today.hrv - baseHrv) / baseHrv) * 100 : 0;
  const hrvComp = clamp(60 + hrvDelta * 1.5, 0, 100);
  const rhrDelta = baseRhr ? ((baseRhr - today.restingHr) / baseRhr) * 100 : 0;
  const rhrComp = clamp(60 + rhrDelta * 2, 0, 100);
  const acr = chronic ? acute / chronic : 1;
  const loadComp = clamp(100 - Math.abs(acr - 1) * 100, 0, 100);
  const energyComp = clamp((today.energy ?? 5) * 10, 0, 100);

  const score =
    sleepComp * 0.3 +
    hrvComp * 0.25 +
    rhrComp * 0.15 +
    loadComp * 0.2 +
    energyComp * 0.1;

  return Math.round(score);
}

export function recoveryStatus(score: number) {
  if (score >= 80) return "optimal" as const;
  if (score >= 65) return "adequate" as const;
  if (score >= 50) return "compromised" as const;
  return "poor" as const;
}
