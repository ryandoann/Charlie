import { cn } from "@/lib/utils";
import type { HTMLAttributes, ReactNode } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  title?: ReactNode;
  subtitle?: ReactNode;
  action?: ReactNode;
}

export function Card({ title, subtitle, action, className, children, ...rest }: CardProps) {
  return (
    <div className={cn("card-pad", className)} {...rest}>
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
