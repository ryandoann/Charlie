import { format } from "date-fns";

export function Topbar({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <header className="flex items-end justify-between gap-3 mb-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">{title}</h1>
        {subtitle && <div className="text-sm text-ink-muted mt-0.5">{subtitle}</div>}
      </div>
      <div className="text-right">
        <div className="text-xs text-ink-faint uppercase tracking-wider">Today</div>
        <div className="text-sm text-ink-muted">{format(new Date(), "EEE d MMM")}</div>
      </div>
    </header>
  );
}
