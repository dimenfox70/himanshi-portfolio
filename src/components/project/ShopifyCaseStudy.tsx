import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Maximize2, X } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionLabel } from "@/components/SectionLabel";
import type { Project } from "@/lib/projects";

export function ShopifyCaseStudy({ project }: { project: Project }) {
  const gallery = project.gallery ?? [];
  const solution = project.solution ?? [];
  const features = project.features ?? [];
  const tech = project.tech ?? [];
  const outcomes = project.outcomes ?? [];
  const overview = project.overview;
  const challenge = project.challenge;
  const results = project.results ?? [];

  const [lightbox, setLightbox] = useState<number | null>(null);

  const close = useCallback(() => setLightbox(null), []);
  const step = useCallback(
    (dir: number) =>
      setLightbox((i) => (i === null ? i : (i + dir + gallery.length) % gallery.length)),
    [gallery.length],
  );

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox, close, step]);

  return (
    <>
      {/* Challenge */}
      {challenge && (
        <section className="container-x mx-auto mt-32 max-w-[1600px]">
          <Reveal>
            <SectionLabel index="01 /" label="The challenge" />
            <h2 className="mt-6 font-display text-4xl leading-tight sm:text-5xl md:text-6xl">
              The <span className="italic text-gradient-gold">brief.</span>
            </h2>
          </Reveal>
          <Reveal className="mt-10" delay={80}>
            <div className="glass rounded-3xl p-8 md:p-10">
              <p className="max-w-4xl text-lg leading-relaxed text-foreground/75 md:text-xl">{challenge}</p>
            </div>
          </Reveal>
          {results.length > 0 && (
            <Reveal className="mt-6" delay={120}>
              <div className="flex flex-wrap gap-3">
                {results.map((r) => (
                  <span
                    key={r}
                    className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/[0.06] px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground/85"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    {r}
                  </span>
                ))}
              </div>
            </Reveal>
          )}
        </section>
      )}

      {/* Overview (legacy / static fallback only) */}
      {!challenge && overview && (
        <section className="container-x mx-auto mt-32 max-w-[1600px]">
          <Reveal>
            <SectionLabel index="01 /" label="Project overview" />
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              ["Client requirements", overview.requirements],
              ["Business goals", overview.goals],
              ["Challenges", overview.challenges],
            ].map(([k, v], i) => (
              <Reveal key={k} delay={i * 80}>
                <div className="glass h-full rounded-3xl p-7">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent">{k}</p>
                  <p className="mt-4 leading-relaxed text-foreground/75">{v}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* Solution delivered */}
      {solution.length > 0 && (
        <section className="container-x mx-auto mt-32 max-w-[1600px]">
          <Reveal>
            <SectionLabel index="02 /" label="Solution delivered" />
            <h2 className="mt-6 font-display text-4xl leading-tight sm:text-5xl md:text-6xl">
              What we <span className="italic text-gradient-gold">built.</span>
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {solution.map((s, i) => (
              <Reveal key={s.title} delay={i * 60}>
                <div className="glass flex h-full gap-5 rounded-3xl p-7 hover-lift">
                  <span className="font-display text-3xl text-gradient-gold">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-display text-2xl leading-tight">{s.title}</h3>
                    <p className="mt-2 leading-relaxed text-foreground/70">{s.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* Store screens gallery */}
      {gallery.length > 0 && (
        <section className="container-x mx-auto mt-32 max-w-[1600px]">
          <Reveal>
            <SectionLabel index="03 /" label="Store screens" />
            <h2 className="mt-6 font-display text-4xl leading-tight sm:text-5xl md:text-6xl">
              Pages <span className="italic text-gradient-gold">designed.</span>
            </h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map((shot, i) => (
              <Reveal key={shot.label} delay={i * 50}>
                <button
                  type="button"
                  onClick={() => setLightbox(i)}
                  className="group relative block w-full overflow-hidden rounded-3xl border-hairline focus:outline-none focus:ring-2 focus:ring-accent/40"
                >
                  <div className="relative aspect-[16/11] overflow-hidden">
                    <img
                      src={shot.img}
                      alt={shot.label}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent opacity-80" />
                    <span className="absolute inset-0 grid place-items-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <span className="grid h-12 w-12 place-items-center rounded-full glass-strong text-accent ring-1 ring-accent/40">
                        <Maximize2 className="h-4 w-4" />
                      </span>
                    </span>
                  </div>
                  <span className="absolute bottom-4 left-4 font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/85">
                    {shot.label}
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* Features implemented */}
      {features.length > 0 && (
        <section className="container-x mx-auto mt-32 max-w-[1600px]">
          <Reveal>
            <SectionLabel index="04 /" label="Features implemented" />
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f, i) => (
              <Reveal key={f} delay={i * 40}>
                <div className="glass flex h-full items-start gap-3 rounded-2xl p-5 hover-lift">
                  <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-accent/10 text-accent ring-1 ring-accent/25">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <p className="font-display text-lg leading-snug">{f}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* Technology stack */}
      {tech.length > 0 && (
        <section className="container-x mx-auto mt-32 max-w-[1600px]">
          <Reveal>
            <SectionLabel index="05 /" label="Technology stack" />
          </Reveal>
          <Reveal className="mt-10" delay={80}>
            <div className="glass flex flex-wrap gap-3 rounded-3xl p-8">
              {tech.map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center gap-2 rounded-full border border-foreground/12 bg-foreground/[0.03] px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground/80 transition-colors hover:border-accent/40 hover:text-foreground"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  {t}
                </span>
              ))}
            </div>
          </Reveal>
        </section>
      )}

      {/* Project outcome */}
      {outcomes.length > 0 && (
        <section className="container-x mx-auto mt-32 max-w-[1600px]">
          <Reveal>
            <SectionLabel index="06 /" label="Project outcome" />
            <h2 className="mt-6 font-display text-4xl leading-tight sm:text-5xl md:text-6xl">
              The <span className="italic text-gradient-gold">impact.</span>
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {outcomes.map((o, i) => (
              <Reveal key={o.title} delay={i * 60}>
                <div className="glass h-full rounded-3xl p-7 hover-lift">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/25">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                  <h3 className="mt-5 font-display text-2xl leading-tight">{o.title}</h3>
                  <p className="mt-2 leading-relaxed text-foreground/70">{o.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* Lightbox */}
      {lightbox !== null && gallery[lightbox] && (
        <div
          className="fixed inset-0 z-[100] flex flex-col bg-background/95 backdrop-blur-xl animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-label={`${gallery[lightbox].label} preview`}
          onClick={close}
        >
          <div className="flex items-center justify-between px-5 py-5 sm:px-8" onClick={(e) => e.stopPropagation()}>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-foreground/70">
              {gallery[lightbox].label} · {lightbox + 1} / {gallery.length}
            </span>
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="grid h-11 w-11 place-items-center rounded-full glass-strong transition-colors hover:text-accent"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="relative flex flex-1 items-center justify-center px-4 pb-8" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous image"
              className="absolute left-3 grid h-12 w-12 place-items-center rounded-full glass-strong transition-all hover:scale-110 hover:text-accent sm:left-6"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <img
              key={lightbox}
              src={gallery[lightbox].img}
              alt={gallery[lightbox].label}
              className="max-h-[80vh] max-w-[92vw] rounded-2xl border-hairline object-contain animate-fade-in"
            />
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next image"
              className="absolute right-3 grid h-12 w-12 place-items-center rounded-full glass-strong transition-all hover:scale-110 hover:text-accent sm:right-6"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
