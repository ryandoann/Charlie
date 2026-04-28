"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Dashboard", icon: "◐" },
  { href: "/sleep", label: "Sleep", icon: "☾" },
  { href: "/training", label: "Training", icon: "⤴" },
  { href: "/nutrition", label: "Nutrition", icon: "◊" },
  { href: "/workouts", label: "Planner", icon: "▤" },
  { href: "/goals", label: "Goals", icon: "◎" },
  { href: "/calendar", label: "Calendar", icon: "▦" },
  { href: "/trends", label: "Trends", icon: "≈" },
  { href: "/chat", label: "AI Coach", icon: "✦" },
];

export function Sidebar() {
  const path = usePathname();
  return (
    <aside className="hidden md:flex md:w-60 shrink-0 flex-col gap-2 p-4 border-r border-border bg-bg-subtle min-h-screen">
      <div className="px-2 py-3 mb-2">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-md bg-accent text-bg flex items-center justify-center font-bold">H</div>
          <div className="font-semibold tracking-tight">HealthOS</div>
        </div>
        <div className="text-xs text-ink-faint mt-1">Your personal health analyst</div>
      </div>
      <nav className="flex flex-col gap-0.5">
        {links.map((l) => {
          const active = l.href === "/" ? path === "/" : path.startsWith(l.href);
          return (
            <Link key={l.href} href={l.href} className={cn("nav-link", active && "nav-link-active")}>
              <span className="w-5 text-center text-ink-faint">{l.icon}</span>
              <span>{l.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto flex flex-col gap-0.5 pt-4 border-t border-border">
        <Link href="/settings" className={cn("nav-link", path.startsWith("/settings") && "nav-link-active")}>
          <span className="w-5 text-center text-ink-faint">⚙</span>
          <span>Settings</span>
        </Link>
        <Link href="/settings/integrations" className="nav-link">
          <span className="w-5 text-center text-ink-faint">⇄</span>
          <span>Integrations</span>
        </Link>
      </div>
    </aside>
  );
}
