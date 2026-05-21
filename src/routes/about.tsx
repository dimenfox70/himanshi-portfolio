import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import { SectionLabel } from "@/components/SectionLabel";
import { Timeline } from "@/components/sections/Timeline";
import portrait from "@/assets/portrait.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Studio Aurelis" },
      { name: "description", content: "A multidisciplinary creative studio bridging design, engineering and AI direction." },
      { property: "og:title", content: "About — Studio Aurelis" },
      { property: "og:description", content: "A multidisciplinary creative studio bridging design, engineering and AI direction." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="pt-40 pb-24">
      <section className="container-x mx-auto max-w-[1600px]">
        <Reveal>
          <SectionLabel index="A /" label="About the studio" />
          <h1 className="mt-6 font-display text-balance text-6xl sm:text-7xl md:text-[8vw] leading-[0.9]">
            A studio of one, <span className="italic text-gradient-gold">scaled like a system.</span>
          </h1>
        </Reveal>

        <div className="mt-20 grid gap-12 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border-hairline sticky top-32">
              <img src={portrait} alt="Founder portrait" loading="lazy" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/70 to-transparent" />
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7 space-y-10" delay={120}>
            <p className="font-display text-3xl leading-tight text-foreground/90">
              I started this studio with a single conviction — that the future
              of creative work lives at the seam between design craft and
              machine intelligence. A year later it's a working studio across
              brand, build and AI.
            </p>

            <div className="space-y-6">
              <h2 className="font-mono text-[11px] uppercase tracking-[0.25em] text-accent">Philosophy</h2>
              <p className="text-foreground/80 leading-relaxed text-lg">
                Every output answers the same brief: <em className="text-gradient-gold not-italic">make it look inevitable.</em>
                Identity, interface and intelligence are different surfaces of the
                same idea — a brand worth believing in.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              {[
                ["Brand", "Systems that scale across packaging, web, motion and AI without losing voice."],
                ["Build", "Production-grade Shopify, custom CMS and travel portals. Shipped, not pitched."],
                ["AI", "Generative work directed like cinema — orchestrated, graded, finished by hand."],
                ["Speed", "Operating like a system means moving with intent, not noise. Weekly deliverables."],
              ].map(([k, v]) => (
                <div key={k} className="border-l border-accent/40 pl-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent">{k}</p>
                  <p className="mt-2 text-foreground/80 leading-relaxed">{v}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <Timeline />
    </div>
  );
}
