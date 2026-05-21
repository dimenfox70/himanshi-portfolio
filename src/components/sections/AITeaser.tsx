import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Play } from "lucide-react";
import { SectionLabel } from "../SectionLabel";
import { Reveal } from "../Reveal";
import aiStill1 from "@/assets/ai-still-1.jpg";
import aiStill2 from "@/assets/ai-still-2.jpg";

export function AITeaser() {
  return (
    <section className="relative overflow-hidden py-32 border-t border-border/60">
      <div aria-hidden className="absolute inset-0 -z-10 opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(oklch(0.52 0.090 125 / 0.12) 1px, transparent 1px), linear-gradient(90deg, oklch(0.52 0.090 125 / 0.12) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(ellipse at 50% 50%, black 30%, transparent 80%)",
        }}
      />
      <div aria-hidden className="absolute left-1/2 top-1/2 -z-10 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/15 blur-[120px]" />

      <div className="container-x mx-auto max-w-[1600px]">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-6">
            <SectionLabel index="05 /" label="AI Lab" />
            <h2 className="mt-6 font-display text-balance text-5xl leading-[0.95] sm:text-6xl md:text-7xl">
              Directing machines
              <br />
              <span className="italic text-gradient-gold">like cinematographers.</span>
            </h2>
            <p className="mt-6 max-w-lg text-foreground/75 leading-relaxed">
              Prompt engineering, model orchestration and creative automation —
              shipping AI-generated films, editorial imagery and campaign
              systems that feel handcrafted, never generic.
            </p>
            <Link to="/ai" className="group mt-10 inline-flex items-center gap-3 rounded-full bg-accent px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.22em] text-accent-foreground transition-all hover:shadow-[0_0_40px_-5px_var(--accent)]">
              Enter the AI Lab <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:rotate-45" />
            </Link>
          </Reveal>

          <Reveal className="lg:col-span-6" delay={120}>
            <div className="grid grid-cols-2 gap-3">
              {[aiStill1, aiStill2, aiStill2, aiStill1].map((src, i) => (
                <div key={i} className={`relative overflow-hidden rounded-3xl border-hairline ${i % 3 === 0 ? "col-span-2 aspect-[16/9]" : "aspect-square"}`}>
                  <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
                  <div className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full bg-background/60 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.22em] backdrop-blur">
                    <Play className="h-3 w-3 fill-accent text-accent" /> Reel · 0{i + 1}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
