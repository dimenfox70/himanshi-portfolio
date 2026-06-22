import { redirect } from "next/navigation";
import { Sidebar } from "@/components/sidebar";
import { createClient } from "@/lib/supabase/server";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <header className="flex h-16 shrink-0 items-center justify-between border-b border-[var(--color-border)] px-6">
          <div />
          <div className="flex items-center gap-3 text-sm text-[var(--color-muted)]">
            <span className="hidden sm:inline">{user.email}</span>
            <div className="grid h-8 w-8 place-items-center rounded-full bg-[var(--color-surface-2)] text-xs font-medium uppercase">
              {user.email?.[0] ?? "A"}
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  );
}
