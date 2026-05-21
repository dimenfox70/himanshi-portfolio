import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "../Reveal";

export function ContactCTA() {
  return (
    <section className="relative overflow-hidden py-32 border-t border-border/60">
      <div aria-hidden className="absolute inset-0 -z-10"
        style={{ background: "radial-gradient(ellipse at 50% 50%, oklch(0.52 0.090 125 / 0.4), transparent 60%), linear-gradient(180deg, transparent, oklch(0.12 0.005 130))" }}
      />
      <div className="container-x mx-auto max-w-[1600px]">
        <Reveal className="mx-auto max-w-4xl text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-accent">[ Get in touch ]</p>
          <h2 className="mt-6 font-display text-balance text-6xl sm:text-7xl md:text-8xl leading-[0.9]">
            Let's build something <span className="italic text-gradient-gold">creative</span> together.
          </h2>
          <p className="mt-8 text-lg text-foreground/75">
            Currently accepting two new engagements for Q1 2026.
            Brand systems, immersive websites, CMS portals and AI direction.
          </p>
          <Link
            to="/contact"
            className="group mt-12 inline-flex items-center gap-4 rounded-full bg-accent px-8 py-5 font-mono text-xs uppercase tracking-[0.22em] text-accent-foreground transition-all hover:shadow-[0_0_60px_-5px_var(--accent)]"
          >
            Start the conversation
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
