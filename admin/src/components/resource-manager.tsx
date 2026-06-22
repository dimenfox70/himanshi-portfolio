"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Plus, Pencil, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, THead, TBody, TR, TH, TD } from "@/components/ui/table";
import { DeleteButton } from "@/components/delete-button";

export type FieldType = "text" | "textarea" | "number" | "switch" | "select";

export interface FieldDef {
  name: string;
  label: string;
  type?: FieldType;
  placeholder?: string;
  options?: { value: string; label: string }[];
  /** Show this field as a column in the table. */
  column?: boolean;
  /** Render value in the table (badges etc.). */
  render?: (value: unknown, row: Record<string, unknown>) => React.ReactNode;
}

interface Props {
  title: string;
  items: Record<string, unknown>[];
  fields: FieldDef[];
  save: (values: Record<string, unknown>) => Promise<{ error?: string }>;
  remove: (id: string) => Promise<{ error?: string }>;
  emptyDefaults?: Record<string, unknown>;
}

export function ResourceManager({ title, items, fields, save, remove, emptyDefaults = {} }: Props) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [editing, setEditing] = useState<Record<string, unknown> | null>(null);
  const [error, setError] = useState<string | null>(null);

  const columns = fields.filter((f) => f.column !== false);

  const openNew = () => {
    setError(null);
    setEditing({ ...emptyDefaults });
  };

  const submit = () => {
    if (!editing) return;
    setError(null);
    start(async () => {
      const res = await save(editing);
      if (res.error) setError(res.error);
      else {
        setEditing(null);
        router.refresh();
      }
    });
  };

  const setVal = (name: string, v: unknown) => setEditing((prev) => ({ ...prev!, [name]: v }));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        <Button onClick={openNew}>
          <Plus className="size-4" /> Add
        </Button>
      </div>

      {editing && (
        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle>{editing.id ? "Edit" : "New"}</CardTitle>
            <Button variant="ghost" size="icon" onClick={() => setEditing(null)}>
              <X className="size-4" />
            </Button>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            {fields.map((f) => (
              <div key={f.name} className={f.type === "textarea" ? "space-y-2 sm:col-span-2" : "space-y-2"}>
                <Label>{f.label}</Label>
                {f.type === "textarea" ? (
                  <Textarea
                    value={String(editing[f.name] ?? "")}
                    onChange={(e) => setVal(f.name, e.target.value)}
                    placeholder={f.placeholder}
                  />
                ) : f.type === "switch" ? (
                  <div className="pt-1">
                    <Switch checked={Boolean(editing[f.name])} onCheckedChange={(v) => setVal(f.name, v)} />
                  </div>
                ) : f.type === "select" ? (
                  <Select value={String(editing[f.name] ?? "")} onChange={(e) => setVal(f.name, e.target.value)}>
                    {f.options?.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </Select>
                ) : (
                  <Input
                    type={f.type === "number" ? "number" : "text"}
                    value={String(editing[f.name] ?? "")}
                    onChange={(e) => setVal(f.name, f.type === "number" ? Number(e.target.value) : e.target.value)}
                    placeholder={f.placeholder}
                  />
                )}
              </div>
            ))}
            {error && <p className="text-sm text-[var(--color-danger)] sm:col-span-2">{error}</p>}
            <div className="sm:col-span-2">
              <Button onClick={submit} disabled={pending}>
                {pending ? "Saving…" : "Save"}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <Table>
        <THead>
          <TR>
            {columns.map((c) => (
              <TH key={c.name}>{c.label}</TH>
            ))}
            <TH className="text-right">Actions</TH>
          </TR>
        </THead>
        <TBody>
          {items.length ? (
            items.map((row) => (
              <TR key={String(row.id)}>
                {columns.map((c) => (
                  <TD key={c.name}>
                    {c.render ? (
                      c.render(row[c.name], row)
                    ) : c.type === "switch" ? (
                      row[c.name] ? (
                        <Badge variant="success">Yes</Badge>
                      ) : (
                        "—"
                      )
                    ) : (
                      String(row[c.name] ?? "—")
                    )}
                  </TD>
                ))}
                <TD>
                  <div className="flex items-center justify-end gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => {
                        setError(null);
                        setEditing({ ...row });
                      }}
                    >
                      <Pencil className="size-4" />
                    </Button>
                    <DeleteButton action={() => remove(String(row.id))} />
                  </div>
                </TD>
              </TR>
            ))
          ) : (
            <TR>
              <TD className="py-10 text-center text-[var(--color-muted)]" colSpan={columns.length + 1}>
                Nothing here yet.
              </TD>
            </TR>
          )}
        </TBody>
      </Table>
    </div>
  );
}
