import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const user = await prisma.user.upsert({
    where: { email: "demo@healthos.app" },
    update: {},
    create: {
      email: "demo@healthos.app",
      name: "Demo",
      profile: {
        create: { timezone: "America/Los_Angeles", restingHrBaseline: 52, hrvBaseline: 62 },
      },
    },
  });

  const today = new Date();
  for (let i = 13; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    d.setHours(0, 0, 0, 0);
    await prisma.dailyMetric.upsert({
      where: { userId_date: { userId: user.id, date: d } },
      update: {},
      create: {
        userId: user.id,
        date: d,
        sleepScore: 70 + Math.round(Math.sin(i / 2) * 15),
        readinessScore: 65 + Math.round(Math.cos(i / 2) * 18),
        hrv: 55 + Math.sin(i / 2) * 12,
        restingHr: 52 + Math.round(Math.cos(i / 3) * 4),
        recoveryScore: 60 + Math.round(Math.sin(i / 1.5) * 20),
        calories: 2200 + Math.round(Math.cos(i) * 250),
        proteinG: 150 + Math.round(Math.sin(i) * 25),
      },
    });
  }
  console.log("seeded user", user.id);
}

main().finally(() => prisma.$disconnect());
