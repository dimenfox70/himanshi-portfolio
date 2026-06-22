import { createClient } from "@/lib/supabase/server";
import { ResourceManager } from "@/components/resource-manager";
import { saveCategory, deleteCategory } from "../_actions/content";

export const dynamic = "force-dynamic";

export default async function CategoriesPage() {
  const supabase = await createClient();
  const { data } = await supabase.from("categories").select("*").order("sort_order");

  return (
    <ResourceManager
      title="Categories"
      items={data ?? []}
      save={saveCategory}
      remove={deleteCategory}
      emptyDefaults={{ name: "", slug: "", description: "", sort_order: 0 }}
      fields={[
        { name: "name", label: "Name" },
        { name: "slug", label: "Slug", placeholder: "auto from name if blank" },
        { name: "description", label: "Description", type: "textarea", column: false },
        { name: "sort_order", label: "Order", type: "number" },
      ]}
    />
  );
}
