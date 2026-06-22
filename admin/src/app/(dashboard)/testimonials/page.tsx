import { createClient } from "@/lib/supabase/server";
import { ResourceManager } from "@/components/resource-manager";
import { saveTestimonial, deleteTestimonial } from "../_actions/content";

export const dynamic = "force-dynamic";

export default async function TestimonialsPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("testimonials")
    .select("*")
    .order("sort_order")
    .order("created_at", { ascending: false });

  return (
    <ResourceManager
      title="Testimonials"
      items={data ?? []}
      save={saveTestimonial}
      remove={deleteTestimonial}
      emptyDefaults={{
        client_name: "",
        company: "",
        designation: "",
        review: "",
        profile_image_url: "",
        rating: 5,
        featured: false,
        sort_order: 0,
      }}
      fields={[
        { name: "client_name", label: "Client Name" },
        { name: "company", label: "Company" },
        { name: "designation", label: "Designation", column: false },
        { name: "review", label: "Review", type: "textarea", column: false },
        { name: "profile_image_url", label: "Profile Image URL", column: false },
        { name: "rating", label: "Rating", type: "number" },
        { name: "featured", label: "Featured", type: "switch" },
        { name: "sort_order", label: "Order", type: "number", column: false },
      ]}
    />
  );
}
