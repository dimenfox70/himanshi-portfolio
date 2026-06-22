import Link from "next/link";
import { StatCard } from "@/components/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { createClient } from "@/lib/supabase/server";
import { formatDate } from "@/lib/utils";
import { PROJECT_TYPE_LABEL } from "@/lib/constants";

export const dynamic = "force-dynamic";

async function count(table: string, filter?: (q: any) => any) {
  const supabase = await createClient();
  let q = supabase.from(table).select("*", { count: "exact", head: true });
  if (filter) q = filter(q);
  const { count } = await q;
  return count ?? 0;
}

export default async function DashboardPage() {
  const supabase = await createClient();

  const [projects, featured, published, testimonials, leads] = await Promise.all([
    count("projects"),
    count("projects", (q) => q.eq("featured", true)),
    count("projects", (q) => q.eq("status", "published")),
    count("testimonials"),
    count("contact_leads"),
  ]);

  const { data: recentProjects } = await supabase
    .from("projects")
    .select("id, title, project_type, status, updated_at")
    .order("updated_at", { ascending: false })
    .limit(5);

  const { data: recentLeads } = await supabase
    .from("contact_leads")
    .select("id, name, service, created_at")
    .order("created_at", { ascending: false })
    .limit(5);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <p className="text-sm text-[var(--color-muted)]">Overview of your portfolio content.</p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        <StatCard label="Total Projects" value={projects} />
        <StatCard label="Featured" value={featured} />
        <StatCard label="Published" value={published} />
        <StatCard label="Testimonials" value={testimonials} />
        <StatCard label="Contact Leads" value={leads} />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle>Recent Projects</CardTitle>
            <Link href="/projects" className="text-xs text-[var(--color-accent)] hover:underline">
              View all
            </Link>
          </CardHeader>
          <CardContent className="space-y-2">
            {recentProjects?.length ? (
              recentProjects.map((p) => (
                <Link
                  key={p.id}
                  href={`/projects/${p.id}`}
                  className="flex items-center justify-between rounded-lg px-3 py-2 hover:bg-[var(--color-surface-2)]"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{p.title}</p>
                    <p className="text-xs text-[var(--color-muted)]">
                      {PROJECT_TYPE_LABEL[p.project_type] ?? p.project_type} · {formatDate(p.updated_at)}
                    </p>
                  </div>
                  <Badge variant={p.status === "published" ? "success" : "muted"}>{p.status}</Badge>
                </Link>
              ))
            ) : (
              <p className="px-3 py-6 text-center text-sm text-[var(--color-muted)]">No projects yet.</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle>Recent Leads</CardTitle>
            <Link href="/leads" className="text-xs text-[var(--color-accent)] hover:underline">
              View all
            </Link>
          </CardHeader>
          <CardContent className="space-y-2">
            {recentLeads?.length ? (
              recentLeads.map((l) => (
                <div key={l.id} className="flex items-center justify-between rounded-lg px-3 py-2">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{l.name}</p>
                    <p className="text-xs text-[var(--color-muted)]">{l.service ?? "—"}</p>
                  </div>
                  <span className="text-xs text-[var(--color-muted)]">{formatDate(l.created_at)}</span>
                </div>
              ))
            ) : (
              <p className="px-3 py-6 text-center text-sm text-[var(--color-muted)]">No leads yet.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
