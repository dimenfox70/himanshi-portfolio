import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Instagram, Linkedin, Mail, MessageCircle } from "lucide-react";
import { EMAIL, SOCIAL, STUDIO_NAME, WHATSAPP_NUMBER, WHATSAPP_URL } from "@/lib/site";

const services = [
  "Shopify Development",
  "Conversion Optimization",
  "Custom Development",
  "API Integrations",
  "Store Migration",
  "Automation",
];

const industries = ["Fashion", "Beauty", "FMCG", "Packaged Goods", "Jewelry", "Lifestyle"];

export function Footer() {
  return (
    <footer className="relative border-t border-border/60 bg-background">
      <div className="container-x mx-auto max-w-[1600px] py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-foreground/50">
              [ Let's build ]
            </p>
            <h2 className="mt-4 font-display text-balance text-5xl leading-[0.95] sm:text-6xl md:text-7xl">
              Building Shopify stores,<br />
              <span className="text-gradient-gold italic">optimizing conversions,</span><br />
              scaling brands.
            </h2>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-10 inline-flex items-center gap-3 rounded-full border border-accent/40 bg-accent/10 px-6 py-3.5 font-mono text-xs uppercase tracking-[0.22em] text-foreground transition-all hover:bg-accent hover:text-accent-foreground"
            >
              Start a project
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
            </a>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-foreground/40">Services</p>
              <ul className="mt-4 space-y-2.5 text-sm text-foreground/75">
                {services.map((s) => (
                  <li key={s}>
                    <Link to="/" hash="services" className="hover:text-accent">{s}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-foreground/40">Industries</p>
              <ul className="mt-4 space-y-2.5 text-sm text-foreground/75">
                {industries.map((name) => (
                  <li key={name}>
                    <Link to="/" hash="industries" className="hover:text-accent">{name}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-foreground/40">Connect</p>
              <ul className="mt-4 space-y-2.5 text-sm text-foreground/75">
                <li><a href={SOCIAL.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-accent"><Linkedin className="h-3.5 w-3.5" /> LinkedIn</a></li>
                <li><a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-accent"><Instagram className="h-3.5 w-3.5" /> Instagram</a></li>
                <li><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-accent"><MessageCircle className="h-3.5 w-3.5" /> WhatsApp</a></li>
                <li>
                  {EMAIL ? (
                    <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-2 hover:text-accent"><Mail className="h-3.5 w-3.5" /> Email</a>
                  ) : (
                    <Link to="/contact" className="inline-flex items-center gap-2 hover:text-accent"><Mail className="h-3.5 w-3.5" /> Email</Link>
                  )}
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-6 border-t border-border pt-8 sm:flex-row sm:items-end sm:justify-between">
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-foreground/40">
            © {new Date().getFullYear()} {STUDIO_NAME} — Crafted with intent.
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[10px] uppercase tracking-[0.25em] text-foreground/40 transition-colors hover:text-accent"
          >
            WhatsApp · {WHATSAPP_NUMBER}
          </a>
        </div>

        <div aria-hidden className="pointer-events-none mt-12 select-none overflow-hidden">
          <p className="font-display text-[18vw] leading-[0.85] text-foreground/[0.04] tracking-tighter">
            GROWTH
          </p>
        </div>
      </div>
    </footer>
  );
}
