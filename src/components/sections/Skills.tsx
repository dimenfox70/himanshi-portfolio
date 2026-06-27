import { SectionLabel } from "../SectionLabel";
import { Reveal } from "../Reveal";
import type { SkillItem } from "@/lib/cms";

/**
 * Technology stack & expertise. CMS-driven — renders nothing when there are
 * no skills, so the section degrades gracefully (empty-state handling).
 */
export function Skills({ items }: { items?: SkillItem[] }) {
  if (!items || items.length === 0) return null;

  return (
    <section className="relative py-32 border-t border-border/60">
      <div className="container-x mx-auto max-w-[1600px]">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <SectionLabel index="05 /" label="Stack & expertise" />
            <h2 className="mt-6 font-display text-balance text-5xl leading-[0.95] sm:text-6xl md:text-7xl">
              The tools behind
              <span className="italic text-gradient-gold"> the growth.</span>
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-4 lg:col-start-9" delay={120}>
            <p className="text-foreground/75 leading-relaxed">
              A focused, modern commerce stack — chosen to ship fast, scale
              cleanly, and integrate with whatever your brand already runs on.
            </p>
          </Reveal>
        </div>

        <Reveal className="mt-14" delay={80}>
          <div className="glass flex flex-wrap gap-3 rounded-[2rem] p-8">
            {items.map((s) => (
              <span
                key={s.name}
                className="inline-flex items-center gap-2 rounded-full border border-foreground/12 bg-foreground/[0.03] px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground/80 transition-colors hover:border-accent/40 hover:text-foreground"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                {s.name}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
