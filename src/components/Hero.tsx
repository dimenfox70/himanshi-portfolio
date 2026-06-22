import { ArrowUpRight, ArrowDown } from "lucide-react";
import { MagneticButton } from "./MagneticButton";
import { WHATSAPP_URL } from "@/lib/site";
import heroAtmosphere from "@/assets/hero-atmosphere.jpg";

export function Hero() {
  return (
    <section className="relative isolate min-h-[100svh] overflow-hidden pt-32 grain">
      {/* Atmosphere */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{ background: "var(--gradient-hero)" }}
      />
      <img
        src={heroAtmosphere}
        alt=""
        aria-hidden
        className="absolute inset-0 -z-10 h-full w-full object-cover opacity-50 mix-blend-screen"
      />
      <div aria-hidden className="absolute -top-40 left-1/2 -z-10 h-[60rem] w-[60rem] -translate-x-1/2 rounded-full bg-primary/20 blur-[140px]" />
      <div aria-hidden className="absolute bottom-0 right-0 -z-10 h-[40rem] w-[40rem] translate-x-1/3 translate-y-1/3 rounded-full bg-accent/15 blur-[120px]" />

      <div className="container-x mx-auto max-w-[1600px]">
        {/* Top meta */}
        <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.25em] text-foreground/55 animate-fade-in">
          <span className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-blink" />
            Available for New Projects
          </span>
          <span className="hidden md:inline">Jaipur, India · Serving Globally</span>
          <span>Shopify Growth Studio</span>
        </div>

        {/* Headline */}
        <div className="mt-16 md:mt-24">
          <h1 className="font-display text-balance text-[14vw] leading-[0.86] tracking-tight sm:text-[11vw] md:text-[9vw] lg:text-[8.5vw]">
            <span className="block opacity-0 animate-fade-up [animation-delay:.05s]">Building</span>
            <span className="block opacity-0 animate-fade-up [animation-delay:.18s]">
              <em className="font-display italic text-gradient-gold">Shopify Stores,</em>
            </span>
            <span className="block opacity-0 animate-fade-up [animation-delay:.32s]">Optimizing Conversions,</span>
            <span className="block opacity-0 animate-fade-up [animation-delay:.46s]">
              Scaling <span className="italic text-gradient-olive">Brands.</span>
            </span>
          </h1>
        </div>

        {/* Sub row */}
        <div className="mt-16 grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-5 opacity-0 animate-fade-up [animation-delay:.6s]">
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-accent">
              [ Shopify Growth & Commerce Partner ]
            </p>
            <p className="mt-4 text-lg leading-relaxed text-foreground/80">
              I help D2C brands build, optimize, and scale Shopify stores
              through custom development, CRO, sales funnels, automation, and
              API integrations. Every solution is designed to improve customer
              experience and drive measurable revenue growth.
            </p>
          </div>

          <div className="md:col-span-4 md:col-start-7 opacity-0 animate-fade-up [animation-delay:.75s]">
            <div className="flex flex-wrap gap-3">
              <MagneticButton to="/work">
                View Case Studies
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:rotate-45" />
              </MagneticButton>
              <MagneticButton href={WHATSAPP_URL} variant="ghost">
                Let's Scale Your Store
              </MagneticButton>
            </div>
          </div>

          <div className="md:col-span-2 md:col-start-11 opacity-0 animate-fade-up [animation-delay:.9s]">
            <div className="flex flex-col items-start gap-3 font-mono text-[10px] uppercase tracking-[0.25em] text-foreground/55">
              <span>Scroll</span>
              <ArrowDown className="h-4 w-4 animate-float text-accent" />
            </div>
          </div>
        </div>

        {/* Floating mini stats */}
        <div className="mt-20 grid grid-cols-2 gap-3 sm:grid-cols-4 opacity-0 animate-fade-up [animation-delay:1s]">
          {[
            ["50+", "Projects Delivered"],
            ["10+", "Industries Served"],
            ["100%", "Custom Solutions"],
            ["24/7", "Growth Focused"],
          ].map(([k, v]) => (
            <div key={v} className="glass rounded-2xl p-5">
              <p className="font-display text-4xl text-gradient-gold">{k}</p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/55">{v}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
