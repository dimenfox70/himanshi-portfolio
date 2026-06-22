"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import {
  categorySchema,
  serviceSchema,
  skillSchema,
  testimonialSchema,
} from "@/lib/schemas";
import { slugify } from "@/lib/utils";

type Result = { error?: string };

async function upsert(table: string, path: string, row: Record<string, unknown>, id?: string): Promise<Result> {
  const supabase = await createClient();
  const res = id
    ? await supabase.from(table).update(row).eq("id", id)
    : await supabase.from(table).insert(row);
  if (res.error) return { error: res.error.message };
  revalidatePath(path);
  return {};
}

async function remove(table: string, path: string, id: string): Promise<Result> {
  const supabase = await createClient();
  const { error } = await supabase.from(table).delete().eq("id", id);
  if (error) return { error: error.message };
  revalidatePath(path);
  return {};
}

// ---- Categories ----
export async function saveCategory(input: unknown): Promise<Result> {
  const p = categorySchema.safeParse(input);
  if (!p.success) return { error: p.error.issues[0]?.message };
  const { id, ...data } = p.data;
  if (!data.slug) data.slug = slugify(data.name);
  return upsert("categories", "/categories", data, id);
}
export async function deleteCategory(id: string): Promise<Result> {
  return remove("categories", "/categories", id);
}

// ---- Services ----
export async function saveService(input: unknown): Promise<Result> {
  const p = serviceSchema.safeParse(input);
  if (!p.success) return { error: p.error.issues[0]?.message };
  const { id, ...data } = p.data;
  return upsert("services", "/services", data, id);
}
export async function deleteService(id: string): Promise<Result> {
  return remove("services", "/services", id);
}

// ---- Skills ----
export async function saveSkill(input: unknown): Promise<Result> {
  const p = skillSchema.safeParse(input);
  if (!p.success) return { error: p.error.issues[0]?.message };
  const { id, ...data } = p.data;
  return upsert("skills", "/skills", data, id);
}
export async function deleteSkill(id: string): Promise<Result> {
  return remove("skills", "/skills", id);
}

// ---- Testimonials ----
export async function saveTestimonial(input: unknown): Promise<Result> {
  const p = testimonialSchema.safeParse(input);
  if (!p.success) return { error: p.error.issues[0]?.message };
  const { id, ...data } = p.data;
  return upsert("testimonials", "/testimonials", data, id);
}
export async function deleteTestimonial(id: string): Promise<Result> {
  return remove("testimonials", "/testimonials", id);
}

// ---- Leads ----
export async function deleteLead(id: string): Promise<Result> {
  return remove("contact_leads", "/leads", id);
}
export async function updateLeadStatus(id: string, status: string): Promise<Result> {
  const supabase = await createClient();
  const { error } = await supabase.from("contact_leads").update({ status }).eq("id", id);
  if (error) return { error: error.message };
  revalidatePath("/leads");
  return {};
}

// ---- Homepage content ----
export async function saveHomepageSection(section: string, data: Record<string, unknown>): Promise<Result> {
  const supabase = await createClient();
  const { error } = await supabase
    .from("homepage_content")
    .upsert({ section, data, updated_at: new Date().toISOString() });
  if (error) return { error: error.message };
  revalidatePath("/settings");
  return {};
}
