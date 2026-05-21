import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import { SectionLabel } from "@/components/SectionLabel";
import { TiltCard } from "@/components/TiltCard";
import brandIdentity from "@/assets/brand-identity.jpg";
import packBag from "@/assets/pack-bag.jpg";
import packBottle from "@/assets/pack-bottle.jpg";

const logos = [
  { name: "Lèon & Sons", industry: "Hospitality", mono: "L&S", concept: "Heritage hospitality reimagined through serif geometry." },
  { name: "Verde 33", industry: "Fragrance", mono: "V33", concept: "Numerals as identity — minimal, scientific, intimate." },
  { name: "Maison Noir", industry: "Fashion", mono: "MN", concept: "Quiet luxury, sharp counters, black-on-black system." },
  { name: "Olív", industry: "Skincare", mono: "OL", concept: "Botanical typography meets clinical layout grids." },
  { name: "Atlas", industry: "Travel SaaS", mono: "AT", concept: "Cartographic monogram inspired by old shipping routes." },
  { name: "Cèdre", industry: "Wellness", mono: "C·", concept: "Singular letter, infinite product extensions." },
  { name: "Aurora", industry: "AI studio", mono: "A∞", concept: "Glyphs as data — identity that mutates per channel." },
  { name: "Maison B.", industry: "Retail", mono: "B.", concept: "Single-letter mark, gold foiled across collateral." },
];

export const Route = createFileRoute("/branding")({
  head: () => ({
    meta: [
      { title: "Branding & Identity — Studio Aurelis" },
      { name: "description", content: "Brand identity systems, monograms and visual languages for hospitality, fashion, beauty and tech." },
      { property: "og:title", content: "Branding & Identity — Studio Aurelis" },
      { property: "og:description", content: "Brand identity systems, monograms and visual languages." },
      { property: "og:url", content: "/branding" },
    ],
    links: [{ rel: "canonical", href: "/branding" }],
  }),
  component: BrandingPage,
});

function BrandingPage() {
  return (
    <div className="pt-40 pb-24">
      <section className="container-x mx-auto max-w-[1600px]">
        <Reveal>
          <SectionLabel index="B /" label="Branding & identity" />
          <h1 className="mt-6 font-display text-balance text-6xl sm:text-7xl md:text-[8vw] leading-[0.9]">
            Marks that <span className="italic text-gradient-gold">earn their space.</span>
          </h1>
        </Reveal>

        <Reveal className="mt-16 grid gap-3 md:grid-cols-12" delay={120}>
          <div className="md:col-span-7 relative overflow-hidden rounded-3xl border-hairline aspect-[4/3]">
            <img src={brandIdentity} alt="Brand identity flat lay" loading="lazy" className="h-full w-full object-cover" />
          </div>
          <div className="md:col-span-5 grid grid-cols-2 gap-3">
            <div className="relative overflow-hidden rounded-3xl border-hairline">
              <img src={packBag} alt="" loading="lazy" className="h-full w-full object-cover" />
            </div>
            <div className="relative overflow-hidden rounded-3xl border-hairline">
              <img src={packBottle} alt="" loading="lazy" className="h-full w-full object-cover" />
            </div>
            <div className="col-span-2 glass rounded-3xl p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent">Featured</p>
              <p className="mt-3 font-display text-2xl leading-snug">
                57 brand engagements, 12 industries, one obsession: make every
                mark feel inevitable.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-20 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {logos.map((l, i) => (
            <Reveal key={l.name} delay={i * 40}>
              <TiltCard className="group h-full rounded-3xl">
                <div className="glass relative h-full rounded-3xl p-6 hover-lift">
                  <div className="aspect-square w-full rounded-2xl bg-background/60 grid place-items-center relative overflow-hidden border-hairline">
                    <div aria-hidden className="absolute inset-0 opacity-50" style={{ background: "radial-gradient(circle at 30% 30%, oklch(0.32 0.040 140 / 0.6), transparent 60%)" }} />
                    <span className="relative font-display text-7xl text-gradient-gold tracking-tighter">{l.mono}</span>
                  </div>
                  <div className="mt-5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/55">
                    <span>{l.industry}</span>
                    <span className="text-accent">0{i + 1}</span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl">{l.name}</h3>
                  <p className="mt-2 text-sm text-foreground/65 leading-relaxed">{l.concept}</p>
                  <div className="mt-4 flex gap-2">
                    {["#556B2F", "#2F3E2C", "#EAE3D2", "#B59A5B", "#111111"].map((c) => (
                      <span key={c} className="h-4 w-4 rounded-full border-hairline" style={{ background: c }} />
                    ))}
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
