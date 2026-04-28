import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ghost";
}

export function Button({ variant = "ghost", className, ...rest }: ButtonProps) {
  return (
    <button
      className={cn(variant === "primary" ? "btn-primary" : "btn-ghost", className)}
      {...rest}
    />
  );
}
