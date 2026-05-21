import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Instagram, Linkedin, Github, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative border-t border-border/60 bg-background">
      <div className="container-x mx-auto max-w-[1600px] py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-foreground/50">
              [ Let's build ]
            </p>
            <h2 className="mt-4 font-display text-balance text-5xl leading-[0.95] sm:text-7xl md:text-8xl">
              Designing brands,<br />
              <span className="text-gradient-gold italic">building experiences,</span><br />
              creating the future.
            </h2>
            <Link
              to="/contact"
              className="group mt-10 inline-flex items-center gap-3 rounded-full border border-accent/40 bg-accent/10 px-6 py-3.5 font-mono text-xs uppercase tracking-[0.22em] text-foreground transition-all hover:bg-accent hover:text-accent-foreground"
            >
              Start a project
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
            </Link>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-8">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-foreground/40">Studio</p>
              <ul className="mt-4 space-y-2.5 text-sm text-foreground/75">
                <li><Link to="/work" className="hover:text-accent">Work</Link></li>
                <li><Link to="/branding" className="hover:text-accent">Branding</Link></li>
                <li><Link to="/packaging" className="hover:text-accent">Packaging</Link></li>
                <li><Link to="/development" className="hover:text-accent">Development</Link></li>
                <li><Link to="/ai" className="hover:text-accent">AI Lab</Link></li>
                <li><Link to="/about" className="hover:text-accent">About</Link></li>
              </ul>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-foreground/40">Channels</p>
              <ul className="mt-4 space-y-2.5 text-sm text-foreground/75">
                <li><a href="#" className="inline-flex items-center gap-2 hover:text-accent"><Instagram className="h-3.5 w-3.5" /> Instagram</a></li>
                <li><a href="#" className="inline-flex items-center gap-2 hover:text-accent"><Linkedin className="h-3.5 w-3.5" /> LinkedIn</a></li>
                <li><a href="#" className="inline-flex items-center gap-2 hover:text-accent"><Github className="h-3.5 w-3.5" /> GitHub</a></li>
                <li><a href="mailto:hello@aurelis.studio" className="inline-flex items-center gap-2 hover:text-accent"><Mail className="h-3.5 w-3.5" /> Email</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-6 border-t border-border pt-8 sm:flex-row sm:items-end sm:justify-between">
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-foreground/40">
            © {new Date().getFullYear()} Studio Aurelis — Crafted with intent.
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-foreground/40">
            Operating worldwide · Remote first · Available Q4
          </p>
        </div>

        <div aria-hidden className="pointer-events-none mt-12 select-none overflow-hidden">
          <p className="font-display text-[18vw] leading-[0.85] text-foreground/[0.04] tracking-tighter">
            AURELIS
          </p>
        </div>
      </div>
    </footer>
  );
}
