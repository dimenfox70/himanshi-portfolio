import type { ProjectTypeValue } from "./constants";

export type ProjectStatus = "draft" | "published";

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface Service {
  id: string;
  name: string;
  description: string | null;
  icon: string | null;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface ProjectImage {
  id: string;
  project_id: string;
  url: string;
  storage_path: string | null;
  alt: string | null;
  kind: string;
  is_featured: boolean;
  sort_order: number;
  created_at: string;
}

/** Shape of the per-type `case_study` jsonb. All fields optional. */
export interface CaseStudy {
  // common (every project type)
  challenge?: string;
  solution?: { title: string; desc?: string }[];
  results?: string[];
  outcomes?: { title: string; desc?: string }[];
  // shopify / website
  features?: string[];
  tech_stack?: string[];
  // social
  instagram_url?: string;
  brand_info?: string;
  post_urls?: string[];
  // cinematography
  story?: { label: string; body: string }[];
  highlights?: { title: string; desc?: string }[];
  production?: string;
  equipment?: string[];
  location?: string;
  // branding
  logo_url?: string;
  colors?: string[];
  typography?: string;
  applications?: string[];
  // ai
  overview?: string;
  problem?: string;
  ai_tech?: string[];
  workflow?: string;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  category_id: string | null;
  industry: string | null;
  short_description: string | null;
  full_description: string | null;
  website_url: string | null;
  project_type: ProjectTypeValue;
  status: ProjectStatus;
  featured: boolean;
  sort_order: number;
  views: number;
  case_study: CaseStudy;
  meta_title: string | null;
  meta_description: string | null;
  og_image_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface ProjectWithRelations extends Project {
  category?: Category | null;
  images?: ProjectImage[];
  services?: Service[];
}

export interface Testimonial {
  id: string;
  client_name: string;
  company: string | null;
  designation: string | null;
  review: string;
  profile_image_url: string | null;
  rating: number;
  featured: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface Skill {
  id: string;
  name: string;
  category: string | null;
  level: number | null;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface ContactLead {
  id: string;
  name: string;
  email: string;
  company: string | null;
  service: string | null;
  message: string | null;
  status: string;
  created_at: string;
}
