-- =====================================================================
-- Portfolio CMS — initial schema
-- Run in the Supabase SQL editor (or via `supabase db push`).
-- =====================================================================

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------
-- Enums
-- ---------------------------------------------------------------------
do $$ begin
  create type project_type as enum (
    'shopify_development',
    'cro',
    'social_media_marketing',
    'branding',
    'cinematography',
    'ai_product',
    'automation',
    'website_development'
  );
exception when duplicate_object then null; end $$;

do $$ begin
  create type project_status as enum ('draft', 'published');
exception when duplicate_object then null; end $$;

-- ---------------------------------------------------------------------
-- updated_at trigger helper
-- ---------------------------------------------------------------------
create or replace function set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end; $$;

-- ---------------------------------------------------------------------
-- Categories
-- ---------------------------------------------------------------------
create table if not exists categories (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  slug        text not null unique,
  description text,
  sort_order  int not null default 0,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create trigger trg_categories_updated before update on categories
  for each row execute function set_updated_at();

-- ---------------------------------------------------------------------
-- Services (catalog) — drives both the homepage Services section
-- and the per-project "Services Delivered" multi-select.
-- ---------------------------------------------------------------------
create table if not exists services (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  description text,
  icon        text,
  sort_order  int not null default 0,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create trigger trg_services_updated before update on services
  for each row execute function set_updated_at();

-- ---------------------------------------------------------------------
-- Projects
-- ---------------------------------------------------------------------
create table if not exists projects (
  id                uuid primary key default gen_random_uuid(),
  title             text not null,
  slug              text not null unique,
  category_id       uuid references categories(id) on delete set null,
  industry          text,
  short_description text,
  full_description  text,
  website_url       text,
  project_type      project_type not null default 'shopify_development',
  status            project_status not null default 'draft',
  featured          boolean not null default false,
  sort_order        int not null default 0,
  views             int not null default 0,
  -- Type-specific case-study payload (see app types for shape per project_type)
  case_study        jsonb not null default '{}'::jsonb,
  -- SEO
  meta_title        text,
  meta_description  text,
  og_image_url      text,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);
create index if not exists idx_projects_status on projects(status);
create index if not exists idx_projects_type on projects(project_type);
create index if not exists idx_projects_featured on projects(featured);
create index if not exists idx_projects_category on projects(category_id);
create trigger trg_projects_updated before update on projects
  for each row execute function set_updated_at();

-- ---------------------------------------------------------------------
-- Project images (gallery)
-- ---------------------------------------------------------------------
create table if not exists project_images (
  id          uuid primary key default gen_random_uuid(),
  project_id  uuid not null references projects(id) on delete cascade,
  url         text not null,
  storage_path text,
  alt         text,
  -- e.g. homepage | collection | product | cart | mobile | gallery
  kind        text not null default 'gallery',
  is_featured boolean not null default false,
  sort_order  int not null default 0,
  created_at  timestamptz not null default now()
);
create index if not exists idx_project_images_project on project_images(project_id);

-- ---------------------------------------------------------------------
-- Project ↔ Services (many-to-many)
-- ---------------------------------------------------------------------
create table if not exists project_services (
  project_id  uuid not null references projects(id) on delete cascade,
  service_id  uuid not null references services(id) on delete cascade,
  primary key (project_id, service_id)
);

-- ---------------------------------------------------------------------
-- Testimonials
-- ---------------------------------------------------------------------
create table if not exists testimonials (
  id              uuid primary key default gen_random_uuid(),
  client_name     text not null,
  company         text,
  designation     text,
  review          text not null,
  profile_image_url text,
  rating          int not null default 5 check (rating between 1 and 5),
  featured        boolean not null default false,
  sort_order      int not null default 0,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);
create trigger trg_testimonials_updated before update on testimonials
  for each row execute function set_updated_at();

-- ---------------------------------------------------------------------
-- Skills
-- ---------------------------------------------------------------------
create table if not exists skills (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  category    text,
  level       int check (level between 0 and 100),
  sort_order  int not null default 0,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create trigger trg_skills_updated before update on skills
  for each row execute function set_updated_at();

-- ---------------------------------------------------------------------
-- Contact leads (public form submissions)
-- ---------------------------------------------------------------------
create table if not exists contact_leads (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  email       text not null,
  company     text,
  service     text,
  message     text,
  status      text not null default 'new',
  created_at  timestamptz not null default now()
);
create index if not exists idx_leads_created on contact_leads(created_at desc);

-- ---------------------------------------------------------------------
-- Homepage content (section -> jsonb)
-- sections: hero, stats, about, featured, cta, footer
-- ---------------------------------------------------------------------
create table if not exists homepage_content (
  section     text primary key,
  data        jsonb not null default '{}'::jsonb,
  updated_at  timestamptz not null default now()
);
create trigger trg_homepage_updated before update on homepage_content
  for each row execute function set_updated_at();

-- ---------------------------------------------------------------------
-- Settings (key -> jsonb)
-- ---------------------------------------------------------------------
create table if not exists settings (
  key         text primary key,
  value       jsonb not null default '{}'::jsonb,
  updated_at  timestamptz not null default now()
);
create trigger trg_settings_updated before update on settings
  for each row execute function set_updated_at();
