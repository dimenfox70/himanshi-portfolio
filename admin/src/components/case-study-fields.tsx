"use client";

import { Plus, Trash2 } from "lucide-react";
import type { CaseStudy } from "@/lib/types";
import type { ProjectTypeValue } from "@/lib/constants";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { TagInput } from "@/components/tag-input";

export function CaseStudyFields({
  type,
  value,
  onChange,
}: {
  type: ProjectTypeValue;
  value: CaseStudy;
  onChange: (next: CaseStudy) => void;
}) {
  const set = <K extends keyof CaseStudy>(key: K, v: CaseStudy[K]) =>
    onChange({ ...value, [key]: v });

  const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
    <div className="space-y-2">
      <Label>{label}</Label>
      {children}
    </div>
  );

  return (
    <div className="space-y-8">
      {/* Common sections — editable for every project type */}
      <div className="space-y-4">
        <Field label="Challenge">
          <Textarea
            value={value.challenge ?? ""}
            onChange={(e) => set("challenge", e.target.value)}
            placeholder="What problem did the client need solved?"
          />
        </Field>

        <ObjectListField
          label="Solution"
          rows={value.solution ?? []}
          fields={[
            { key: "title", placeholder: "Solution title (e.g. Bundle Builder)" },
            { key: "desc", placeholder: "What you delivered", textarea: true },
          ]}
          onChange={(rows) => set("solution", rows as CaseStudy["solution"])}
        />

        <Field label="Results (short wins, shown as chips)">
          <TagInput
            value={value.results ?? []}
            onChange={(v) => set("results", v)}
            placeholder="e.g. Higher AOV"
          />
        </Field>

        <Field label="Features Implemented">
          <TagInput value={value.features ?? []} onChange={(v) => set("features", v)} />
        </Field>

        <Field label="Technology Stack">
          <TagInput value={value.tech_stack ?? []} onChange={(v) => set("tech_stack", v)} />
        </Field>

        <ObjectListField
          label="Business Outcomes"
          rows={value.outcomes ?? []}
          fields={[
            { key: "title", placeholder: "Outcome (e.g. Faster Store Speed)" },
            { key: "desc", placeholder: "Detail", textarea: true },
          ]}
          onChange={(rows) => set("outcomes", rows as CaseStudy["outcomes"])}
        />
      </div>

      {/* Type-specific extras */}
      {renderTypeSpecific()}
    </div>
  );

  function renderTypeSpecific() {
    if (type === "social_media_marketing") {
      return (
        <div className="space-y-4 border-t border-[var(--color-border)] pt-6">
          <Field label="Instagram URL">
            <Input
              value={value.instagram_url ?? ""}
              onChange={(e) => set("instagram_url", e.target.value)}
              placeholder="https://www.instagram.com/brand/"
            />
          </Field>
          <Field label="Brand Information">
            <Textarea value={value.brand_info ?? ""} onChange={(e) => set("brand_info", e.target.value)} />
          </Field>
          <Field label="Post URLs (content & creative showcase)">
            <TagInput
              value={value.post_urls ?? []}
              onChange={(v) => set("post_urls", v)}
              placeholder="Paste a post URL, press Enter"
            />
          </Field>
        </div>
      );
    }

    if (type === "cinematography") {
      return (
        <div className="space-y-4 border-t border-[var(--color-border)] pt-6">
          <ObjectListField
            label="Project Story"
            rows={value.story ?? []}
            fields={[
              { key: "label", placeholder: "Section (e.g. Challenge)" },
              { key: "body", placeholder: "Story text", textarea: true },
            ]}
            onChange={(rows) => set("story", rows as CaseStudy["story"])}
          />
          <ObjectListField
            label="Project Highlights"
            rows={value.highlights ?? []}
            fields={[
              { key: "title", placeholder: "Highlight (e.g. 20 Hours)" },
              { key: "desc", placeholder: "Description" },
            ]}
            onChange={(rows) => set("highlights", rows as CaseStudy["highlights"])}
          />
          <Field label="Production Details">
            <Textarea value={value.production ?? ""} onChange={(e) => set("production", e.target.value)} />
          </Field>
          <Field label="Equipment Used">
            <TagInput value={value.equipment ?? []} onChange={(v) => set("equipment", v)} />
          </Field>
          <Field label="Location Information">
            <Input value={value.location ?? ""} onChange={(e) => set("location", e.target.value)} />
          </Field>
        </div>
      );
    }

    if (type === "branding") {
      return (
        <div className="space-y-4 border-t border-[var(--color-border)] pt-6">
          <Field label="Logo Design (image URL)">
            <Input value={value.logo_url ?? ""} onChange={(e) => set("logo_url", e.target.value)} />
          </Field>
          <Field label="Brand Colors (hex values)">
            <TagInput value={value.colors ?? []} onChange={(v) => set("colors", v)} placeholder="#1A1A1A" />
          </Field>
          <Field label="Typography">
            <Input
              value={value.typography ?? ""}
              onChange={(e) => set("typography", e.target.value)}
              placeholder="Inter / Playfair Display"
            />
          </Field>
          <Field label="Brand Applications">
            <TagInput value={value.applications ?? []} onChange={(v) => set("applications", v)} />
          </Field>
        </div>
      );
    }

    if (type === "ai_product") {
      return (
        <div className="space-y-4 border-t border-[var(--color-border)] pt-6">
          <Field label="Overview">
            <Textarea value={value.overview ?? ""} onChange={(e) => set("overview", e.target.value)} />
          </Field>
          <Field label="Problem Solved">
            <Textarea value={value.problem ?? ""} onChange={(e) => set("problem", e.target.value)} />
          </Field>
          <Field label="AI / ML Technology">
            <TagInput value={value.ai_tech ?? []} onChange={(v) => set("ai_tech", v)} />
          </Field>
          <Field label="Workflow">
            <Textarea value={value.workflow ?? ""} onChange={(e) => set("workflow", e.target.value)} />
          </Field>
        </div>
      );
    }

    if (type === "automation") {
      return (
        <div className="space-y-4 border-t border-[var(--color-border)] pt-6">
          <Field label="Workflow">
            <Textarea value={value.workflow ?? ""} onChange={(e) => set("workflow", e.target.value)} />
          </Field>
        </div>
      );
    }

    return null;
  }
}

