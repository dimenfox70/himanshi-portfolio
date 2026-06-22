import { SectionLabel } from "../SectionLabel";
import { Reveal } from "../Reveal";

const industries = [
  "Beauty & Cosmetics",
  "Fashion & Apparel",
  "FMCG Brands",
  "Packaged Food Products",
  "Lifestyle Brands",
  "Wellness & Personal Care",
  "Home & Living",
  "Luxury Brands",
  "Subscription Businesses",
];

export function Industries() {
  return (
    <section id="industries" className="relative py-32 border-t border-border/60">
      <div className="container-x mx-auto max-w-[1600px]">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <SectionLabel index="04 /" label="Who we serve" />
            <h2 className="mt-6 font-display text-balance text-5xl leading-[0.95] sm:text-6xl md:text-7xl">
              Industries
              <span className="italic text-gradient-gold"> We Serve.</span>
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-4 lg:col-start-9" delay={120}>
            <p className="text-foreground/75 leading-relaxed">
              From emerging D2C labels to established retail names — across nine
              verticals, every store is engineered for conversion and scale.
            </p>
          </Reveal>
        </div>

        <Reveal className="mt-14 flex flex-wrap gap-3" delay={80}>
          {industries.map((name, i) => (
            <span
              key={name}
              className="group inline-flex items-center gap-3 rounded-full border border-foreground/12 bg-foreground/[0.02] px-5 py-3 font-mono text-[11px] uppercase tracking-[0.2em] text-foreground/75 transition-all hover:border-accent/50 hover:bg-accent/5 hover:text-foreground"
            >
              <span className="text-accent">{String(i + 1).padStart(2, "0")}</span>
              {name}
            </span>
          ))}
        </Reveal>

        <Reveal className="mt-16" delay={120}>
          <div className="glass relative overflow-hidden rounded-3xl p-8 md:p-14">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/10 blur-[100px]"
            />
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-accent">
              [ Positioning ]
            </p>
            <p className="mt-6 max-w-5xl font-display text-balance text-3xl leading-snug sm:text-4xl md:text-5xl md:leading-[1.1]">
              We don't just build Shopify stores. We create
              <span className="italic text-gradient-gold"> growth-focused commerce experiences </span>
              that increase conversions, improve customer retention, and help
              brands <span className="italic text-gradient-olive">scale profitably.</span>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
