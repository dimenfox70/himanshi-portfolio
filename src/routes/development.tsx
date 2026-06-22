import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import { SectionLabel } from "@/components/SectionLabel";
import { Code2, Database, Plane, ShoppingBag } from "lucide-react";
import webShopify from "@/assets/web-shopify.jpg";
import webDashboard from "@/assets/web-dashboard.jpg";

const projects = [
  {
    img: webShopify, title: "Maison Noir", type: "Shopify storefront", icon: ShoppingBag,
    stack: ["Shopify Hydrogen", "TypeScript", "Sanity"],
    summary: "Headless storefront with custom checkout and editorial PDPs. 4× conversion vs prior theme.",
  },
  {
    img: webDashboard, title: "Atlas Travel Portal", type: "Custom CMS · Travel", icon: Plane,
    stack: ["Next.js", "Postgres", "Stripe Connect"],
    summary: "Multi-tenant B2B booking portal with admin, agent and supplier roles.",
  },
  {
    img: webDashboard, title: "Helix Admin", type: "Internal tools dashboard", icon: Database,
    stack: ["React", "tRPC", "Drizzle"],
    summary: "Operations console for a logistics startup — reports, RBAC, audit trail.",
  },
  {
    img: webShopify, title: "Cèdre Commerce", type: "Headless commerce", icon: Code2,
    stack: ["Astro", "Shopify Storefront API"],
    summary: "Ultra-light marketing + commerce hybrid. 98 PageSpeed across devices.",
  },
];

export const Route = createFileRoute("/development")({
  head: () => ({
    meta: [
      { title: "Development — Websites, Shopify & CMS Portals" },
      { name: "description", content: "Custom websites, Shopify storefronts, CMS portals and travel management systems engineered for scale." },
      { property: "og:title", content: "Development — Growth Studio" },
      { property: "og:description", content: "Custom websites, Shopify storefronts and CMS portals engineered for scale." },
      { property: "og:url", content: "/development" },
    ],
    links: [{ rel: "canonical", href: "/development" }],
  }),
  component: DevPage,
});

function DevPage() {
  return (
    <div className="pt-40 pb-24">
      <section className="container-x mx-auto max-w-[1600px]">
        <Reveal>
          <SectionLabel index="D /" label="Build" />
          <h1 className="mt-6 font-display text-balance text-6xl sm:text-7xl md:text-[8vw] leading-[0.9]">
            Shopify Solutions <span className="italic text-gradient-gold">Built For Growth.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg text-foreground/75">
            From custom storefronts and advanced integrations to conversion
            optimization and automation, every solution is engineered to support
            long-term business growth.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-4 lg:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={i * 80}>
              <article className="glass group rounded-3xl p-3 hover-lift">
                <div className="relative overflow-hidden rounded-2xl border-hairline">
                  {/* Browser chrome */}
                  <div className="flex items-center gap-2 bg-background/70 px-4 py-2.5 backdrop-blur">
                    <span className="h-2.5 w-2.5 rounded-full bg-foreground/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-foreground/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-foreground/20" />
                    <span className="ml-3 rounded-full bg-background/80 px-3 py-1 font-mono text-[10px] text-foreground/55">
                      growthstudio.co/{p.title.toLowerCase().replace(/\s+/g, "-")}
                    </span>
                  </div>
                  <div className="aspect-[16/10] overflow-hidden">
                    <img src={p.img} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1400ms] group-hover:scale-105" />
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/55">
                    <span className="inline-flex items-center gap-2">
                      <p.icon className="h-3.5 w-3.5 text-accent" /> {p.type}
                    </span>
                    <span className="text-accent">0{i + 1}</span>
                  </div>
                  <h3 className="mt-3 font-display text-3xl">{p.title}</h3>
                  <p className="mt-2 text-sm text-foreground/70 leading-relaxed">{p.summary}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.stack.map((s) => (
                      <span key={s} className="rounded-full border border-foreground/15 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/70">{s}</span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
