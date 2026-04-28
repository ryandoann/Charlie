import type {
  DailySnapshot,
  Goal,
  MealLog,
  PlannedWorkout,
  WorkoutLog,
  ChatMessage,
} from "@/types";

function dateNDaysAgo(n: number) {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - n);
  return d.toISOString().slice(0, 10);
}

export function mockTrend(): DailySnapshot[] {
  const out: DailySnapshot[] = [];
  for (let i = 13; i >= 0; i--) {
    const phase = i / 2;
    out.push({
      date: dateNDaysAgo(i),
      sleepScore: Math.round(72 + Math.sin(phase) * 14),
      readinessScore: Math.round(70 + Math.cos(phase) * 16),
      hrv: Math.round((58 + Math.sin(phase) * 12) * 10) / 10,
      restingHr: Math.round(52 + Math.cos(phase / 1.5) * 4),
      bodyTempDelta: Math.round(Math.sin(phase / 2) * 10) / 100,
      activityScore: Math.round(80 + Math.cos(phase) * 10),
      acuteLoad: Math.round(60 + Math.sin(phase) * 25),
      chronicLoad: Math.round(55 + Math.cos(phase / 3) * 8),
      calories: 2200 + Math.round(Math.cos(i) * 250),
      proteinG: 150 + Math.round(Math.sin(i) * 25),
      carbsG: 240 + Math.round(Math.cos(i) * 40),
      fatG: 75 + Math.round(Math.sin(i) * 12),
      hydrationMl: 2200 + Math.round(Math.cos(i) * 400),
      mood: 6 + Math.round(Math.sin(i) * 2),
      energy: 6 + Math.round(Math.cos(i) * 2),
    });
  }
  return out;
}

export const mockToday = (): DailySnapshot => {
  const trend = mockTrend();
  return trend[trend.length - 1];
};

export const mockMeals: MealLog[] = [
  { id: "m1", consumedAt: new Date().toISOString(), name: "Greek yoghurt + berries + granola", calories: 420, proteinG: 32, carbsG: 48, fatG: 9 },
  { id: "m2", consumedAt: new Date().toISOString(), name: "Chicken rice bowl", calories: 720, proteinG: 52, carbsG: 78, fatG: 18 },
  { id: "m3", consumedAt: new Date().toISOString(), name: "Espresso + banana", calories: 110, proteinG: 1, carbsG: 27, fatG: 0 },
];

export const mockWorkouts: WorkoutLog[] = [
  { id: "w1", performedAt: dateNDaysAgo(0), type: "strength", title: "Push day", durationMin: 55, rpe: 7, load: 8200 },
  { id: "w2", performedAt: dateNDaysAgo(1), type: "run", title: "Easy 8k", durationMin: 42, rpe: 4, load: 38 },
  { id: "w3", performedAt: dateNDaysAgo(3), type: "ride", title: "Zone-2 ride", durationMin: 75, rpe: 5, load: 62 },
];

export const mockPlanned: PlannedWorkout[] = [
  {
    id: "p1",
    scheduledFor: dateNDaysAgo(-1),
    type: "strength",
    title: "Pull day — RPE 7",
    prescription: {
      blocks: [
        { name: "Warm-up", detail: "5 min row + band pull-aparts" },
        { name: "Main", detail: "Pull-ups 4×6 · Barbell row 4×8 · RDL 3×8" },
        { name: "Accessory", detail: "Curl 3×12 · Face-pull 3×15" },
      ],
    },
    status: "planned",
  },
  {
    id: "p2",
    scheduledFor: dateNDaysAgo(-2),
    type: "run",
    title: "Tempo 6k",
    prescription: {
      blocks: [
        { name: "Warm-up", detail: "10 min easy" },
        { name: "Main", detail: "20 min @ threshold (4:30/km)" },
        { name: "Cooldown", detail: "10 min easy" },
      ],
    },
    status: "planned",
  },
  {
    id: "p3",
    scheduledFor: dateNDaysAgo(-3),
    type: "mobility",
    title: "Recovery + mobility",
    prescription: {
      blocks: [
        { name: "Mobility", detail: "Hip + thoracic 20 min" },
        { name: "Cardio", detail: "30 min Z2 cycle" },
      ],
    },
    status: "planned",
  },
];

export const mockGoals: Goal[] = [
  {
    id: "g1",
    category: "TRAINING",
    title: "Run 25k per week",
    targetValue: 25,
    unit: "km/week",
    active: true,
    difficulty: 3,
    adherencePct: 0.78,
    createdBy: "ai",
    smart: {
      specific: "Complete 25 km of running every week",
      measurable: "Weekly distance from Strava",
      achievable: "Within current chronic load",
      relevant: "Improves aerobic base for sub-20 5k",
      timeBound: "Hold for 4 weeks then re-evaluate",
    },
  },
  {
    id: "g2",
    category: "NUTRITION",
    title: "180g protein per day",
    targetValue: 180,
    unit: "g/day",
    active: true,
    difficulty: 3,
    adherencePct: 0.82,
    createdBy: "user",
    smart: {
      specific: "Consume 180g protein daily",
      measurable: "Diet log totals",
      achievable: "0.8g per lb bodyweight",
      relevant: "Preserve lean mass while building",
      timeBound: "Daily target, reviewed weekly",
    },
  },
  {
    id: "g3",
    category: "SLEEP",
    title: "Sleep score ≥ 80 average",
    targetValue: 80,
    unit: "score",
    active: true,
    difficulty: 4,
    adherencePct: 0.55,
    createdBy: "ai",
    smart: {
      specific: "Hold a 7-day sleep score average ≥ 80",
      measurable: "Oura sleep score",
      achievable: "Bed by 22:30, no caffeine after 12:00",
      relevant: "HRV and recovery follow sleep",
      timeBound: "Rolling 7-day window",
    },
  },
];

export const mockChat: ChatMessage[] = [];
