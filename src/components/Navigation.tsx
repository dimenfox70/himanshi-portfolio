import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { STUDIO_NAME, WHATSAPP_URL } from "@/lib/site";

const links = [
  { to: "/", hash: "projects", label: "Shopify" },
  { to: "/", label: "CRO" },
  { to: "/", hash: "services", label: "Integrations" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "py-3" : "py-5",
      )}
    >
      <div
        className={cn(
          "container-x mx-auto flex max-w-[1600px] items-center justify-between rounded-full px-5 py-2.5 transition-all duration-500",
          scrolled ? "glass-strong shadow-[0_10px_40px_-20px_rgba(0,0,0,0.8)]" : "",
        )}
      >
        <Link to="/" className="flex items-center gap-2.5 group" aria-label="Studio home">
          <span className="relative grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-accent to-primary text-background font-display text-base">
            G
            <span className="absolute inset-0 rounded-full ring-1 ring-accent/40 animate-pulse-glow" />
          </span>
          <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.22em] text-foreground/80">
            {STUDIO_NAME}
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.label}
              to={l.to}
              hash={"hash" in l ? l.hash : undefined}
              className="group relative rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground/70 transition-colors hover:text-foreground"
              activeProps={{ className: "text-foreground" }}
              activeOptions={{ exact: l.to === "/" }}
            >
              <span className="relative z-10">{l.label}</span>
              <span className="absolute inset-0 rounded-full bg-foreground/5 opacity-0 transition-opacity group-hover:opacity-100" />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-accent-foreground transition-all hover:shadow-[0_0_30px_-5px_var(--accent)]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent-foreground animate-blink" />
            Start a project
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden grid h-10 w-10 place-items-center rounded-full glass-strong"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden container-x mx-auto mt-2 max-w-[1600px]">
          <div className="glass-strong rounded-3xl p-4 flex flex-col gap-1 animate-fade-up">
            {links.map((l) => (
              <Link
                key={l.label}
                to={l.to}
                hash={"hash" in l ? l.hash : undefined}
                className="rounded-2xl px-4 py-3 font-display text-2xl text-foreground/80 hover:bg-foreground/5 hover:text-foreground"
                activeProps={{ className: "text-accent" }}
                activeOptions={{ exact: l.to === "/" }}
              >
                {l.label}
              </Link>
            ))}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 rounded-2xl bg-accent px-4 py-3 font-mono text-xs uppercase tracking-[0.2em] text-accent-foreground"
            >
              Start a project
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
