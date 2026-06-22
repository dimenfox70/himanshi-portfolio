import { Cpu, Sparkles } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionLabel } from "@/components/SectionLabel";
import type { Highlight, Project } from "@/lib/projects";

export function AiShowcase({ project }: { project: Project }) {
  const features: Highlight[] =
    project.ai?.features ?? project.services.map((s) => ({ title: s }));
  const tech = project.ai?.tech ?? [];

  return (
    <>
      {/* Product features */}
      <section className="container-x mx-auto mt-32 max-w-[1600px]">
        <Reveal>
          <SectionLabel index="01 /" label="Product overview" />
          <h2 className="mt-6 font-display text-4xl leading-tight sm:text-5xl md:text-6xl">
            Intelligence, <span className="italic text-gradient-gold">productised.</span>
          </h2>
        </Reveal>
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 60}>
              <div className="glass flex h-full flex-col gap-4 rounded-3xl p-7 hover-lift">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/25">
                  <Sparkles className="h-4 w-4" />
                </span>
                <h3 className="font-display text-xl leading-tight">{f.title}</h3>
                {f.desc && <p className="leading-relaxed text-foreground/70">{f.desc}</p>}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Tech stack */}
      {tech.length > 0 && (
        <section className="container-x mx-auto mt-32 max-w-[1600px]">
          <Reveal>
            <SectionLabel index="02 /" label="Built with" />
          </Reveal>
          <Reveal className="mt-10" delay={80}>
            <div className="glass flex flex-wrap gap-3 rounded-3xl p-8">
              {tech.map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center gap-2 rounded-full border border-foreground/12 bg-foreground/[0.03] px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground/80 transition-colors hover:border-accent/40 hover:text-foreground"
                >
                  <Cpu className="h-3.5 w-3.5 text-accent" />
                  {t}
                </span>
              ))}
            </div>
          </Reveal>
        </section>
      )}
    </>
  );
}
