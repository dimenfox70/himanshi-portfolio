import { Film } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionLabel } from "@/components/SectionLabel";
import type { Project } from "@/lib/projects";

export function CinematographyShowcase({ project }: { project: Project }) {
  const cards = project.cinematography?.highlightCards ?? [];
  const story = project.cinematography?.story ?? [];

  return (
    <>
      {/* Highlight cards */}
      {cards.length > 0 && (
        <section className="container-x mx-auto mt-32 max-w-[1600px]">
          <Reveal>
            <SectionLabel index="01 /" label="Production highlights" />
            <h2 className="mt-6 font-display text-4xl leading-tight sm:text-5xl md:text-6xl">
              Shot at <span className="italic text-gradient-gold">scale.</span>
            </h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map((c, i) => (
              <Reveal key={c.title} delay={i * 60}>
                <div className="glass group relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-3xl p-8 hover-lift">
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-accent/10 blur-[70px] transition-opacity duration-500 group-hover:opacity-100 opacity-60"
                  />
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/25">
                    <Film className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="font-display text-3xl leading-[1.05] md:text-4xl">{c.title}</h3>
                    {c.desc && <p className="mt-3 leading-relaxed text-foreground/70">{c.desc}</p>}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* Story sections */}
      {story.length > 0 && (
        <section className="container-x mx-auto mt-32 max-w-[1600px]">
          <Reveal>
            <SectionLabel index="02 /" label="The story" />
            <h2 className="mt-6 font-display text-4xl leading-tight sm:text-5xl md:text-6xl">
              From plan to <span className="italic text-gradient-gold">premiere.</span>
            </h2>
          </Reveal>
          <div className="mt-12 space-y-4">
            {story.map((block, i) => (
              <Reveal key={block.label} delay={i * 70}>
                <div className="glass grid gap-6 rounded-[2rem] p-8 md:grid-cols-12 md:p-12 hover-lift">
                  <div className="md:col-span-4">
                    <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
                      {String(i + 1).padStart(2, "0")} /
                    </span>
                    <h3 className="mt-3 font-display text-3xl leading-tight md:text-4xl">{block.label}</h3>
                  </div>
                  <p className="text-lg leading-relaxed text-foreground/75 md:col-span-8">{block.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
