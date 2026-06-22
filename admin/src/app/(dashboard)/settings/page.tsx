import { createClient } from "@/lib/supabase/server";
import { HomepageEditor } from "@/components/homepage-editor";

export const dynamic = "force-dynamic";

export default async function SettingsPage() {
  const supabase = await createClient();
  const { data } = await supabase.from("homepage_content").select("section, data");

  const initial = Object.fromEntries((data ?? []).map((r) => [r.section, r.data])) as Record<
    string,
    Record<string, unknown>
  >;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
        <p className="text-sm text-[var(--color-muted)]">Homepage content — edit without touching code.</p>
      </div>
      <HomepageEditor initial={initial} />
    </div>
  );
}
