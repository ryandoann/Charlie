# HealthOS

Personal health operating system. AI analyst, trainer, nutritionist, and habit
coach in one. Fuses Oura, Strava, and self-logged diet/workouts into a single
**Recovery Score** and produces daily prescriptive recommendations.

## Stack

- **Web:** Next.js 14 (App Router) · TypeScript · Tailwind CSS · Recharts
- **Backend:** Next.js API routes
- **DB:** PostgreSQL via Prisma
- **AI:** Provider-agnostic abstraction (Claude / OpenAI / deterministic mock)
- **Auth:** Clerk or NextAuth (slot reserved)
- **iOS:** Expo + NativeWind, sharing the API layer (recommended over native Swift for MVP)

## Quick start

```bash
cp .env.example .env
npm install
npm run db:generate         # generate Prisma client (needs DATABASE_URL)
npm run dev                 # http://localhost:3000
```

The MVP runs entirely on mocked data — no DB or API keys required. Set
`AI_PROVIDER=anthropic|openai` and the matching key to swap out the deterministic
mock in `src/lib/ai/provider.ts`.

## Architecture

See the architecture summary in [the original brief](#) and the concise diagram below.

```
iOS (Expo)  ─┐
             ├──► Next.js API ──► Insight Engine (pure TS)
Web (Next)  ─┘                ──► AI Provider (Claude/OpenAI/mock)
                              ──► Integration adapters (Oura, Strava, …)
                              ──► Prisma → PostgreSQL
```

## Folder structure

```
prisma/                  schema.prisma, seed.ts
src/
  app/                   App Router pages + api/
  components/            ui/, layout/, dashboard/, charts/, chat/, forms/
  lib/
    ai/                  engine.ts (deterministic), provider.ts (LLM)
    integrations/        oura.ts, strava.ts, types.ts
    db.ts, mock.ts, recovery.ts, utils.ts
  types/index.ts
```

## AI insight engine

`src/lib/ai/engine.ts` is a pure function. Inputs: HRV, RHR, sleep score,
acute/chronic load, calories, protein, goal adherence, energy. Outputs:
`recoveryScore`, `recoveryStatus`, `trainingRec`, `nutritionRec`, `sleepRec`,
`goalAdjustment`, `riskFlags[]`, `summary`. The LLM layer in `provider.ts`
receives this structured output as grounded context so chat answers stay
anchored to your real data.

## Modular extension points

Schema and code are designed to add — without rewrites:

- Apple Health · Garmin · Whoop · Cronometer/MFP (implement `IntegrationProvider`)
- Lab testing · bloodwork · DEXA / body composition (new tables under `User`)
- Supplement tracking · habit tracking
- Coach sharing portal (read-only token-scoped routes)
- Paid subscription model (Stripe + feature flags)

## Compliance

HealthOS provides **wellness insights, not medical advice**. The
`<Disclaimer />` component is rendered on every AI surface. Do not use to
diagnose or treat medical conditions.

## Status

MVP scope shipped:

- [x] Dashboard with composite recovery score + AI prescription
- [x] Sleep, Training, Nutrition, Workouts planner, Goals, Calendar, Trends, Chat, Settings, Integrations
- [x] Manual diet / workout / goal logging
- [x] Deterministic insight engine + LLM abstraction (mock provider works offline)
- [x] Oura + Strava OAuth scaffolding (plug in keys to enable)
- [x] Prisma schema covering current + future providers

Next: real auth (Clerk), Postgres on Neon, cron sync, Expo iOS build.
