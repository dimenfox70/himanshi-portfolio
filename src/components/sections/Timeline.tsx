import { SectionLabel } from "../SectionLabel";
import { Reveal } from "../Reveal";

const milestones = [
  { q: "Q1", year: "2025", title: "Studio Genesis", desc: "Brand identity, first 6 client engagements." },
  { q: "Q2", year: "2025", title: "Shopify era", desc: "Shipped 4 storefronts. First six-figure launch." },
  { q: "Q3", year: "2025", title: "CMS engineering", desc: "Custom travel portal + admin platforms." },
  { q: "Q4", year: "2025", title: "AI Lab opens", desc: "First AI film. Editorial AI imagery program." },
  { q: "Q1", year: "2026", title: "Packaging year", desc: "Cosmetic, beverage, fashion lines." },
  { q: "Q2", year: "2026", title: "Scale", desc: "Creative automation pipelines + retainers." },
];

export function Timeline() {
  return (
    <section className="relative py-32 border-t border-border/60">
      <div className="container-x mx-auto max-w-[1600px]">
        <Reveal>
          <SectionLabel index="06 /" label="Year in review" />
          <h2 className="mt-6 font-display text-5xl sm:text-6xl md:text-7xl">
            Twelve months,
            <span className="italic text-gradient-gold"> built loud.</span>
          </h2>
        </Reveal>

        <div className="mt-16 relative">
          <div aria-hidden className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-accent via-primary to-transparent md:left-1/2" />
          <ol className="space-y-10">
            {milestones.map((m, i) => (
              <Reveal key={m.title} as="li" delay={i * 60}>
                <div className={`relative grid gap-6 md:grid-cols-2 md:gap-12 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
                  <div className={`pl-12 md:pl-0 ${i % 2 ? "md:text-left" : "md:text-right"}`}>
                    <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-accent">{m.q} · {m.year}</p>
                    <h3 className="mt-3 font-display text-3xl md:text-4xl leading-tight">{m.title}</h3>
                    <p className="mt-2 text-foreground/70 max-w-md md:ml-auto">{m.desc}</p>
                  </div>
                  <div className="pl-12 md:pl-12 relative">
                    <span className="absolute left-2.5 top-2 grid h-3 w-3 place-items-center rounded-full bg-accent md:left-[-1.4rem] md:translate-x-[-50%]">
                      <span className="absolute h-6 w-6 rounded-full bg-accent/30 animate-pulse-glow" />
                    </span>
                    <div className="glass rounded-2xl p-5">
                      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/55">
                        Highlight · {String(i + 1).padStart(2, "0")}
                      </p>
                      <p className="mt-2 font-display text-xl leading-snug">
                        {[
                          "First identity system shipped to print and retail.",
                          "Conversion-led storefront, 4× return on launch.",
                          "Multi-tenant CMS with role-based access control.",
                          "AI film selected for two festival shortlists.",
                          "12 SKUs across 3 product lines, fully art-directed.",
                          "Automation suite cutting production time 60%.",
                        ][i]}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
