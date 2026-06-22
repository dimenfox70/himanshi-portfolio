import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { ProjectForm } from "@/components/project-form";

export const dynamic = "force-dynamic";

export default async function NewProjectPage() {
  const supabase = await createClient();
  const [{ data: categories }, { data: services }] = await Promise.all([
    supabase.from("categories").select("*").order("sort_order"),
    supabase.from("services").select("*").order("sort_order"),
  ]);

  return (
    <div className="space-y-6">
      <Link href="/projects" className="inline-flex items-center gap-2 text-sm text-[var(--color-muted)] hover:text-[var(--color-foreground)]">
        <ArrowLeft className="size-4" /> Back to projects
      </Link>
      <h1 className="text-2xl font-semibold tracking-tight">New Project</h1>
      <ProjectForm categories={categories ?? []} services={services ?? []} />
    </div>
  );
}
