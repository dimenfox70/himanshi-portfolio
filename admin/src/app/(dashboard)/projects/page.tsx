import Link from "next/link";
import { Plus, Pencil } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { PROJECT_TYPES, PROJECT_TYPE_LABEL } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Table, THead, TBody, TR, TH, TD } from "@/components/ui/table";
import { DeleteButton } from "@/components/delete-button";
import { deleteProject } from "./actions";

export const dynamic = "force-dynamic";

const PAGE_SIZE = 10;

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; type?: string; status?: string; page?: string }>;
}) {
  const sp = await searchParams;
  const page = Math.max(1, Number(sp.page ?? 1));
  const from = (page - 1) * PAGE_SIZE;
  const to = from + PAGE_SIZE - 1;

  const supabase = await createClient();
  let query = supabase
    .from("projects")
    .select("id, title, project_type, status, featured, industry", { count: "exact" })
    .order("updated_at", { ascending: false })
    .range(from, to);

  if (sp.q) query = query.ilike("title", `%${sp.q}%`);
  if (sp.type) query = query.eq("project_type", sp.type);
  if (sp.status) query = query.eq("status", sp.status);

  const { data: projects, count } = await query;
  const totalPages = Math.max(1, Math.ceil((count ?? 0) / PAGE_SIZE));

  const qs = (next: Record<string, string | number | undefined>) => {
    const params = new URLSearchParams();
    const merged = { q: sp.q, type: sp.type, status: sp.status, ...next };
    Object.entries(merged).forEach(([k, v]) => {
      if (v) params.set(k, String(v));
    });
    return `/projects?${params.toString()}`;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Projects</h1>
          <p className="text-sm text-[var(--color-muted)]">{count ?? 0} total</p>
        </div>
        <Link href="/projects/new">
          <Button>
            <Plus className="size-4" /> New Project
          </Button>
        </Link>
      </div>

      <form className="flex flex-wrap gap-2" method="get">
        <Input name="q" defaultValue={sp.q} placeholder="Search by title…" className="w-56" />
        <Select name="type" defaultValue={sp.type ?? ""} className="w-48">
          <option value="">All types</option>
          {PROJECT_TYPES.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </Select>
        <Select name="status" defaultValue={sp.status ?? ""} className="w-36">
          <option value="">All status</option>
          <option value="draft">Draft</option>
          <option value="published">Published</option>
        </Select>
        <Button type="submit" variant="subtle">
          Filter
        </Button>
      </form>

      <Table>
        <THead>
          <TR>
            <TH>Title</TH>
            <TH>Type</TH>
            <TH>Industry</TH>
            <TH>Featured</TH>
            <TH>Status</TH>
            <TH className="text-right">Actions</TH>
          </TR>
        </THead>
        <TBody>
          {projects?.length ? (
            projects.map((p) => (
              <TR key={p.id}>
                <TD className="font-medium">{p.title}</TD>
                <TD className="text-[var(--color-muted)]">{PROJECT_TYPE_LABEL[p.project_type]}</TD>
                <TD className="text-[var(--color-muted)]">{p.industry ?? "—"}</TD>
                <TD>{p.featured ? <Badge variant="warning">Featured</Badge> : "—"}</TD>
                <TD>
                  <Badge variant={p.status === "published" ? "success" : "muted"}>{p.status}</Badge>
                </TD>
                <TD>
                  <div className="flex items-center justify-end gap-1">
                    <Link href={`/projects/${p.id}`}>
                      <Button variant="ghost" size="icon">
                        <Pencil className="size-4" />
                      </Button>
                    </Link>
                    <DeleteButton action={deleteProject.bind(null, p.id)} label={`Delete "${p.title}"?`} />
                  </div>
                </TD>
              </TR>
            ))
          ) : (
            <TR>
              <TD className="py-10 text-center text-[var(--color-muted)]" colSpan={6}>
                No projects found.
              </TD>
            </TR>
          )}
        </TBody>
      </Table>

      {totalPages > 1 && (
        <div className="flex items-center justify-between text-sm">
          <span className="text-[var(--color-muted)]">
            Page {page} of {totalPages}
          </span>
          <div className="flex gap-2">
            {page > 1 && (
              <Link href={qs({ page: page - 1 })}>
                <Button variant="outline" size="sm">
                  Previous
                </Button>
              </Link>
            )}
            {page < totalPages && (
              <Link href={qs({ page: page + 1 })}>
                <Button variant="outline" size="sm">
                  Next
                </Button>
              </Link>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
