"use client";

import { useRef, useState, useTransition } from "react";
import Image from "next/image";
import { Star, Trash2, Upload, ArrowUp, ArrowDown } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { PROJECT_BUCKET, SHOPIFY_IMAGE_KINDS } from "@/lib/constants";
import type { ProjectImage } from "@/lib/types";
import {
  addProjectImage,
  deleteProjectImage,
  reorderImages,
  setFeaturedImage,
} from "@/app/(dashboard)/projects/actions";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { cn } from "@/lib/utils";

export function ImageUploader({
  projectId,
  initialImages,
  showKinds,
}: {
  projectId: string;
  initialImages: ProjectImage[];
  showKinds: boolean;
}) {
  const [images, setImages] = useState<ProjectImage[]>(initialImages);
  const [dragOver, setDragOver] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [, startTransition] = useTransition();

  async function handleFiles(files: FileList | null) {
    if (!files?.length) return;
    setUploading(true);
    setError(null);
    const supabase = createClient();

    for (const file of Array.from(files)) {
      const ext = file.name.split(".").pop() ?? "png";
      const path = `${projectId}/${crypto.randomUUID()}.${ext}`;
      const { error: upErr } = await supabase.storage
        .from(PROJECT_BUCKET)
        .upload(path, file, { cacheControl: "3600", upsert: false });
      if (upErr) {
        setError(upErr.message);
        continue;
      }
      const url = supabase.storage.from(PROJECT_BUCKET).getPublicUrl(path).data.publicUrl;
      const sort_order = images.length;
      const res = await addProjectImage({
        project_id: projectId,
        url,
        storage_path: path,
        kind: "gallery",
        sort_order,
      });
      if (res.error) {
        setError(res.error);
        continue;
      }
      setImages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          project_id: projectId,
          url,
          storage_path: path,
          alt: null,
          kind: "gallery",
          is_featured: false,
          sort_order,
          created_at: new Date().toISOString(),
        },
      ]);
    }
    setUploading(false);
    if (inputRef.current) inputRef.current.value = "";
  }

  function remove(img: ProjectImage) {
    setImages((prev) => prev.filter((i) => i.id !== img.id));
    startTransition(() => {
      deleteProjectImage(img.id, img.storage_path);
    });
  }

  function feature(img: ProjectImage) {
    setImages((prev) => prev.map((i) => ({ ...i, is_featured: i.id === img.id })));
    startTransition(() => {
      setFeaturedImage(projectId, img.id);
    });
  }

  function move(index: number, dir: -1 | 1) {
    const next = [...images];
    const target = index + dir;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    const reordered = next.map((img, i) => ({ ...img, sort_order: i }));
    setImages(reordered);
    startTransition(() => {
      reorderImages(reordered.map((i) => ({ id: i.id, sort_order: i.sort_order })));
    });
  }

  return (
    <div className="space-y-4">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          handleFiles(e.dataTransfer.files);
        }}
        className={cn(
          "flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed px-6 py-10 text-center transition-colors",
          dragOver ? "border-[var(--color-accent)] bg-[var(--color-surface-2)]" : "border-[var(--color-border)]",
        )}
      >
        <Upload className="size-6 text-[var(--color-muted)]" />
        <p className="text-sm text-[var(--color-muted)]">
          Drag &amp; drop images here, or
        </p>
        <Button type="button" variant="subtle" size="sm" onClick={() => inputRef.current?.click()}>
          {uploading ? "Uploading…" : "Browse files"}
        </Button>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
      </div>

      {error && <p className="text-sm text-[var(--color-danger)]">{error}</p>}

      {images.length > 0 && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {images.map((img, i) => (
            <div
              key={img.id}
              className="group relative overflow-hidden rounded-lg border border-[var(--color-border)]"
            >
              <div className="relative aspect-[4/3]">
                <Image src={img.url} alt={img.alt ?? ""} fill className="object-cover" unoptimized />
              </div>
              {img.is_featured && (
                <span className="absolute left-2 top-2 rounded-full bg-[var(--color-accent)] px-2 py-0.5 text-[10px] font-medium text-[var(--color-accent-foreground)]">
                  Thumbnail
                </span>
              )}
              <div className="flex items-center justify-between gap-1 p-2">
                {showKinds ? (
                  <Select
                    value={img.kind}
                    onChange={(e) => {
                      const kind = e.target.value;
                      setImages((prev) => prev.map((x) => (x.id === img.id ? { ...x, kind } : x)));
                    }}
                    className="h-7 px-1.5 text-xs"
                  >
                    {SHOPIFY_IMAGE_KINDS.map((k) => (
                      <option key={k} value={k}>
                        {k}
                      </option>
                    ))}
                  </Select>
                ) : (
                  <span />
                )}
                <div className="flex items-center gap-0.5">
                  <Button type="button" variant="ghost" size="icon" className="h-7 w-7" onClick={() => move(i, -1)}>
                    <ArrowUp className="size-3.5" />
                  </Button>
                  <Button type="button" variant="ghost" size="icon" className="h-7 w-7" onClick={() => move(i, 1)}>
                    <ArrowDown className="size-3.5" />
                  </Button>
                  <Button type="button" variant="ghost" size="icon" className="h-7 w-7" onClick={() => feature(img)}>
                    <Star className={cn("size-3.5", img.is_featured && "fill-[var(--color-accent)] text-[var(--color-accent)]")} />
                  </Button>
                  <Button type="button" variant="ghost" size="icon" className="h-7 w-7" onClick={() => remove(img)}>
                    <Trash2 className="size-3.5 text-[var(--color-danger)]" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
