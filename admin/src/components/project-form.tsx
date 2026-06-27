"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { projectSchema, type ProjectInput } from "@/lib/schemas";
import { PROJECT_TYPES } from "@/lib/constants";
import type { Category, CaseStudy, ProjectImage, Service } from "@/lib/types";
import { upsertProject } from "@/app/(dashboard)/projects/actions";
import { slugify } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CaseStudyFields } from "@/components/case-study-fields";
import { ImageUploader } from "@/components/image-uploader";

interface Props {
  categories: Category[];
  services: Service[];
  defaults?: Partial<ProjectInput> & { id?: string };
  images?: ProjectImage[];
}

export function ProjectForm({ categories, services, defaults, images = [] }: Props) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [formError, setFormError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<ProjectInput>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      id: defaults?.id,
      title: defaults?.title ?? "",
      slug: defaults?.slug ?? "",
      category_id: defaults?.category_id ?? null,
      industry: defaults?.industry ?? "",
      client_name: defaults?.client_name ?? "",
      duration: defaults?.duration ?? "",
      short_description: defaults?.short_description ?? "",
      full_description: defaults?.full_description ?? "",
      website_url: defaults?.website_url ?? "",
      project_type: defaults?.project_type ?? "shopify_development",
      status: defaults?.status ?? "draft",
      featured: defaults?.featured ?? false,
      meta_title: defaults?.meta_title ?? "",
      meta_description: defaults?.meta_description ?? "",
      og_image_url: defaults?.og_image_url ?? "",
      service_ids: defaults?.service_ids ?? [],
      case_study: defaults?.case_study ?? {},
    },
  });

  const projectType = watch("project_type");
  const featured = watch("featured");
  const status = watch("status");
  const caseStudy = watch("case_study") as CaseStudy;
  const serviceIds = watch("service_ids") ?? [];
  const titleVal = watch("title");
  const slugVal = watch("slug");

  function onSubmit(values: ProjectInput) {
    setFormError(null);
    startTransition(async () => {
      const res = await upsertProject(values);
      if (res.error) {
        setFormError(res.error);
        return;
      }
      setSaved(true);
      if (!defaults?.id && res.id) {
        router.push(`/projects/${res.id}`);
      } else {
        router.refresh();
      }
    });
  }

  const toggleService = (id: string) => {
    setValue(
      "service_ids",
      serviceIds.includes(id) ? serviceIds.filter((s) => s !== id) : [...serviceIds, id],
      { shouldDirty: true },
    );
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-6 lg:grid-cols-3">
      <div className="space-y-6 lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                {...register("title")}
                onBlur={() => {
                  if (!slugVal && titleVal) setValue("slug", slugify(titleVal));
                }}
              />
              {errors.title && <p className="text-xs text-[var(--color-danger)]">{errors.title.message}</p>}
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="slug">Slug</Label>
                <Input id="slug" {...register("slug")} />
                {errors.slug && <p className="text-xs text-[var(--color-danger)]">{errors.slug.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="industry">Industry</Label>
                <Input id="industry" {...register("industry")} placeholder="e.g. FMCG • Food & Beverage" />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="category_id">Category</Label>
                <Select id="category_id" {...register("category_id")} defaultValue={defaults?.category_id ?? ""}>
                  <option value="">— None —</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="project_type">Project Type</Label>
                <Select id="project_type" {...register("project_type")}>
                  {PROJECT_TYPES.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.label}
                    </option>
                  ))}
                </Select>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="client_name">Client Name</Label>
                <Input id="client_name" {...register("client_name")} placeholder="e.g. Me Soo Yum" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="duration">Duration</Label>
                <Input id="duration" {...register("duration")} placeholder="e.g. 6–10 weeks" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="website_url">Live URL</Label>
              <Input id="website_url" {...register("website_url")} placeholder="https://" />
              {errors.website_url && (
                <p className="text-xs text-[var(--color-danger)]">{errors.website_url.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="short_description">Short Description</Label>
              <Textarea id="short_description" {...register("short_description")} className="min-h-16" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="full_description">Full Description</Label>
              <Textarea id="full_description" {...register("full_description")} className="min-h-28" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Case Study ({PROJECT_TYPES.find((t) => t.value === projectType)?.label})</CardTitle>
          </CardHeader>
          <CardContent>
            <CaseStudyFields
              type={projectType}
              value={caseStudy}
              onChange={(cs) => setValue("case_study", cs, { shouldDirty: true })}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Gallery</CardTitle>
          </CardHeader>
          <CardContent>
            {defaults?.id ? (
              <ImageUploader
                projectId={defaults.id}
                initialImages={images}
                showKinds={projectType === "shopify_development" || projectType === "website_development"}
              />
            ) : (
              <p className="text-sm text-[var(--color-muted)]">
                Save the project first to upload gallery images.
              </p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>SEO</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="meta_title">Meta Title</Label>
              <Input id="meta_title" {...register("meta_title")} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="meta_description">Meta Description</Label>
              <Textarea id="meta_description" {...register("meta_description")} className="min-h-16" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="og_image_url">OG Image URL</Label>
              <Input id="og_image_url" {...register("og_image_url")} />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Publish</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <Label>Status</Label>
              <div className="flex items-center gap-2 text-sm">
                <span className={status === "draft" ? "text-[var(--color-foreground)]" : "text-[var(--color-muted)]"}>
                  Draft
                </span>
                <Switch
                  checked={status === "published"}
                  onCheckedChange={(v) => setValue("status", v ? "published" : "draft", { shouldDirty: true })}
                />
                <span className={status === "published" ? "text-[var(--color-accent)]" : "text-[var(--color-muted)]"}>
                  Published
                </span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <Label>Featured Project</Label>
              <Switch checked={featured} onCheckedChange={(v) => setValue("featured", v, { shouldDirty: true })} />
            </div>

            {formError && <p className="text-sm text-[var(--color-danger)]">{formError}</p>}
            {saved && !formError && <p className="text-sm text-[var(--color-accent)]">Saved.</p>}

            <Button type="submit" disabled={pending} className="w-full">
              {pending ? "Saving…" : defaults?.id ? "Save changes" : "Create project"}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Services Delivered</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {services.map((s) => (
              <label key={s.id} className="flex cursor-pointer items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={serviceIds.includes(s.id)}
                  onChange={() => toggleService(s.id)}
                  className="size-4 accent-[var(--color-accent)]"
                />
                {s.name}
              </label>
            ))}
            {services.length === 0 && (
              <p className="text-sm text-[var(--color-muted)]">No services yet — add some under Services.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </form>
  );
}
