import { Topbar } from "@/components/layout/Topbar";
import { Card } from "@/components/ui/Card";
import Link from "next/link";

export default function SettingsPage() {
  return (
    <>
      <Topbar title="Settings" subtitle="Profile, units, integrations, AI provider." />
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card title="Profile">
          <div className="space-y-3">
            <label className="block">
              <div className="stat-label mb-1">Name</div>
              <input className="input" defaultValue="Demo User" />
            </label>
            <label className="block">
              <div className="stat-label mb-1">Email</div>
              <input className="input" defaultValue="demo@healthos.app" />
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="block">
                <div className="stat-label mb-1">Units</div>
                <select className="input"><option>Metric</option><option>Imperial</option></select>
              </label>
              <label className="block">
                <div className="stat-label mb-1">Timezone</div>
                <input className="input" defaultValue="America/Los_Angeles" />
              </label>
            </div>
          </div>
        </Card>
        <Card title="AI provider">
          <p className="text-sm text-ink-muted mb-3">
            Switch between Claude, OpenAI, or the deterministic mock. Configure via <span className="font-mono text-xs">AI_PROVIDER</span> in <span className="font-mono text-xs">.env</span>.
          </p>
          <div className="flex gap-2">
            <span className="pill">mock</span>
            <span className="pill">anthropic</span>
            <span className="pill">openai</span>
          </div>
        </Card>
        <Card title="Integrations" className="md:col-span-2">
          <p className="text-sm text-ink-muted mb-3">Connect data sources to power the recovery score.</p>
          <Link href="/settings/integrations" className="btn-primary">Manage integrations</Link>
        </Card>
      </section>
    </>
  );
}
