import type { InsightInput, InsightOutput } from "@/types";
import { computeRecoveryScore, recoveryStatus } from "../recovery";
import { avg } from "../utils";

/**
 * Deterministic insight engine. Pure function; no I/O, no AI key required.
 * Produces a structured prescription that the LLM layer rephrases in voice.
 */
export function generateInsight(input: InsightInput): InsightOutput {
  const { today, trend7, goalAdherence, proteinTarget, calorieTarget } = input;

  const recoveryScore = computeRecoveryScore(today, trend7);
  const status = recoveryStatus(recoveryScore);

  const hrv7 = avg(trend7.map((d) => d.hrv));
  const rhr7 = avg(trend7.map((d) => d.restingHr));
  const sleep7 = avg(trend7.map((d) => d.sleepScore));
  const acute = avg(trend7.slice(-3).map((d) => d.acuteLoad ?? 0));
  const chronic = avg(trend7.map((d) => d.chronicLoad ?? acute));
  const acr = chronic ? acute / chronic : 1;

  const riskFlags: string[] = [];
  if (acr > 1.4) riskFlags.push("overtraining_risk");
  if (today.sleepScore < 60 && sleep7 < 70) riskFlags.push("chronic_sleep_debt");
  if (today.hrv < hrv7 * 0.85) riskFlags.push("low_hrv");
  if (today.restingHr > rhr7 * 1.08) riskFlags.push("elevated_rhr");
  if (today.proteinG < proteinTarget * 0.75) riskFlags.push("underfueling_protein");
  if (today.calories < calorieTarget * 0.7) riskFlags.push("underfueling_calories");
  if (today.bodyTempDelta > 0.5) riskFlags.push("possible_illness");

  // Training prescription
  let trainingRec: string;
  if (status === "poor" || riskFlags.includes("possible_illness")) {
    trainingRec =
      "Rest or 20–30 min easy walk. No structured training today. Re-assess tomorrow.";
  } else if (status === "compromised" || riskFlags.includes("low_hrv")) {
    trainingRec =
      "Zone-2 only — 30–45 min easy aerobic, conversational pace. Skip intensity and heavy lifts.";
  } else if (status === "adequate") {
    trainingRec =
      "Moderate session — tempo run or moderate strength (RPE 6–7). Cap volume at last week's average.";
  } else {
    trainingRec =
      "Green light for hard work — intervals or PR attempt are well-supported by today's recovery.";
  }
  if (riskFlags.includes("overtraining_risk")) {
    trainingRec += " Acute:chronic load > 1.4 — pull back this week.";
  }

  // Nutrition prescription
  const proteinDeficit = Math.max(0, proteinTarget - today.proteinG);
  const calDeficit = Math.max(0, calorieTarget - today.calories);
  let nutritionRec =
    proteinDeficit > 20
      ? `Prioritise protein — you're ${Math.round(proteinDeficit)}g short of ${proteinTarget}g target.`
      : `Protein on-track (${Math.round(today.proteinG)}g / ${proteinTarget}g).`;
  if (calDeficit > 400) {
    nutritionRec += ` Calories ${Math.round(calDeficit)} kcal under target — add a complex-carb meal post-workout.`;
  }
  if (today.hydrationMl < 2000) {
    nutritionRec += ` Hydration low (${today.hydrationMl}ml) — aim for 2.5–3L.`;
  }

  // Sleep prescription
  let sleepRec: string;
  if (today.sleepScore >= 80) sleepRec = "Sleep is supporting your recovery — protect it.";
  else if (today.sleepScore >= 65)
    sleepRec = "Adequate sleep. Aim for 8h tonight and dim screens 60 min before bed.";
  else
    sleepRec =
      "Poor sleep is driving today's score. Cool the room, no caffeine after noon, and target an earlier bedtime.";

  // Goal adjustment
  let goalAdjustment = "";
  if (goalAdherence > 0.9) {
    goalAdjustment =
      "Adherence > 90% over the last week — consider raising difficulty by one level.";
  } else if (goalAdherence < 0.5) {
    goalAdjustment =
      "Adherence < 50% — soften the goal or split it into a smaller weekly milestone.";
  } else {
    goalAdjustment = "Goal difficulty is well-calibrated — stay the course this week.";
  }

  const summary = buildSummary(status, recoveryScore, riskFlags, trainingRec);

  return {
    recoveryScore,
    recoveryStatus: status,
    trainingRec,
    nutritionRec,
    sleepRec,
    goalAdjustment,
    riskFlags,
    summary,
  };
}

function buildSummary(
  status: string,
  score: number,
  flags: string[],
  trainingRec: string,
): string {
  const lead =
    status === "optimal"
      ? `Recovery is optimal (${score}). You're primed.`
      : status === "adequate"
      ? `Recovery is adequate (${score}).`
      : status === "compromised"
      ? `Recovery is compromised (${score}). Hold back today.`
      : `Recovery is poor (${score}). Prioritise rest.`;
  const flagLine = flags.length ? ` Flags: ${flags.join(", ")}.` : "";
  return `${lead}${flagLine} ${trainingRec}`;
}
