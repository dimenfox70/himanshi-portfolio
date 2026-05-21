interface Props { index: string; label: string; }
export function SectionLabel({ index, label }: Props) {
  return (
    <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] text-foreground/60">
      <span className="text-accent">{index}</span>
      <span className="h-px w-10 bg-foreground/20" />
      <span>{label}</span>
    </div>
  );
}
