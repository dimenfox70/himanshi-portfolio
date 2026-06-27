"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { projectSchema, type ProjectInput } from "@/lib/schemas";
import { PROJECT_BUCKET } from "@/lib/constants";

export async function upsertProject(
  input: ProjectInput,
): Promise<{ id?: string; error?: string }> {
  const parsed = projectSchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid data" };
  }
  const { id, service_ids, ...data } = parsed.data;

  const supabase = await createClient();

  const row = {
    title: data.title,
    slug: data.slug,
    category_id: data.category_id ?? null,
    industry: data.industry || null,
    client_name: data.client_name || null,
    duration: data.duration || null,
    short_description: data.short_description || null,
    full_description: data.full_description || null,
    website_url: data.website_url || null,
    project_type: data.project_type,
    status: data.status,
    featured: data.featured,
    meta_title: data.meta_title || null,
    meta_description: data.meta_description || null,
    og_image_url: data.og_image_url || null,
    case_study: data.case_study ?? {},
  };

  let projectId = id;

  if (id) {
    const { error } = await supabase.from("projects").update(row).eq("id", id);
    if (error) return { error: error.message };
  } else {
    const { data: created, error } = await supabase
      .from("projects")
      .insert(row)
      .select("id")
      .single();
    if (error) return { error: error.message };
    projectId = created.id;
  }

  // Sync project ↔ services
  if (projectId) {
    await supabase.from("project_services").delete().eq("project_id", projectId);
    if (service_ids.length) {
      await supabase
        .from("project_services")
        .insert(service_ids.map((service_id) => ({ project_id: projectId!, service_id })));
    }
  }

  revalidatePath("/projects");
  revalidatePath("/dashboard");
  return { id: projectId };
}

export async function deleteProject(id: string): Promise<{ error?: string }> {
  const supabase = await createClient();

  // Remove stored gallery files first
  const { data: images } = await supabase
    .from("project_images")
    .select("storage_path")
    .eq("project_id", id);
  const paths = (images ?? []).map((i) => i.storage_path).filter(Boolean) as string[];
  if (paths.length) await supabase.storage.from(PROJECT_BUCKET).remove(paths);

  const { error } = await supabase.from("projects").delete().eq("id", id);
  if (error) return { error: error.message };

  revalidatePath("/projects");
  revalidatePath("/dashboard");
  return {};
}

export async function toggleProjectFlag(
  id: string,
  field: "featured" | "status",
  value: boolean | string,
): Promise<{ error?: string }> {
  const supabase = await createClient();
  const { error } = await supabase.from("projects").update({ [field]: value }).eq("id", id);
  if (error) return { error: error.message };
  revalidatePath("/projects");
  return {};
}

export async function addProjectImage(input: {
  project_id: string;
  url: string;
  storage_path: string;
  kind: string;
  sort_order: number;
}): Promise<{ error?: string }> {
  const supabase = await createClient();
  const { error } = await supabase.from("project_images").insert(input);
  if (error) return { error: error.message };
  revalidatePath(`/projects/${input.project_id}`);
  return {};
}

export async function deleteProjectImage(
  imageId: string,
  storagePath: string | null,
): Promise<{ error?: string }> {
  const supabase = await createClient();
  if (storagePath) await supabase.storage.from(PROJECT_BUCKET).remove([storagePath]);
  const { error } = await supabase.from("project_images").delete().eq("id", imageId);
  if (error) return { error: error.message };
  return {};
}

export async function setFeaturedImage(
  projectId: string,
  imageId: string,
): Promise<{ error?: string }> {
  const supabase = await createClient();
  await supabase.from("project_images").update({ is_featured: false }).eq("project_id", projectId);
  const { error } = await supabase
    .from("project_images")
    .update({ is_featured: true })
    .eq("id", imageId);
  if (error) return { error: error.message };
  revalidatePath(`/projects/${projectId}`);
  return {};
}

export async function reorderImages(
  updates: { id: string; sort_order: number }[],
): Promise<{ error?: string }> {
  const supabase = await createClient();
  for (const u of updates) {
    await supabase.from("project_images").update({ sort_order: u.sort_order }).eq("id", u.id);
  }
  return {};
}
