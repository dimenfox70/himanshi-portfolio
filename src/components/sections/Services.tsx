import {
  Palette, Box, Globe, ShoppingBag, Database, Plane,
  Sparkles, Film, Layers, Wand2, MonitorSmartphone, Paintbrush,
} from "lucide-react";
import { SectionLabel } from "../SectionLabel";
import { Reveal } from "../Reveal";
import { TiltCard } from "../TiltCard";

const services = [
  { icon: Palette, t: "Brand Identity", d: "Logo systems, visual languages, guidelines." },
  { icon: Paintbrush, t: "Graphic Design", d: "Editorial, campaign, social and print." },
  { icon: Box, t: "Packaging Design", d: "Premium boxes, bottles, cosmetics, retail." },
  { icon: Globe, t: "Website Design", d: "Immersive marketing sites and product surfaces." },
  { icon: ShoppingBag, t: "Shopify Development", d: "Custom themes, conversion-led storefronts." },
  { icon: Database, t: "Custom CMS", d: "Bespoke admin portals and content engines." },
  { icon: Plane, t: "Travel Portals", d: "B2B/B2C booking systems and dashboards." },
  { icon: Film, t: "AI Video Production", d: "Cinematic AI reels and brand films." },
  { icon: Sparkles, t: "AI Visuals", d: "Editorial AI imagery and concept boards." },
  { icon: Layers, t: "Motion Graphics", d: "Title sequences, kinetic typography, loops." },
  { icon: Wand2, t: "Creative Automation", d: "Pipelines that scale creative output." },
  { icon: MonitorSmartphone, t: "UI / UX", d: "Product design from research to launch." },
];

export function ServicesSection() {
  return (
    <section id="services" className="relative py-32">
      <div className="container-x mx-auto max-w-[1600px]">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <SectionLabel index="02 /" label="Capabilities" />
            <h2 className="mt-6 font-display text-balance text-5xl leading-[0.95] sm:text-6xl md:text-7xl">
              A studio spanning
              <span className="italic text-gradient-gold"> brand, build </span>
              and <span className="italic text-gradient-olive">intelligence.</span>
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-4 lg:col-start-9" delay={120}>
            <p className="text-foreground/75 leading-relaxed">
              Twelve disciplines, one creative system. Every project moves
              fluidly between identity, interface, and AI — engineered to feel
              cinematic, polished, and unmistakably crafted.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <Reveal key={s.t} delay={i * 40}>
              <TiltCard className="group h-full rounded-3xl">
                <div className="glass relative h-full rounded-3xl p-6 hover-lift overflow-hidden">
                  <div className="flex items-start justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-2xl bg-accent/10 text-accent ring-1 ring-accent/30 transition-all group-hover:bg-accent group-hover:text-accent-foreground">
                      <s.icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/40">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-8 font-display text-2xl leading-tight">{s.t}</h3>
                  <p className="mt-2 text-sm text-foreground/65 leading-relaxed">{s.d}</p>
                  <div className="mt-6 h-px w-full bg-gradient-to-r from-foreground/15 to-transparent" />
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
