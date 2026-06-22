import * as React from "react";
import { cn } from "@/lib/utils";

type Variant = "default" | "success" | "muted" | "warning";

const styles: Record<Variant, string> = {
  default: "bg-[var(--color-surface-2)] text-[var(--color-foreground)]",
  success: "bg-[color-mix(in_oklch,var(--color-accent)_20%,transparent)] text-[var(--color-accent)]",
  muted: "bg-transparent border border-[var(--color-border)] text-[var(--color-muted)]",
  warning: "bg-[color-mix(in_oklch,oklch(0.8_0.15_85)_22%,transparent)] text-[oklch(0.85_0.15_85)]",
};

export function Badge({
  className,
  variant = "default",
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { variant?: Variant }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        styles[variant],
        className,
      )}
      {...props}
    />
  );
}
