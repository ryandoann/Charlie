import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface CardProps {
  title?: ReactNode;
  subtitle?: ReactNode;
  action?: ReactNode;
  className?: string;
  children?: ReactNode;
}

export function Card({ title, subtitle, action, className, children }: CardProps) {
  return (
    <div className={cn("card-pad", className)}>
      {(title || action) && (
        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            {title && <div className="text-sm text-ink-muted">{title}</div>}
            {subtitle && <div className="text-xs text-ink-faint mt-0.5">{subtitle}</div>}
          </div>
          {action}
        </div>
      )}
      {children}
    </div>
  );
}
