import { cmsEnabled, supabase } from "./supabase";
import {
  projects as staticProjects,
  getProject as getStaticProject,
  getAdjacentProjects as getStaticAdjacent,
  type Project,
  type ProjectKind,
  type GalleryShot,
} from "./projects";

/* ------------------------------------------------------------------ *
 * Public content shapes consumed by the home-page sections
 * ------------------------------------------------------------------ */
export type HeroContent = {
  badge?: string;
  intro?: string;
  stats: { num: string; label: string }[];
};
export type ServiceItem = { t: string; d: string; icon?: string };
export type TestimonialItem = { q: string; a: string; r: string };
export type SkillItem = { name: string; level?: number; category?: string };

export type HomeData = {
  hero: HeroContent;
  projects: Project[];
  testimonials: TestimonialItem[];
  services: ServiceItem[];
  skills: SkillItem[];
};

/* ------------------------------------------------------------------ *
 * Placeholder used when a CMS record has no image yet
 * ------------------------------------------------------------------ */
export const PLACEHOLDER_IMG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='800'>
      <defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
      <stop offset='0' stop-color='#1c1c1c'/><stop offset='1' stop-color='#2a2a26'/></linearGradient></defs>
      <rect width='1200' height='800' fill='url(#g)'/>
      <text x='50%' y='50%' fill='#8a8a82' font-family='monospace' font-size='34'
       text-anchor='middle' dominant-baseline='middle'>Image coming soon</text></svg>`,
  );

/* ------------------------------------------------------------------ *
 * Mapping helpers (Supabase rows -> existing Project shape)
 * ------------------------------------------------------------------ */
const KIND_BY_TYPE: Record<string, ProjectKind> = {
  shopify_development: "shopify",
  cro: "shopify",
  website_development: "shopify",
  automation: "shopify",
  social_media_marketing: "social",
  cinematography: "cinematography",
  branding: "branding",
  ai_product: "ai",
};

const titleCase = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

type TitleDesc = { title: string; desc: string };

type DbProject = {
  title: string;
  slug: string;
  industry: string | null;
  client_name: string | null;
  duration: string | null;
  short_description: string | null;
  full_description: string | null;
  website_url: string | null;
  project_type: string;
  featured: boolean;
  og_image_url: string | null;
  created_at: string;
  case_study: Record<string, any> | null;
  categories?: { name: string } | null;
  project_images?: {
    url: string;
    alt: string | null;
    kind: string;
    is_featured: boolean;
    sort_order: number;
  }[];
  project_services?: { services: { name: string } | null }[];
};

/**
 * Maps a Supabase project row into the public `Project` shape.
 * Every case-study field is read straight from the CMS — there is no
 * hardcoded fallback content. Empty fields simply render nothing.
 */
function mapProject(row: DbProject): Project {
  const kind = KIND_BY_TYPE[row.project_type] ?? "shopify";
  const cs = row.case_study ?? {};

  const images = [...(row.project_images ?? [])].sort((a, b) => a.sort_order - b.sort_order);
  const gallery: GalleryShot[] = images.map((img) => ({
    label: img.alt?.trim() || titleCase(img.kind || "gallery"),
    img: img.url,
  }));
  const featuredImg = images.find((i) => i.is_featured)?.url ?? images[0]?.url;
  const thumbnail = featuredImg ?? row.og_image_url ?? PLACEHOLDER_IMG;

  const services = (row.project_services ?? [])
    .map((ps) => ps.services?.name)
    .filter((n): n is string => Boolean(n));

  const year = row.created_at ? String(new Date(row.created_at).getFullYear()) : "";

  // Common, fully CMS-managed case-study fields
  const solution: TitleDesc[] = (cs.solution ?? []).map((s: any) => ({
    title: s.title ?? "",
    desc: s.desc ?? "",
  }));
  const outcomes: TitleDesc[] = (cs.outcomes ?? []).map((o: any) => ({
    title: o.title ?? "",
    desc: o.desc ?? "",
  }));
  const results: string[] = cs.results ?? [];
  const features: string[] = cs.features ?? [];
  const tech: string[] = cs.tech_stack ?? [];

  const base: Project = {
    slug: row.slug,
    name: row.title,
    industry: row.industry || row.categories?.name || "",
    client: row.client_name || undefined,
    year,
    summary: row.short_description || row.full_description || "",
    thumbnail,
    cover: featuredImg ?? undefined,
    featured: row.featured,
    liveUrl: row.website_url || undefined,
    duration: row.duration || "",
    kind,
    services,
    highlights: services,
    results,
    challenge: cs.challenge || undefined,
    solution,
    gallery,
    features,
    tech,
    outcomes,
  };

  switch (kind) {
    case "social":
      return {
        ...base,
        social: {
          instagramUrl: cs.instagram_url || "",
          posts: (cs.post_urls ?? []).map((url: string) => ({ url })),
        },
      };
    case "cinematography":
      return {
        ...base,
        cinematography: {
          highlightCards: (cs.highlights ?? []).map((h: any) => ({ title: h.title, desc: h.desc })),
          story: (cs.story ?? []).map((s: any) => ({ label: s.label, body: s.body })),
        },
      };
    case "branding":
      return {
        ...base,
        branding: {
          deliverables: (cs.applications ?? []).map((a: string) => ({ title: a })),
          gallery,
        },
      };
    case "ai":
      return {
        ...base,
        ai: {
          features: (cs.features ?? []).map((s: string) => ({ title: s })),
          tech: cs.ai_tech ?? [],
        },
      };
    case "shopify":
    default:
      return base;
  }
}

const PROJECT_SELECT =
  "title, slug, industry, client_name, duration, short_description, full_description, website_url, project_type, featured, og_image_url, meta_title, meta_description, created_at, case_study, categories(name), project_images(url, alt, kind, is_featured, sort_order), project_services(services(name))";

/* ------------------------------------------------------------------ *
 * Project fetchers
 *
 * When the CMS is configured every project (and all of its case-study
 * fields) comes straight from Supabase — there is no hardcoded fallback
 * content. The static dataset is only used as a demo when the CMS is not
 * configured at all (no env vars).
 * ------------------------------------------------------------------ */
export async function getProjects(): Promise<Project[]> {
  if (!cmsEnabled || !supabase) return staticProjects;
  try {
    const { data, error } = await supabase
      .from("projects")
      .select(PROJECT_SELECT)
      .eq("status", "published")
      .order("featured", { ascending: false })
      .order("created_at", { ascending: false });
    if (error || !data) return [];
    return (data as unknown as DbProject[]).map(mapProject);
  } catch {
    return [];
  }
}

export type ProjectDetail = {
  project: Project;
  prev: Project;
  next: Project;
  seo: { metaTitle: string; metaDescription: string; ogImage?: string };
};

export async function getProjectDetail(slug: string): Promise<ProjectDetail | null> {
  // Demo lookup only when the CMS isn't configured at all.
  if (!cmsEnabled || !supabase) {
    const stat = getStaticProject(slug);
    if (!stat) return null;
    const { prev, next } = getStaticAdjacent(slug);
    return { project: stat, prev, next, seo: buildSeo(stat) };
  }
  const list = await getProjects();
  const i = list.findIndex((p) => p.slug === slug);
  if (i === -1) return null;
  const project = list[i];
  const prev = list[(i - 1 + list.length) % list.length];
  const next = list[(i + 1) % list.length];
  return { project, prev, next, seo: buildSeo(project) };
}

function buildSeo(p: Project) {
  return {
    metaTitle: `${p.name} — ${p.industry} Case Study`,
    metaDescription: p.summary,
    ogImage: p.cover ?? p.thumbnail,
  };
}

/* ------------------------------------------------------------------ *
 * Testimonials / Services / Skills / Hero
 * ------------------------------------------------------------------ */
export async function getTestimonials(): Promise<TestimonialItem[]> {
  if (!cmsEnabled || !supabase) return STATIC_TESTIMONIALS;
  try {
    const { data, error } = await supabase
      .from("testimonials")
      .select("client_name, company, designation, review")
      .eq("featured", true)
      .order("sort_order", { ascending: true });
    if (error || !data) return [];
    return data.map((t) => ({
      q: t.review,
      a: t.client_name + (t.designation ? `, ${t.designation}` : ""),
      r: t.company ?? "",
    }));
  } catch {
    return [];
  }
}

export async function getServices(): Promise<ServiceItem[]> {
  if (!cmsEnabled || !supabase) return [];
  try {
    const { data, error } = await supabase
      .from("services")
      .select("name, description, icon")
      .order("sort_order", { ascending: true });
    if (error || !data || data.length === 0) return [];
    return data.map((s) => ({ t: s.name, d: s.description ?? "", icon: s.icon ?? undefined }));
  } catch {
    return [];
  }
}

export async function getSkills(): Promise<SkillItem[]> {
  if (!cmsEnabled || !supabase) return [];
  try {
    const { data, error } = await supabase
      .from("skills")
      .select("name, level, category")
      .order("sort_order", { ascending: true });
    if (error || !data) return [];
    return data.map((s) => ({ name: s.name, level: s.level ?? undefined, category: s.category ?? undefined }));
  } catch {
    return [];
  }
}

const STATIC_HERO: HeroContent = {
  badge: "Available for New Projects",
  intro:
    "I help D2C brands build, optimize, and scale Shopify stores through custom development, CRO, sales funnels, automation, and API integrations. Every solution is designed to improve customer experience and drive measurable revenue growth.",
  stats: [
    { num: "50+", label: "Projects Delivered" },
    { num: "10+", label: "Industries Served" },
    { num: "100%", label: "Custom Solutions" },
    { num: "24/7", label: "Growth Focused" },
  ],
};

const STATIC_TESTIMONIALS: TestimonialItem[] = [
  { q: "The most considered Shopify partner we've worked with. Every detail of the store felt premeditated.", a: "Brand Founder", r: "D2C Beauty Brand" },
  { q: "Rebuilt our store in weeks and our conversion rate has never looked better.", a: "Head of Ecommerce", r: "Fashion & Apparel Brand" },
  { q: "Made our brand feel premium and the sales followed. Truly growth-focused work.", a: "Marketing Director", r: "Packaged Foods Brand" },
];

export async function getHero(): Promise<HeroContent> {
  if (!cmsEnabled || !supabase) return STATIC_HERO;
  try {
    const { data, error } = await supabase
      .from("homepage_content")
      .select("section, data")
      .in("section", ["hero", "stats"]);
    if (error || !data) return STATIC_HERO;
    const hero = data.find((d) => d.section === "hero")?.data ?? {};
    const stats = data.find((d) => d.section === "stats")?.data ?? {};
    return {
      badge: hero.badge || STATIC_HERO.badge,
      intro: hero.intro || hero.headline || STATIC_HERO.intro,
      stats: Array.isArray(stats.items) && stats.items.length ? stats.items : STATIC_HERO.stats,
    };
  } catch {
    return STATIC_HERO;
  }
}

/* ------------------------------------------------------------------ *
 * Composite home loader
 * ------------------------------------------------------------------ */
export async function loadHomeData(): Promise<HomeData> {
  const [hero, projects, testimonials, services, skills] = await Promise.all([
    getHero(),
    getProjects(),
    getTestimonials(),
    getServices(),
    getSkills(),
  ]);
  return { hero, projects, testimonials, services, skills };
}

/* ------------------------------------------------------------------ *
 * Contact form -> contact_leads
 * ------------------------------------------------------------------ */
export type LeadInput = {
  name: string;
  email: string;
  company?: string;
  service?: string;
  message?: string;
};

export async function submitLead(input: LeadInput): Promise<{ ok: boolean; error?: string }> {
  if (!cmsEnabled || !supabase) {
    return { ok: false, error: "CMS not configured" };
  }
  try {
    const { error } = await supabase.from("contact_leads").insert({
      name: input.name,
      email: input.email,
      company: input.company || null,
      service: input.service || null,
      message: input.message || null,
    });
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Submission failed" };
  }
}
