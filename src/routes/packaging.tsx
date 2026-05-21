import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import { SectionLabel } from "@/components/SectionLabel";
import { TiltCard } from "@/components/TiltCard";
import packBottle from "@/assets/pack-bottle.jpg";
import packBox from "@/assets/pack-box.jpg";
import packCosmetic from "@/assets/pack-cosmetic.jpg";
import packBag from "@/assets/pack-bag.jpg";
import billboard from "@/assets/billboard.jpg";

const items = [
  { img: packBottle, title: "Verde 33", category: "Fragrance bottle", size: "md:col-span-4 md:row-span-2" },
  { img: packCosmetic, title: "Olív Set", category: "Cosmetic system", size: "md:col-span-5" },
  { img: packBox, title: "Cèdre Edition", category: "Rigid box", size: "md:col-span-3" },
  { img: packBag, title: "Maison B.", category: "Retail bag", size: "md:col-span-4" },
  { img: billboard, title: "Field of Vision", category: "OOH campaign", size: "md:col-span-4" },
];

export const Route = createFileRoute("/packaging")({
  head: () => ({
    meta: [
      { title: "Packaging & Mockups — Studio Aurelis" },
      { name: "description", content: "Premium packaging design for beverage, beauty, fashion and retail brands, presented through cinematic mockups." },
      { property: "og:title", content: "Packaging & Mockups — Studio Aurelis" },
      { property: "og:description", content: "Premium packaging design for beverage, beauty, fashion and retail brands." },
      { property: "og:url", content: "/packaging" },
    ],
    links: [{ rel: "canonical", href: "/packaging" }],
  }),
  component: PackagingPage,
});

function PackagingPage() {
  return (
    <div className="pt-40 pb-24">
      <section className="container-x mx-auto max-w-[1600px]">
        <Reveal>
          <SectionLabel index="P /" label="Packaging & mockups" />
          <h1 className="mt-6 font-display text-balance text-6xl sm:text-7xl md:text-[8vw] leading-[0.9]">
            Objects that <span className="italic text-gradient-gold">photograph themselves.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg text-foreground/75">
            Bottles, boxes, sets and campaign collateral — art-directed,
            photographed, and shipped to retail with the same care.
          </p>
        </Reveal>

        <div className="mt-16 grid auto-rows-[18rem] grid-cols-1 gap-3 md:grid-cols-12 md:auto-rows-[20rem]">
          {items.map((p, i) => (
            <Reveal key={p.title} className={p.size} delay={i * 60}>
              <TiltCard intensity={6} className="group h-full rounded-3xl">
                <div className="relative h-full overflow-hidden rounded-3xl border-hairline">
                  <img src={p.img} alt={p.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent">{p.category}</p>
                    <h3 className="mt-2 font-display text-3xl md:text-4xl">{p.title}</h3>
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
