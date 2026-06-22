import { Heart, Instagram, MessageCircle, Sparkles } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionLabel } from "@/components/SectionLabel";
import { InstagramEmbeds } from "./InstagramEmbeds";
import type { Project } from "@/lib/projects";

export function SocialShowcase({ project }: { project: Project }) {
  const instagramUrl = project.social?.instagramUrl?.trim();
  const posts = project.social?.posts ?? [];
  const embedUrls = posts.map((p) => p.url).filter((u): u is string => Boolean(u));

  return (
    <>
      {/* Services delivered */}
      <section className="container-x mx-auto mt-32 max-w-[1600px]">
        <Reveal>
          <SectionLabel index="01 /" label="Services delivered" />
          <h2 className="mt-6 font-display text-4xl leading-tight sm:text-5xl md:text-6xl">
            Building the brand,
            <span className="italic text-gradient-gold"> post by post.</span>
          </h2>
        </Reveal>
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {project.services.map((s, i) => (
            <Reveal key={s} delay={i * 60}>
              <div className="glass flex h-full flex-col gap-4 rounded-3xl p-7 hover-lift">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/25">
                  <Sparkles className="h-4 w-4" />
                </span>
                <h3 className="font-display text-xl leading-tight">{s}</h3>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Social showcase grid */}
      {posts.length > 0 && (
        <section className="container-x mx-auto mt-32 max-w-[1600px]">
          <Reveal>
            <SectionLabel index="02 /" label="Social showcase" />
            <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
              <h2 className="font-display text-4xl leading-tight sm:text-5xl md:text-6xl">
                The feed as a <span className="italic text-gradient-gold">storefront.</span>
              </h2>
              {instagramUrl && (
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 rounded-full bg-accent px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.2em] text-accent-foreground transition-all hover:shadow-[0_0_40px_-5px_var(--accent)]"
                >
                  <Instagram className="h-4 w-4" />
                  Visit Instagram
                </a>
              )}
            </div>
          </Reveal>

          {embedUrls.length > 0 ? (
            <InstagramEmbeds urls={embedUrls} />
          ) : (
            <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-3">
              {posts.map((post, i) => (
                <Reveal key={post.caption ?? i} delay={i * 50}>
                  <article className="group glass relative overflow-hidden rounded-3xl border-hairline transition-all duration-500 hover:border-accent/30 hover:shadow-[var(--shadow-glow)]">
                    <div className="relative aspect-square overflow-hidden">
                      {post.img ? (
                        <img
                          src={post.img}
                          alt={post.caption ?? "Social post"}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
                        />
                      ) : (
                        <div
                          aria-hidden
                          className="h-full w-full transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
                          style={{
                            background:
                              i % 2 === 0
                                ? "radial-gradient(120% 120% at 20% 10%, oklch(0.72 0.090 80 / 0.45), transparent 60%), var(--gradient-hero)"
                                : "radial-gradient(120% 120% at 80% 20%, oklch(0.62 0.080 150 / 0.40), transparent 60%), var(--gradient-hero)",
                          }}
                        />
                      )}
                      {post.tag && (
                        <span className="absolute left-3 top-3 rounded-full bg-background/60 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-foreground/85 backdrop-blur ring-1 ring-foreground/10">
                          {post.tag}
                        </span>
                      )}
                      {post.caption && (
                        <div className="absolute inset-0 flex items-end bg-gradient-to-t from-background/85 via-transparent to-transparent p-4">
                          <p className="font-display text-sm leading-snug text-foreground/90">{post.caption}</p>
                        </div>
                      )}
                    </div>
                    <div className="flex items-center gap-4 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/55">
                      <span className="inline-flex items-center gap-1.5"><Heart className="h-3.5 w-3.5" /> Like</span>
                      <span className="inline-flex items-center gap-1.5"><MessageCircle className="h-3.5 w-3.5" /> Comment</span>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Results */}
      {project.results.length > 0 && (
        <section className="container-x mx-auto mt-32 max-w-[1600px]">
          <Reveal>
            <SectionLabel index="03 /" label="Impact" />
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {project.results.map((r, i) => (
              <Reveal key={r} delay={i * 60}>
                <div className="glass h-full rounded-3xl p-7 hover-lift">
                  <h3 className="font-display text-2xl leading-tight">{r}</h3>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
