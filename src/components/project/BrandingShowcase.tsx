import { Palette } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionLabel } from "@/components/SectionLabel";
import type { Highlight, Project } from "@/lib/projects";

export function BrandingShowcase({ project }: { project: Project }) {
  const deliverables: Highlight[] =
    project.branding?.deliverables ?? project.services.map((s) => ({ title: s }));
  const gallery = project.branding?.gallery ?? [];

  return (
    <>
      {/* Deliverables */}
      <section className="container-x mx-auto mt-32 max-w-[1600px]">
        <Reveal>
          <SectionLabel index="01 /" label="Brand deliverables" />
          <h2 className="mt-6 font-display text-4xl leading-tight sm:text-5xl md:text-6xl">
            A complete <span className="italic text-gradient-gold">identity system.</span>
          </h2>
        </Reveal>
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {deliverables.map((d, i) => (
            <Reveal key={d.title} delay={i * 60}>
              <div className="glass flex h-full flex-col gap-4 rounded-3xl p-7 hover-lift">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/25">
                  <Palette className="h-4 w-4" />
                </span>
                <h3 className="font-display text-xl leading-tight">{d.title}</h3>
                {d.desc && <p className="leading-relaxed text-foreground/70">{d.desc}</p>}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Identity gallery */}
      {gallery.length > 0 && (
        <section className="container-x mx-auto mt-32 max-w-[1600px]">
          <Reveal>
            <SectionLabel index="02 /" label="Identity in use" />
          </Reveal>
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map((shot, i) => (
              <Reveal key={shot.label} delay={i * 50}>
                <div className="group relative overflow-hidden rounded-3xl border-hairline">
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <img
                      src={shot.img}
                      alt={shot.label}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent opacity-80" />
                  </div>
                  <span className="absolute bottom-4 left-4 font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/85">
                    {shot.label}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
