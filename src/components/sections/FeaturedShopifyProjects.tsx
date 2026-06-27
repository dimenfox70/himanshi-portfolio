import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";
import { SectionLabel } from "../SectionLabel";
import { Reveal } from "../Reveal";
import { projects as staticProjects, type Project } from "@/lib/projects";

function IndustryBadge({ industry }: { industry: string }) {
  return (
    <span className="rounded-full bg-background/60 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/80 backdrop-blur ring-1 ring-foreground/10">
      {industry}
    </span>
  );
}

function Chip({ label }: { label: string }) {
  return (
    <span className="rounded-full border border-foreground/12 bg-foreground/[0.03] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-foreground/65">
      {label}
    </span>
  );
}

function ResultBadge({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-accent ring-1 ring-accent/25">
      <Check className="h-3 w-3" />
      {label}
    </span>
  );
}

function ViewCaseStudy({ large = false }: { large?: boolean }) {
  return (
    <span
      className={
        "inline-flex items-center gap-2 font-mono uppercase tracking-[0.2em] text-accent transition-all duration-500 translate-y-1 opacity-70 group-hover:translate-y-0 group-hover:opacity-100 " +
        (large ? "text-xs" : "text-[11px]")
      }
    >
      View Case Study
      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:rotate-45" />
    </span>
  );
}

function ProjectCard({ p }: { p: Project }) {
  return (
    <Link
      to="/projects/$slug"
      params={{ slug: p.slug }}
      className="group relative block focus:outline-none"
    >
      <article className="glass relative flex h-full flex-col overflow-hidden rounded-3xl border-hairline transition-all duration-500 group-hover:-translate-y-1.5 group-hover:border-accent/30 group-hover:shadow-[var(--shadow-glow)]">
        <div className="relative aspect-[16/11] overflow-hidden">
          <img
            src={p.thumbnail}
            alt={p.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.07]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/15 to-transparent opacity-85" />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{ background: "radial-gradient(520px circle at 50% 0%, oklch(0.72 0.090 80 / 0.20), transparent 70%)" }}
          />
          <div className="absolute left-4 top-4 flex items-center gap-2">
            <IndustryBadge industry={p.industry} />
          </div>
          <span className="absolute right-4 top-4 font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/70">
            {p.year}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <h3 className="font-display text-2xl leading-tight md:text-3xl">{p.name}</h3>
          <p className="mt-2 text-sm leading-relaxed text-foreground/65">{p.summary}</p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {p.highlights.slice(0, 3).map((h) => (
              <Chip key={h} label={h} />
            ))}
          </div>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {p.results.slice(0, 3).map((r) => (
              <ResultBadge key={r} label={r} />
            ))}
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-border/60 pt-4">
            <ViewCaseStudy />
            <span className="grid h-9 w-9 place-items-center rounded-full bg-accent/10 text-accent ring-1 ring-accent/25 transition-all duration-500 group-hover:bg-accent group-hover:text-accent-foreground">
              <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" />
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}

function FeaturedCard({ p }: { p: Project }) {
  return (
    <Link
      to="/projects/$slug"
      params={{ slug: p.slug }}
      className="group relative block focus:outline-none"
    >
      <article className="glass relative grid overflow-hidden rounded-[2rem] border-hairline transition-all duration-500 group-hover:border-accent/30 group-hover:shadow-[var(--shadow-glow)] lg:grid-cols-2">
        <div className="relative aspect-[16/11] overflow-hidden lg:aspect-auto lg:min-h-[26rem]">
          <img
            src={p.thumbnail}
            alt={p.name}
            className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/10 to-transparent lg:bg-gradient-to-r" />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{ background: "radial-gradient(700px circle at 30% 40%, oklch(0.72 0.090 80 / 0.20), transparent 70%)" }}
          />
          <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-accent-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-foreground animate-blink" />
            Featured Project
          </span>
        </div>

        <div className="flex flex-col justify-center gap-5 p-8 md:p-12">
          <div className="flex flex-wrap items-center gap-3">
            <IndustryBadge industry={p.industry} />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/45">
              {p.year} · {p.duration}
            </span>
          </div>

          <h3 className="font-display text-balance text-4xl leading-[1.02] md:text-6xl">{p.name}</h3>
          <p className="max-w-xl text-lg leading-relaxed text-foreground/75">{p.summary}</p>

          <div className="flex flex-wrap gap-1.5">
            {p.highlights.map((h) => (
              <Chip key={h} label={h} />
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {p.results.map((r) => (
              <ResultBadge key={r} label={r} />
            ))}
          </div>

          <div className="mt-2 flex items-center gap-4">
            <span className="inline-flex items-center gap-3 rounded-full bg-accent px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.2em] text-accent-foreground transition-all duration-500 group-hover:shadow-[0_0_40px_-5px_var(--accent)]">
              View Case Study
              <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" />
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}

export function FeaturedShopifyProjects({ projects }: { projects?: Project[] }) {
  const list = projects?.length ? projects : staticProjects;
  if (list.length === 0) return null;
  const featured = list.find((p) => p.featured) ?? list[0];
  const rest = list.filter((p) => p.slug !== featured.slug);

  return (
    <section id="projects" className="relative py-32 border-t border-border/60">
      <div className="container-x mx-auto max-w-[1600px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <SectionLabel index="03 /" label="Featured Shopify Projects" />
            <h2 className="mt-6 font-display text-balance text-5xl leading-[0.95] sm:text-6xl md:text-7xl">
              Stores built to
              <span className="italic text-gradient-gold"> sell, </span>
              engineered to <span className="italic text-gradient-olive">scale.</span>
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <Link
              to="/work"
              className="group inline-flex items-center gap-3 rounded-full border border-foreground/15 px-5 py-3 font-mono text-[11px] uppercase tracking-[0.22em] transition-colors hover:border-accent hover:text-accent"
            >
              View all projects
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:rotate-45" />
            </Link>
          </Reveal>
        </div>

        <Reveal className="mt-12">
          <FeaturedCard p={featured} />
        </Reveal>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((p, i) => (
            <Reveal key={p.slug} delay={i * 60}>
              <ProjectCard p={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
