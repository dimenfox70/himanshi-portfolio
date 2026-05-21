import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, Mail, MapPin, Clock, Instagram, Linkedin, Github } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionLabel } from "@/components/SectionLabel";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Studio Aurelis" },
      { name: "description", content: "Start a project with Studio Aurelis. Brand systems, immersive websites, CMS portals and AI direction." },
      { property: "og:title", content: "Contact — Studio Aurelis" },
      { property: "og:description", content: "Start a project with Studio Aurelis." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <div className="relative pt-40 pb-24 overflow-hidden">
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[80vh]"
        style={{ background: "radial-gradient(ellipse at 50% 0%, oklch(0.52 0.090 125 / 0.35), transparent 60%)" }}
      />

      <section className="container-x mx-auto max-w-[1600px]">
        <Reveal>
          <SectionLabel index="C /" label="Contact" />
          <h1 className="mt-6 font-display text-balance text-6xl sm:text-7xl md:text-[8vw] leading-[0.9]">
            Let's build something <span className="italic text-gradient-gold">creative</span> together.
          </h1>
        </Reveal>

        <div className="mt-20 grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <form
              onSubmit={(e) => { e.preventDefault(); setSent(true); }}
              className="glass-strong rounded-3xl p-8 md:p-10"
            >
              <div className="grid gap-6 md:grid-cols-2">
                <Field label="Your name" name="name" placeholder="Anaïs Roux" />
                <Field label="Email" name="email" type="email" placeholder="you@studio.com" />
                <Field label="Company" name="company" placeholder="Maison Noir" />
                <Field label="Budget" name="budget" placeholder="$20k — $80k" />
              </div>

              <div className="mt-6">
                <Label>Project type</Label>
                <div className="mt-3 flex flex-wrap gap-2">
                  {["Branding", "Website", "Shopify", "CMS / Portal", "AI direction", "Packaging"].map((t) => (
                    <label key={t} className="cursor-pointer">
                      <input type="checkbox" className="peer sr-only" />
                      <span className="inline-flex rounded-full border border-foreground/15 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/75 transition-all peer-checked:border-accent peer-checked:bg-accent peer-checked:text-accent-foreground hover:border-accent">
                        {t}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <Label>Tell us about it</Label>
                <textarea
                  rows={5}
                  placeholder="Goals, audience, timeline, references..."
                  className="mt-3 w-full rounded-2xl border border-foreground/15 bg-background/50 px-4 py-3 text-foreground placeholder:text-foreground/40 outline-none focus:border-accent focus:ring-2 focus:ring-accent/30"
                />
              </div>

              <button
                type="submit"
                disabled={sent}
                className="group mt-8 inline-flex items-center gap-3 rounded-full bg-accent px-7 py-4 font-mono text-[11px] uppercase tracking-[0.22em] text-accent-foreground transition-all hover:shadow-[0_0_40px_-5px_var(--accent)] disabled:opacity-60"
              >
                {sent ? "Sent — we'll be in touch" : "Send brief"}
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:rotate-45" />
              </button>
            </form>
          </Reveal>

          <Reveal className="lg:col-span-5 space-y-3" delay={120}>
            {[
              { icon: Mail, k: "Email", v: "hello@aurelis.studio" },
              { icon: MapPin, k: "Based", v: "San Francisco · Operating worldwide" },
              { icon: Clock, k: "Response", v: "Within 24 hours, Mon — Fri" },
            ].map((c) => (
              <div key={c.k} className="glass rounded-2xl p-6 flex items-start gap-4">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/30">
                  <c.icon className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/55">{c.k}</p>
                  <p className="mt-1 font-display text-2xl">{c.v}</p>
                </div>
              </div>
            ))}
            <div className="glass rounded-2xl p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/55">Channels</p>
              <div className="mt-3 flex gap-2">
                {[Instagram, Linkedin, Github].map((I, i) => (
                  <a key={i} href="#" className="grid h-11 w-11 place-items-center rounded-full border border-foreground/15 transition-all hover:border-accent hover:text-accent">
                    <I className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-foreground/60">{children}</span>;
}

function Field({ label, name, type = "text", placeholder }: { label: string; name: string; type?: string; placeholder?: string }) {
  return (
    <label className="block">
      <Label>{label}</Label>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        className="mt-2 w-full rounded-2xl border border-foreground/15 bg-background/50 px-4 py-3 text-foreground placeholder:text-foreground/40 outline-none focus:border-accent focus:ring-2 focus:ring-accent/30"
      />
    </label>
  );
}
