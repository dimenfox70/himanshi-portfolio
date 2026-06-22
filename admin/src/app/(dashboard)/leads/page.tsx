import { createClient } from "@/lib/supabase/server";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, THead, TBody, TR, TH, TD } from "@/components/ui/table";
import { ExportCsvButton } from "@/components/export-csv-button";
import { DeleteButton } from "@/components/delete-button";
import { deleteLead } from "../_actions/content";
import { formatDate } from "@/lib/utils";
import type { ContactLead } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function LeadsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; service?: string }>;
}) {
  const sp = await searchParams;
  const supabase = await createClient();
  let query = supabase.from("contact_leads").select("*").order("created_at", { ascending: false });
  if (sp.q) query = query.or(`name.ilike.%${sp.q}%,email.ilike.%${sp.q}%`);
  if (sp.service) query = query.ilike("service", `%${sp.service}%`);

  const { data } = await query;
  const leads = (data ?? []) as ContactLead[];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Leads</h1>
          <p className="text-sm text-[var(--color-muted)]">{leads.length} submissions</p>
        </div>
        <ExportCsvButton
          rows={leads as unknown as Record<string, unknown>[]}
          columns={["name", "email", "company", "service", "message", "status", "created_at"]}
          filename="contact-leads.csv"
        />
      </div>

      <form className="flex flex-wrap gap-2" method="get">
        <Input name="q" defaultValue={sp.q} placeholder="Search name or email…" className="w-64" />
        <Input name="service" defaultValue={sp.service} placeholder="Filter by service…" className="w-48" />
        <Button type="submit" variant="subtle">
          Filter
        </Button>
      </form>

      <Table>
        <THead>
          <TR>
            <TH>Name</TH>
            <TH>Email</TH>
            <TH>Company</TH>
            <TH>Service</TH>
            <TH>Date</TH>
            <TH>Status</TH>
            <TH className="text-right">Actions</TH>
          </TR>
        </THead>
        <TBody>
          {leads.length ? (
            leads.map((l) => (
              <TR key={l.id}>
                <TD className="font-medium">{l.name}</TD>
                <TD className="text-[var(--color-muted)]">{l.email}</TD>
                <TD className="text-[var(--color-muted)]">{l.company ?? "—"}</TD>
                <TD>{l.service ?? "—"}</TD>
                <TD className="text-[var(--color-muted)]">{formatDate(l.created_at)}</TD>
                <TD>
                  <Badge variant={l.status === "new" ? "warning" : "muted"}>{l.status}</Badge>
                </TD>
                <TD>
                  <div className="flex justify-end">
                    <DeleteButton action={() => deleteLead(l.id)} label={`Delete lead from ${l.name}?`} />
                  </div>
                </TD>
              </TR>
            ))
          ) : (
            <TR>
              <TD className="py-10 text-center text-[var(--color-muted)]" colSpan={7}>
                No leads yet.
              </TD>
            </TR>
          )}
        </TBody>
      </Table>
    </div>
  );
}
