import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { SectionLabel } from "../SectionLabel";
import { Reveal } from "../Reveal";
import { TiltCard } from "../TiltCard";
import brandIdentity from "@/assets/brand-identity.jpg";
import packBottle from "@/assets/pack-bottle.jpg";
import packCosmetic from "@/assets/pack-cosmetic.jpg";
import webShopify from "@/assets/web-shopify.jpg";
import webDashboard from "@/assets/web-dashboard.jpg";
import aiStill from "@/assets/ai-still-1.jpg";

const items = [
  { img: brandIdentity, tag: "Identity", title: "Lèon & Sons", year: "2026", to: "/branding", span: "md:col-span-7 md:row-span-2" },
  { img: aiStill, tag: "AI Film", title: "Aurora Reel", year: "2026", to: "/ai", span: "md:col-span-5" },
  { img: packBottle, tag: "Packaging", title: "Verde 33", year: "2026", to: "/packaging", span: "md:col-span-3" },
  { img: webShopify, tag: "Shopify", title: "Maison Noir", year: "2025", to: "/development", span: "md:col-span-5" },
  { img: webDashboard, tag: "CMS", title: "Atlas Portal", year: "2025", to: "/development", span: "md:col-span-4 md:row-span-2" },
  { img: packCosmetic, tag: "Packaging", title: "Olív Skincare", year: "2026", to: "/packaging", span: "md:col-span-8" },
];

export function FeaturedWork() {
  return (
    <section className="relative py-32 border-t border-border/60">
      <div className="container-x mx-auto max-w-[1600px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <SectionLabel index="03 /" label="Selected Work" />
            <h2 className="mt-6 font-display text-5xl sm:text-6xl md:text-7xl">
              A reel of <span className="italic text-gradient-gold">recent obsessions.</span>
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <Link to="/work" className="group inline-flex items-center gap-3 rounded-full border border-foreground/15 px-5 py-3 font-mono text-[11px] uppercase tracking-[0.22em] hover:border-accent hover:text-accent">
              View all · 24 projects <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:rotate-45" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid auto-rows-[14rem] grid-cols-1 gap-3 md:grid-cols-12 md:auto-rows-[16rem]">
          {items.map((p, i) => (
            <Reveal key={p.title} className={p.span} delay={i * 60}>
              <TiltCard intensity={4} className="group h-full rounded-3xl">
                <Link to={p.to} className="relative block h-full overflow-hidden rounded-3xl border-hairline">
                  <img
                    src={p.img}
                    alt={p.title}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-90" />
                  <div className="relative flex h-full flex-col justify-between p-6">
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-background/60 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em] backdrop-blur">
                        {p.tag}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/60">{p.year}</span>
                    </div>
                    <div className="flex items-end justify-between">
                      <h3 className="font-display text-3xl md:text-4xl leading-none">{p.title}</h3>
                      <span className="grid h-10 w-10 place-items-center rounded-full bg-accent text-accent-foreground opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
