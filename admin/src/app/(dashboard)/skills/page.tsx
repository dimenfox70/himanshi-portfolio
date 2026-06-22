import { createClient } from "@/lib/supabase/server";
import { ResourceManager } from "@/components/resource-manager";
import { saveSkill, deleteSkill } from "../_actions/content";

export const dynamic = "force-dynamic";

export default async function SkillsPage() {
  const supabase = await createClient();
  const { data } = await supabase.from("skills").select("*").order("sort_order");

  return (
    <ResourceManager
      title="Skills"
      items={data ?? []}
      save={saveSkill}
      remove={deleteSkill}
      emptyDefaults={{ name: "", category: "", level: 80, sort_order: 0 }}
      fields={[
        { name: "name", label: "Name" },
        { name: "category", label: "Category", placeholder: "e.g. Platform, Language" },
        { name: "level", label: "Level (0-100)", type: "number" },
        { name: "sort_order", label: "Order", type: "number" },
      ]}
    />
  );
}
