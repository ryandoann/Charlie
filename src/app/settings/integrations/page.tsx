import { Topbar } from "@/components/layout/Topbar";
import { Card } from "@/components/ui/Card";

const integrations = [
  { id: "oura", name: "Oura Ring", description: "Sleep, readiness, HRV, RHR, body temp deviation, activity.", status: "ready", auth: "/api/oura/auth" },
  { id: "strava", name: "Strava", description: "Runs, rides, HR, pace, elevation, training load.", status: "ready", auth: "/api/strava/auth" },
  { id: "apple_health", name: "Apple Health", description: "Coming next: HealthKit bridge via the iOS app.", status: "soon" },
  { id: "garmin", name: "Garmin", description: "Coming next: full activity + sleep coverage.", status: "soon" },
  { id: "whoop", name: "Whoop", description: "Coming next: strain, recovery, and sleep parity.", status: "soon" },
  { id: "cronometer", name: "Cronometer / MyFitnessPal", description: "Coming next: micronutrient-grade diet sync.", status: "soon" },
  { id: "labs", name: "Lab testing & bloodwork", description: "Coming next: upload PDFs and get trended biomarkers.", status: "soon" },
  { id: "body", name: "Body composition", description: "Coming next: DEXA / BIA imports.", status: "soon" },
  { id: "supplements", name: "Supplements", description: "Coming next: stack tracking + interaction warnings.", status: "soon" },
  { id: "habits", name: "Habit tracking", description: "Coming next: streaks, identity-based design.", status: "soon" },
];

export default function IntegrationsPage() {
  return (
    <>
      <Topbar title="Integrations" subtitle="Connected data sources." />
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {integrations.map((i) => (
          <Card key={i.id} title={i.name} subtitle={i.description}
            action={
              i.status === "ready" ? (
                <a href={i.auth} className="btn-primary">Connect</a>
              ) : (
                <span className="pill">Soon</span>
              )
            }
          >
            <div className="text-xs text-ink-faint">
              {i.status === "ready"
                ? "OAuth ready. Add CLIENT_ID/SECRET to .env to enable."
                : "Slot reserved — schema is already modular for this provider."}
            </div>
          </Card>
        ))}
      </section>
    </>
  );
}
