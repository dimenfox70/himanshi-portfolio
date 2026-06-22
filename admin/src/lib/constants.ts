export const PROJECT_TYPES = [
  { value: "shopify_development", label: "Shopify Development" },
  { value: "cro", label: "CRO" },
  { value: "social_media_marketing", label: "Social Media Marketing" },
  { value: "branding", label: "Branding" },
  { value: "cinematography", label: "Cinematography" },
  { value: "ai_product", label: "AI Product" },
  { value: "automation", label: "Automation" },
  { value: "website_development", label: "Website Development" },
] as const;

export type ProjectTypeValue = (typeof PROJECT_TYPES)[number]["value"];

export const PROJECT_TYPE_LABEL: Record<string, string> = Object.fromEntries(
  PROJECT_TYPES.map((t) => [t.value, t.label]),
);

/** Screen categories used by the Shopify case-study gallery. */
export const SHOPIFY_IMAGE_KINDS = [
  "homepage",
  "collection",
  "product",
  "cart",
  "mobile",
  "gallery",
] as const;

export const PROJECT_BUCKET =
  process.env.NEXT_PUBLIC_SUPABASE_PROJECT_BUCKET ?? "project-images";
export const MEDIA_BUCKET = process.env.NEXT_PUBLIC_SUPABASE_MEDIA_BUCKET ?? "media";

export const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: "LayoutDashboard" },
  { href: "/projects", label: "Projects", icon: "FolderKanban" },
  { href: "/categories", label: "Categories", icon: "Tags" },
  { href: "/testimonials", label: "Testimonials", icon: "Quote" },
  { href: "/services", label: "Services", icon: "Wrench" },
  { href: "/skills", label: "Skills", icon: "Sparkles" },
  { href: "/leads", label: "Leads", icon: "Inbox" },
  { href: "/settings", label: "Settings", icon: "Settings" },
] as const;
