import { createClient } from "@/lib/supabase/server";
import { ResourceManager } from "@/components/resource-manager";
import { saveService, deleteService } from "../_actions/content";

export const dynamic = "force-dynamic";

export default async function ServicesPage() {
  const supabase = await createClient();
  const { data } = await supabase.from("services").select("*").order("sort_order");

  return (
    <ResourceManager
      title="Services"
      items={data ?? []}
      save={saveService}
      remove={deleteService}
      emptyDefaults={{ name: "", description: "", icon: "", sort_order: 0 }}
      fields={[
        { name: "name", label: "Name" },
        { name: "icon", label: "Icon", placeholder: "lucide icon name e.g. ShoppingBag" },
        { name: "description", label: "Description", type: "textarea", column: false },
        { name: "sort_order", label: "Order", type: "number" },
      ]}
    />
  );
}
