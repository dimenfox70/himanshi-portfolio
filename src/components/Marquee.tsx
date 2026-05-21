import { type ReactNode } from "react";

interface Props { items: string[]; separator?: ReactNode; }
export function Marquee({ items, separator = "✦" }: Props) {
  const row = [...items, ...items];
  return (
    <div className="relative overflow-hidden py-6 border-y border-border/60">
      <div className="flex w-max animate-marquee gap-12 whitespace-nowrap">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-12 font-display text-4xl md:text-6xl text-foreground/70">
            {t}
            <span className="text-accent text-2xl">{separator}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
