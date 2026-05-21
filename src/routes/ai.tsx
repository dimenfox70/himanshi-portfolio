import { createFileRoute } from "@tanstack/react-router";
import { Play } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionLabel } from "@/components/SectionLabel";
import aiStill1 from "@/assets/ai-still-1.jpg";
import aiStill2 from "@/assets/ai-still-2.jpg";

const reels = [
  { img: aiStill1, title: "Aurora Reel", duration: "01:24", tag: "Brand film" },
  { img: aiStill2, title: "Neon Editorial", duration: "00:48", tag: "Editorial" },
  { img: aiStill1, title: "Liquid Gold", duration: "00:36", tag: "Concept" },
  { img: aiStill2, title: "Verdant Hours", duration: "02:10", tag: "Campaign" },
];

export const Route = createFileRoute("/ai")({
  head: () => ({
    meta: [
      { title: "AI Lab — Cinematic AI Films & Visuals" },
      { name: "description", content: "Generative AI films, editorial imagery, prompt engineering and creative automation pipelines." },
      { property: "og:title", content: "AI Lab — Studio Aurelis" },
      { property: "og:description", content: "Cinematic AI films, editorial AI imagery and creative automation." },
      { property: "og:url", content: "/ai" },
    ],
    links: [{ rel: "canonical", href: "/ai" }],
  }),
  component: AIPage,
});

function AIPage() {
  return (
    <div className="pt-40 pb-24 relative">
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[80vh]"
        style={{
          backgroundImage:
            "linear-gradient(oklch(0.52 0.090 125 / 0.10) 1px, transparent 1px), linear-gradient(90deg, oklch(0.52 0.090 125 / 0.10) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage: "linear-gradient(180deg, black, transparent)",
        }}
      />
      <section className="container-x mx-auto max-w-[1600px]">
        <Reveal>
          <SectionLabel index="A /" label="AI Lab" />
          <h1 className="mt-6 font-display text-balance text-6xl sm:text-7xl md:text-[8vw] leading-[0.9]">
            Directing machines, <span className="italic text-gradient-gold">not prompting them.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg text-foreground/75">
            A working lab: cinematic AI films, editorial imagery, creative
            automation and brand campaigns produced through orchestrated
            multi-model pipelines.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-3 md:grid-cols-2">
          {reels.map((r, i) => (
            <Reveal key={r.title} delay={i * 80}>
              <div className="group relative overflow-hidden rounded-3xl border-hairline aspect-video">
                <img src={r.img} alt={r.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                <button className="absolute left-1/2 top-1/2 grid h-20 w-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full glass-strong ring-1 ring-accent/40 transition-all hover:scale-110 hover:bg-accent/20">
                  <Play className="h-7 w-7 fill-accent text-accent" />
                </button>
                <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-6">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent">{r.tag}</p>
                    <h3 className="mt-2 font-display text-3xl md:text-4xl">{r.title}</h3>
                  </div>
                  <span className="rounded-full bg-background/60 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em] backdrop-blur">{r.duration}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-20" delay={120}>
          <div className="glass rounded-3xl p-8 md:p-12">
            <SectionLabel index="A·2" label="Workflow" />
            <div className="mt-8 grid gap-8 md:grid-cols-3">
              {[
                ["Direct", "Treatment, references, frames and intent — before a single prompt."],
                ["Generate", "Multi-model pipeline. Video, image and audio orchestrated together."],
                ["Refine", "Hand-graded, edited, scored. Output ships as a finished asset."],
              ].map(([t, d], i) => (
                <div key={t}>
                  <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-accent">Step 0{i + 1}</p>
                  <h3 className="mt-3 font-display text-3xl">{t}</h3>
                  <p className="mt-2 text-foreground/70 leading-relaxed">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
