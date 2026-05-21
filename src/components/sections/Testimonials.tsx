import { SectionLabel } from "../SectionLabel";
import { Reveal } from "../Reveal";
import { Quote } from "lucide-react";

const testimonials = [
  { q: "The most considered creative partner we've ever worked with. Every detail felt premeditated.", a: "Anaïs Roux", r: "Founder, Maison Noir" },
  { q: "Shipped a CMS in six weeks that our team still calls the best tool we own.", a: "Daniel Park", r: "Head of Product, Atlas Travel" },
  { q: "Made our brand look like a film. Sales followed.", a: "Liv Henriksen", r: "CEO, Verde 33" },
];

export function Testimonials() {
  return (
    <section className="relative py-32 border-t border-border/60">
      <div className="container-x mx-auto max-w-[1600px]">
        <Reveal>
          <SectionLabel index="07 /" label="Said about the work" />
          <h2 className="mt-6 font-display text-5xl sm:text-6xl md:text-7xl">
            Quiet words from <span className="italic text-gradient-gold">loud clients.</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.a} delay={i * 80}>
              <figure className="glass relative h-full rounded-3xl p-8 hover-lift">
                <Quote className="h-8 w-8 text-accent/70" />
                <blockquote className="mt-6 font-display text-2xl leading-snug text-foreground/90">
                  "{t.q}"
                </blockquote>
                <figcaption className="mt-8 border-t border-border pt-4">
                  <p className="font-display text-lg">{t.a}</p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/55">{t.r}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
