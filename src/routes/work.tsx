import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionLabel } from "@/components/SectionLabel";
import { TiltCard } from "@/components/TiltCard";
import { cn } from "@/lib/utils";
import brandIdentity from "@/assets/brand-identity.jpg";
import packBottle from "@/assets/pack-bottle.jpg";
import packBox from "@/assets/pack-box.jpg";
import packCosmetic from "@/assets/pack-cosmetic.jpg";
import packBag from "@/assets/pack-bag.jpg";
import webShopify from "@/assets/web-shopify.jpg";
import webDashboard from "@/assets/web-dashboard.jpg";
import billboard from "@/assets/billboard.jpg";
import aiStill1 from "@/assets/ai-still-1.jpg";
import aiStill2 from "@/assets/ai-still-2.jpg";

const categories = ["All", "Branding", "Packaging", "Web", "CMS", "AI", "Campaign"] as const;
type Category = typeof categories[number];

const projects: { img: string; title: string; client: string; tag: Exclude<Category, "All">; year: string; size: string; }[] = [
  { img: brandIdentity, title: "Lèon & Sons", client: "Hospitality group", tag: "Branding", year: "2026", size: "md:col-span-6" },
  { img: aiStill1, title: "Aurora Reel", client: "Campaign film", tag: "AI", year: "2026", size: "md:col-span-6" },
  { img: packBottle, title: "Verde 33", client: "Fragrance", tag: "Packaging", year: "2026", size: "md:col-span-4" },
  { img: webShopify, title: "Maison Noir", client: "DTC fashion", tag: "Web", year: "2025", size: "md:col-span-4" },
  { img: webDashboard, title: "Atlas Portal", client: "Travel SaaS", tag: "CMS", year: "2025", size: "md:col-span-4" },
  { img: packCosmetic, title: "Olív Skincare", client: "Beauty", tag: "Packaging", year: "2026", size: "md:col-span-7" },
  { img: aiStill2, title: "Neon Editorial", client: "AI imagery", tag: "AI", year: "2026", size: "md:col-span-5" },
  { img: billboard, title: "Field of Vision", client: "OOH campaign", tag: "Campaign", year: "2026", size: "md:col-span-5" },
  { img: packBag, title: "Maison B.", client: "Retail identity", tag: "Branding", year: "2025", size: "md:col-span-3" },
  { img: packBox, title: "Cèdre Edition", client: "Packaging", tag: "Packaging", year: "2025", size: "md:col-span-4" },
];

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: "Work — Studio Aurelis" },
      { name: "description", content: "Selected projects across branding, packaging, web, CMS, AI direction and campaigns." },
      { property: "og:title", content: "Work — Studio Aurelis" },
      { property: "og:description", content: "Selected projects across branding, packaging, web, CMS, AI direction and campaigns." },
      { property: "og:url", content: "/work" },
    ],
    links: [{ rel: "canonical", href: "/work" }],
  }),
  component: WorkPage,
});

function WorkPage() {
  const [active, setActive] = useState<Category>("All");
  const filtered = active === "All" ? projects : projects.filter((p) => p.tag === active);

  return (
    <div className="pt-40 pb-24">
      <section className="container-x mx-auto max-w-[1600px]">
        <Reveal>
          <SectionLabel index="W /" label="Selected work" />
          <h1 className="mt-6 font-display text-balance text-6xl sm:text-7xl md:text-[8vw] leading-[0.9]">
            A reel of <span className="italic text-gradient-gold">recent obsessions.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg text-foreground/75">
            Twenty-four projects across nine industries — each one engineered
            to feel inevitable, considered to the last pixel.
          </p>
        </Reveal>

        <Reveal className="mt-12 flex flex-wrap gap-2" delay={120}>
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={cn(
                "rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.22em] transition-all",
                active === c
                  ? "bg-accent text-accent-foreground"
                  : "border border-foreground/15 text-foreground/75 hover:border-accent hover:text-accent",
              )}
            >
              {c}
            </button>
          ))}
        </Reveal>

        <div className="mt-12 grid auto-rows-[16rem] grid-cols-1 gap-3 md:grid-cols-12 md:auto-rows-[18rem]">
          {filtered.map((p, i) => (
            <Reveal key={p.title + i} className={p.size} delay={i * 40}>
              <TiltCard intensity={3} className="group h-full rounded-3xl">
                <a href="#" className="relative block h-full overflow-hidden rounded-3xl border-hairline">
                  <img src={p.img} alt={p.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/10 to-transparent" />
                  <div className="relative flex h-full flex-col justify-between p-6">
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em]">
                      <span className="rounded-full bg-background/60 px-3 py-1 backdrop-blur">{p.tag}</span>
                      <span className="text-foreground/60">{p.year}</span>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/55">{p.client}</p>
                      <div className="mt-1 flex items-end justify-between gap-4">
                        <h3 className="font-display text-3xl md:text-4xl leading-none">{p.title}</h3>
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground opacity-0 transition-opacity group-hover:opacity-100">
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>
                    </div>
                  </div>
                </a>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