function ObjectListField({
  label,
  rows,
  fields,
  onChange,
}: {
  label: string;
  rows: Record<string, string | undefined>[];
  fields: { key: string; placeholder: string; textarea?: boolean }[];
  onChange: (rows: Record<string, string | undefined>[]) => void;
}) {
  const update = (i: number, key: string, v: string) => {
    const next = rows.map((r, idx) => (idx === i ? { ...r, [key]: v } : r));
    onChange(next);
  };
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <div className="space-y-2">
        {rows.map((row, i) => (
          <div key={i} className="flex items-start gap-2 rounded-lg border border-[var(--color-border)] p-2">
            <div className="flex-1 space-y-2">
              {fields.map((f) =>
                f.textarea ? (
                  <Textarea
                    key={f.key}
                    value={row[f.key] ?? ""}
                    onChange={(e) => update(i, f.key, e.target.value)}
                    placeholder={f.placeholder}
                    className="min-h-16"
                  />
                ) : (
                  <Input
                    key={f.key}
                    value={row[f.key] ?? ""}
                    onChange={(e) => update(i, f.key, e.target.value)}
                    placeholder={f.placeholder}
                  />
                ),
              )}
            </div>
            <Button type="button" variant="ghost" size="icon" onClick={() => onChange(rows.filter((_, idx) => idx !== i))}>
              <Trash2 className="size-4 text-[var(--color-danger)]" />
            </Button>
          </div>
        ))}
      </div>
      <Button
        type="button"
        variant="subtle"
        size="sm"
        onClick={() => onChange([...rows, Object.fromEntries(fields.map((f) => [f.key, ""]))])}
      >
        <Plus className="size-3.5" /> Add row
      </Button>
    </div>
  );
}
