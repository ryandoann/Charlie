export type RecoveryStatus = "optimal" | "adequate" | "compromised" | "poor";

export type GoalCategory =
  | "SLEEP"
  | "RECOVERY"
  | "TRAINING"
  | "NUTRITION"
  | "BODY"
  | "HABIT";

export interface DailySnapshot {
  date: string;
  sleepScore: number;
  readinessScore: number;
  hrv: number;
  restingHr: number;
  bodyTempDelta: number;
  activityScore: number;
  acuteLoad: number;
  chronicLoad: number;
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  hydrationMl: number;
  mood: number;
  energy: number;
}

export interface InsightInput {
  today: DailySnapshot;
  trend7: DailySnapshot[];
  goalAdherence: number; // 0-1
  proteinTarget: number;
  calorieTarget: number;
}

export interface InsightOutput {
  recoveryScore: number; // 0-100
  recoveryStatus: RecoveryStatus;
  trainingRec: string;
  nutritionRec: string;
  sleepRec: string;
  goalAdjustment: string;
  riskFlags: string[];
  summary: string;
}

export interface MealLog {
  id: string;
  consumedAt: string;
  name: string;
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
}

export interface WorkoutLog {
  id: string;
  performedAt: string;
  type: "strength" | "run" | "ride" | "mobility" | "other";
  title: string;
  durationMin: number;
  rpe?: number;
  load?: number;
  notes?: string;
}

export interface Goal {
  id: string;
  category: GoalCategory;
  title: string;
  targetValue?: number;
  unit?: string;
  endDate?: string;
  active: boolean;
  difficulty: number;
  adherencePct: number;
  createdBy: "user" | "ai";
  smart: {
    specific: string;
    measurable: string;
    achievable: string;
    relevant: string;
    timeBound: string;
  };
}

export interface PlannedWorkout {
  id: string;
  scheduledFor: string;
  type: WorkoutLog["type"];
  title: string;
  prescription: { blocks: { name: string; detail: string }[] };
  status: "planned" | "done" | "skipped" | "adapted";
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  createdAt: string;
}
