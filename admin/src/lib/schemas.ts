import { z } from "zod";

const strArray = z.array(z.string()).optional();
const titleDescArray = z
  .array(z.object({ title: z.string(), desc: z.string().optional() }))
  .optional();

export const caseStudySchema = z.object({
  // Common case-study sections (editable for every project type)
  challenge: z.string().optional(),
  solution: titleDescArray,
  results: strArray,
  outcomes: titleDescArray,
  features: strArray,
  tech_stack: strArray,
  instagram_url: z.string().url().or(z.literal("")).optional(),
  brand_info: z.string().optional(),
  post_urls: strArray,
  story: z.array(z.object({ label: z.string(), body: z.string() })).optional(),
  highlights: z
    .array(z.object({ title: z.string(), desc: z.string().optional() }))
    .optional(),
  production: z.string().optional(),
  equipment: strArray,
  location: z.string().optional(),
  logo_url: z.string().optional(),
  colors: strArray,
  typography: z.string().optional(),
  applications: strArray,
  overview: z.string().optional(),
  problem: z.string().optional(),
  ai_tech: strArray,
  workflow: z.string().optional(),
});

export const projectSchema = z.object({
  id: z.string().uuid().optional(),
  title: z.string().min(2, "Title is required"),
  slug: z.string().min(1, "Slug is required"),
  category_id: z.preprocess(
    (v) => (v === "" || v == null ? null : v),
    z.string().uuid().nullable(),
  ),
  industry: z.string().optional().default(""),
  client_name: z.string().optional().default(""),
  duration: z.string().optional().default(""),
  short_description: z.string().optional().default(""),
  full_description: z.string().optional().default(""),
  website_url: z.string().url("Must be a valid URL").or(z.literal("")).optional(),
  project_type: z.enum([
    "shopify_development",
    "cro",
    "social_media_marketing",
    "branding",
    "cinematography",
    "ai_product",
    "automation",
    "website_development",
  ]),
  status: z.enum(["draft", "published"]).default("draft"),
  featured: z.boolean().default(false),
  meta_title: z.string().optional().default(""),
  meta_description: z.string().optional().default(""),
  og_image_url: z.string().optional().default(""),
  service_ids: z.array(z.string().uuid()).optional().default([]),
  case_study: caseStudySchema.optional().default({}),
});

export type ProjectInput = z.infer<typeof projectSchema>;

export const categorySchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().min(1),
  slug: z.string().min(1),
  description: z.string().optional().default(""),
  sort_order: z.coerce.number().int().default(0),
});

export const testimonialSchema = z.object({
  id: z.string().uuid().optional(),
  client_name: z.string().min(1),
  company: z.string().optional().default(""),
  designation: z.string().optional().default(""),
  review: z.string().min(1),
  profile_image_url: z.string().optional().default(""),
  rating: z.coerce.number().int().min(1).max(5).default(5),
  featured: z.boolean().default(false),
  sort_order: z.coerce.number().int().default(0),
});

export const skillSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().min(1),
  category: z.string().optional().default(""),
  level: z.coerce.number().int().min(0).max(100).optional(),
  sort_order: z.coerce.number().int().default(0),
});

export const serviceSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().min(1),
  description: z.string().optional().default(""),
  icon: z.string().optional().default(""),
  sort_order: z.coerce.number().int().default(0),
});
