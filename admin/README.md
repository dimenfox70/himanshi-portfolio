# Portfolio CMS — Admin Panel

A secure admin dashboard for managing all portfolio content (projects, categories, testimonials, services, skills, leads, and homepage content) without editing code.

Built with **Next.js 15 · TypeScript · Tailwind CSS v4 · Supabase (Auth + Postgres + Storage) · React Hook Form · Zod**.

> This is a standalone app that lives in `admin/`. It does **not** affect the existing public portfolio site (TanStack Start) in the repo root. It manages content in Supabase; wiring the public site to read from Supabase is a follow-up phase (see below).

---

## 1. Create a Supabase project

1. Go to [supabase.com](https://supabase.com) → **New project**.
2. Once provisioned, open **Project Settings → API** and copy:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role** key → `SUPABASE_SERVICE_ROLE_KEY` (keep secret)

## 2. Run the database migrations

In the Supabase dashboard → **SQL Editor**, run these files **in order**:

1. `supabase/migrations/0001_init.sql` — tables, enums, triggers
2. `supabase/migrations/0002_rls.sql` — Row Level Security policies
3. `supabase/migrations/0003_storage.sql` — storage buckets + policies
4. `supabase/migrations/0004_seed.sql` — starter categories, services, skills, homepage content

(Or, with the Supabase CLI: `supabase db push`.)

## 3. Create your admin user

In Supabase → **Authentication → Users → Add user** → create a user with email + password
(check "Auto Confirm User"). Any authenticated user is treated as an admin.

> Email signups are intentionally not exposed in the app — admins are provisioned in Supabase.

## 4. Configure environment

```bash
cd admin
cp .env.example .env.local
# then fill in the values from step 1
```

## 5. Install & run

```bash
npm install
npm run dev
```

Open http://localhost:3001 → you'll be redirected to `/login`.

---

## What's included (Phase 1)

- **Auth**: email/password login, logout, session management, middleware-protected routes.
- **Dashboard**: stat cards (total / featured / published projects, testimonials, leads) + recent activity.
- **Projects**: full CRUD, search + type/status filters, pagination, draft/publish, featured toggle, SEO fields (meta title/description, OG image).
  - **Gallery**: drag & drop upload to Supabase Storage, preview, delete, reorder, featured thumbnail, per-image screen kind (homepage/collection/product/cart/mobile) for Shopify projects.
  - **Services Delivered**: multi-select linked to the Services catalog.
  - **Dynamic case study fields** per project type:
    - Shopify / Website / CRO → Features + Tech Stack
    - Social Media → Instagram URL, Brand info, Post URLs
    - Cinematography → Story, Highlights, Production, Equipment, Location
    - Branding → Logo, Colors, Typography, Applications
    - AI Product → Overview, Problem, Tech, Workflow
- **Categories / Services / Skills / Testimonials**: CRUD via a reusable manager (inline add/edit + delete).
- **Leads**: searchable/filterable table + CSV export + delete.
- **Settings**: Homepage Content Manager (Hero, Stats, About, CTA, Footer).

## Database schema

| Table | Purpose |
| --- | --- |
| `categories` | Project categories |
| `services` | Services catalog (drives homepage + "services delivered") |
| `projects` | Core project records (+ `case_study` jsonb, SEO, status, featured) |
| `project_images` | Gallery images (FK → projects) |
| `project_services` | Project ↔ services join |
| `testimonials` | Client testimonials |
| `skills` | Skills list |
| `contact_leads` | Public contact-form submissions |
| `homepage_content` | Editable homepage sections (section → jsonb) |
| `settings` | Misc key/value settings |

RLS: authenticated users have full access; anonymous users can read published content and insert leads (so the public site can read with the anon key).

---

## Follow-up phases (not yet built)

- **Wire the public TanStack site to Supabase** so the CMS drives the live site.
- **Media Library** (standalone browse/upload/delete across the `media` bucket).
- **AI Case Study Generator** (generate Challenge / Solution / Implementation / Outcome). Wire an LLM endpoint + a "Generate" button on the project form.
- **Project Analytics** (the `views` column exists; add charts + tracking).
- **Reorder via drag handles** (currently up/down buttons).
