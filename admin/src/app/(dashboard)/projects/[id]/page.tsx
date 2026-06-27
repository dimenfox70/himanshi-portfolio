import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { ProjectForm } from "@/components/project-form";
import type { ProjectInput } from "@/lib/schemas";

export const dynamic = "force-dynamic";

export default async function EditProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();

  const [{ data: project }, { data: categories }, { data: services }, { data: images }, { data: projServices }] =
    await Promise.all([
      supabase.from("projects").select("*").eq("id", id).single(),
      supabase.from("categories").select("*").order("sort_order"),
      supabase.from("services").select("*").order("sort_order"),
      supabase.from("project_images").select("*").eq("project_id", id).order("sort_order"),
      supabase.from("project_services").select("service_id").eq("project_id", id),
    ]);

  if (!project) notFound();

  const defaults: Partial<ProjectInput> & { id: string } = {
    id: project.id,
    title: project.title,
    slug: project.slug,
    category_id: project.category_id,
    industry: project.industry ?? "",
    client_name: project.client_name ?? "",
    duration: project.duration ?? "",
    short_description: project.short_description ?? "",
    full_description: project.full_description ?? "",
    website_url: project.website_url ?? "",
    project_type: project.project_type,
    status: project.status,
    featured: project.featured,
    meta_title: project.meta_title ?? "",
    meta_description: project.meta_description ?? "",
    og_image_url: project.og_image_url ?? "",
    case_study: project.case_study ?? {},
    service_ids: (projServices ?? []).map((s) => s.service_id),
  };

  return (
    <div className="space-y-6">
      <Link href="/projects" className="inline-flex items-center gap-2 text-sm text-[var(--color-muted)] hover:text-[var(--color-foreground)]">
        <ArrowLeft className="size-4" /> Back to projects
      </Link>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold tracking-tight">{project.title}</h1>
      </div>
      <ProjectForm
        categories={categories ?? []}
        services={services ?? []}
        defaults={defaults}
        images={images ?? []}
      />
    </div>
  );
}
