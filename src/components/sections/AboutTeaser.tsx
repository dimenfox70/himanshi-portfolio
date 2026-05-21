import { SectionLabel } from "../SectionLabel";
import { Reveal } from "../Reveal";
import portrait from "@/assets/portrait.jpg";

export function AboutTeaser() {
  return (
    <section className="relative py-32 border-t border-border/60">
      <div className="container-x mx-auto max-w-[1600px]">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-5">
            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border-hairline">
                <img src={portrait} alt="Studio founder" loading="lazy" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em]">
                  <span>Founder · Creative director</span>
                  <span className="text-accent">Est. 2025</span>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 hidden md:block glass rounded-2xl p-5 max-w-[16rem] animate-float">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent">Now playing</p>
                <p className="mt-2 font-display text-xl leading-tight">Cinematic AI reel · Vol. 03</p>
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-6 lg:col-start-7" delay={120}>
            <SectionLabel index="01 /" label="About the studio" />
            <h2 className="mt-6 font-display text-balance text-5xl leading-[0.95] sm:text-6xl md:text-7xl">
              I build
              <span className="italic text-gradient-gold"> creative systems </span>
              where craft meets <span className="italic text-gradient-olive">intelligence.</span>
            </h2>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-foreground/75">
              A year-long sprint across branding, product, CMS engineering and
              generative AI — designing scalable visual languages, building
              portals that ship, and directing visuals that feel like cinema.
              Every output answers the same brief: make it look inevitable.
            </p>
            <ul className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                ["Craft", "Pixel obsessed"],
                ["Systems", "Built to scale"],
                ["AI", "Director, not user"],
              ].map(([k, v]) => (
                <li key={k} className="border-l border-accent/40 pl-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent">{k}</p>
                  <p className="mt-1 font-display text-xl">{v}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
