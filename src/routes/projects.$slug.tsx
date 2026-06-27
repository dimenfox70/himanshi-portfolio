import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, Clock, ExternalLink, Instagram } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { STUDIO_NAME, WHATSAPP_URL } from "@/lib/site";
import { type Project } from "@/lib/projects";
import { getProjectDetail } from "@/lib/cms";
import { ShopifyCaseStudy } from "@/components/project/ShopifyCaseStudy";
import { SocialShowcase } from "@/components/project/SocialShowcase";
import { CinematographyShowcase } from "@/components/project/CinematographyShowcase";
import { BrandingShowcase } from "@/components/project/BrandingShowcase";
import { AiShowcase } from "@/components/project/AiShowcase";

export const Route = createFileRoute("/projects/$slug")({
  loader: async ({ params }) => {
    const detail = await getProjectDetail(params.slug);
    if (!detail) throw notFound();
    return detail;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const { project, seo } = loaderData;
    return {
      meta: [
        { title: seo.metaTitle ? `${seo.metaTitle}` : `${project.name} — ${STUDIO_NAME}` },
        { name: "description", content: seo.metaDescription },
        { property: "og:title", content: seo.metaTitle },
        { property: "og:description", content: seo.metaDescription },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `/projects/${project.slug}` },
        ...(seo.ogImage ? [{ property: "og:image" as const, content: seo.ogImage }] : []),
      ],
      links: [{ rel: "canonical", href: `/projects/${project.slug}` }],
    };
  },
  component: ProjectDetail,
});

/** The prominent link shown in the hero info card, by project kind. */
function getPrimaryLink(p: Project): { label: string; href: string; icon: "web" | "instagram" } | null {
  if (p.kind === "social" && p.social?.instagramUrl?.trim()) {
    return { label: "Instagram", href: p.social.instagramUrl, icon: "instagram" };
  }
  if (p.liveUrl && (p.kind === "shopify" || p.kind === "branding" || p.kind === "ai")) {
    return { label: "Live website", href: p.liveUrl, icon: "web" };
  }
  return null;
}

function ProjectBody({ project }: { project: Project }) {
  switch (project.kind) {
    case "social":
      return <SocialShowcase project={project} />;
    case "cinematography":
      return <CinematographyShowcase project={project} />;
    case "branding":
      return <BrandingShowcase project={project} />;
    case "ai":
      return <AiShowcase project={project} />;
    case "shopify":
    default:
      return <ShopifyCaseStudy project={project} />;
  }
}

function ProjectDetail() {
  const { project, prev, next } = Route.useLoaderData();
  const primary = getPrimaryLink(project);

  return (
    <div className="pb-24">
      {/* Hero (shared) */}
      <section className="relative overflow-hidden pt-32">
        <div aria-hidden className="absolute inset-0 -z-10" style={{ background: "var(--gradient-hero)" }} />
        <div className="container-x mx-auto max-w-[1600px]">
          <Reveal>
            <Link
              to="/work"
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-foreground/60 transition-colors hover:text-accent"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> All projects
            </Link>
          </Reveal>

          <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-accent/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-accent ring-1 ring-accent/25">
                  {project.industry}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/45">
                  {project.year}
                </span>
              </div>
              <h1 className="mt-6 font-display text-balance text-6xl leading-[0.95] sm:text-7xl md:text-[7vw]">
                {project.name}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground/75">{project.summary}</p>
            </Reveal>

            <Reveal className="lg:col-span-4 lg:col-start-9" delay={120}>
              <div className="glass rounded-3xl p-6">
                <dl className="space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/45">
                      {primary ? primary.label : "Category"}
                    </dt>
                    <dd>
                      {primary ? (
                        <a
                          href={primary.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-accent hover:underline"
                        >
                          Visit
                          {primary.icon === "instagram" ? (
                            <Instagram className="h-3 w-3" />
                          ) : (
                            <ExternalLink className="h-3 w-3" />
                          )}
                        </a>
                      ) : (
                        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-foreground/60">
                          {project.industry}
                        </span>
                      )}
                    </dd>
                  </div>
                  {project.client && (
                    <div className="flex items-center justify-between gap-4 border-t border-border/60 pt-4">
                      <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/45">Client</dt>
                      <dd className="font-display text-lg">{project.client}</dd>
                    </div>
                  )}
                  {project.duration && (
                    <div className="flex items-center justify-between gap-4 border-t border-border/60 pt-4">
                      <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/45">Duration</dt>
                      <dd className="inline-flex items-center gap-1.5 font-display text-lg">
                        <Clock className="h-3.5 w-3.5 text-accent" /> {project.duration}
                      </dd>
                    </div>
                  )}
                  {project.services.length > 0 && (
                  <div className="border-t border-border/60 pt-4">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/45">Services delivered</dt>
                    <dd className="mt-3 flex flex-wrap gap-1.5">
                      {project.services.map((s) => (
                        <span
                          key={s}
                          className="rounded-full border border-foreground/12 bg-foreground/[0.03] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-foreground/70"
                        >
                          {s}
                        </span>
                      ))}
                    </dd>
                  </div>
                  )}
                </dl>
              </div>
            </Reveal>
          </div>

          <Reveal className="mt-12" delay={80}>
            <div className="relative aspect-[16/9] overflow-hidden rounded-[2rem] border-hairline">
              <img
                src={project.cover ?? project.thumbnail}
                alt={project.name}
                className="h-full w-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Body (per-kind layout) */}
      <ProjectBody project={project} />

      {/* CTA (shared) */}
      <section className="container-x mx-auto mt-32 max-w-[1600px]">
        <Reveal>
          <div className="glass-strong relative overflow-hidden rounded-[2rem] p-10 text-center md:p-16">
            <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/15 blur-[110px]" />
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-accent">[ Your project next ]</p>
            <h2 className="mx-auto mt-5 max-w-3xl font-display text-balance text-4xl leading-tight sm:text-5xl md:text-6xl">
              Want results like <span className="italic text-gradient-gold">{project.name}?</span>
            </h2>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-10 inline-flex items-center gap-3 rounded-full bg-accent px-8 py-4 font-mono text-[11px] uppercase tracking-[0.22em] text-accent-foreground transition-all hover:shadow-[0_0_50px_-5px_var(--accent)]"
            >
              Start your project
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
            </a>
          </div>
        </Reveal>
      </section>

      {/* Next project navigation (shared) */}
      <section className="container-x mx-auto mt-24 max-w-[1600px]">
        <div className="grid gap-4 md:grid-cols-2">
          <ProjectNav direction="prev" project={prev} />
          <ProjectNav direction="next" project={next} />
        </div>
      </section>
    </div>
  );
}

function ProjectNav({
  direction,
  project,
}: {
  direction: "prev" | "next";
  project: { slug: string; name: string; industry: string; thumbnail: string };
}) {
  const isNext = direction === "next";
  return (
    <Link
      to="/projects/$slug"
      params={{ slug: project.slug }}
      className="group relative block overflow-hidden rounded-3xl border-hairline"
    >
      <div className="relative aspect-[21/9] overflow-hidden md:aspect-[16/7]">
        <img
          src={project.thumbnail}
          alt={project.name}
          loading="lazy"
          className="h-full w-full object-cover opacity-50 transition-all duration-[1200ms] ease-out group-hover:scale-[1.06] group-hover:opacity-70"
        />
        <div className="absolute inset-0 bg-background/40" />
        <div className={`absolute inset-0 flex flex-col justify-center gap-2 p-8 ${isNext ? "items-end text-right" : "items-start"}`}>
          <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-accent">
            {!isNext && <ArrowLeft className="h-3.5 w-3.5" />}
            {isNext ? "Next project" : "Previous project"}
            {isNext && <ArrowRight className="h-3.5 w-3.5" />}
          </span>
          <h3 className="font-display text-3xl leading-tight md:text-4xl">{project.name}</h3>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/55">{project.industry}</span>
        </div>
      </div>
    </Link>
  );
}
