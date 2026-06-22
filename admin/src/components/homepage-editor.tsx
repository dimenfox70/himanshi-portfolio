"use client";

import { useState, useTransition } from "react";
import { Plus, Trash2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { saveHomepageSection } from "@/app/(dashboard)/_actions/content";

type Sections = Record<string, Record<string, unknown>>;

export function HomepageEditor({ initial }: { initial: Sections }) {
  const [data, setData] = useState<Sections>({
    hero: { badge: "", headline: "", intro: "", ...(initial.hero ?? {}) },
    stats: { items: [], ...(initial.stats ?? {}) },
    about: { heading: "", body: "", ...(initial.about ?? {}) },
    cta: { heading: "", button: "", ...(initial.cta ?? {}) },
    footer: { tagline: "", ...(initial.footer ?? {}) },
  });
  const [pending, start] = useTransition();
  const [savedSection, setSavedSection] = useState<string | null>(null);

  const setField = (section: string, key: string, value: unknown) =>
    setData((prev) => ({ ...prev, [section]: { ...prev[section], [key]: value } }));

  const save = (section: string) => {
    setSavedSection(null);
    start(async () => {
      const res = await saveHomepageSection(section, data[section]);
      if (res.error) alert(res.error);
      else setSavedSection(section);
    });
  };

  const stats = (data.stats.items as { num: string; label: string }[]) ?? [];

  const SaveBar = ({ section }: { section: string }) => (
    <div className="flex items-center gap-3">
      <Button onClick={() => save(section)} disabled={pending} size="sm">
        {pending ? "Saving…" : "Save"}
      </Button>
      {savedSection === section && <span className="text-sm text-[var(--color-accent)]">Saved.</span>}
    </div>
  );

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Hero Section</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Badge</Label>
            <Input value={String(data.hero.badge ?? "")} onChange={(e) => setField("hero", "badge", e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>Headline</Label>
            <Textarea value={String(data.hero.headline ?? "")} onChange={(e) => setField("hero", "headline", e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>Intro</Label>
            <Textarea value={String(data.hero.intro ?? "")} onChange={(e) => setField("hero", "intro", e.target.value)} />
          </div>
          <SaveBar section="hero" />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Statistics</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {stats.map((s, i) => (
            <div key={i} className="flex items-center gap-2">
              <Input
                value={s.num}
                placeholder="50+"
                className="w-28"
                onChange={(e) => {
                  const next = [...stats];
                  next[i] = { ...next[i], num: e.target.value };
                  setField("stats", "items", next);
                }}
              />
              <Input
                value={s.label}
                placeholder="Projects Delivered"
                onChange={(e) => {
                  const next = [...stats];
                  next[i] = { ...next[i], label: e.target.value };
                  setField("stats", "items", next);
                }}
              />
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setField("stats", "items", stats.filter((_, idx) => idx !== i))}
              >
                <Trash2 className="size-4 text-[var(--color-danger)]" />
              </Button>
            </div>
          ))}
          <Button variant="subtle" size="sm" onClick={() => setField("stats", "items", [...stats, { num: "", label: "" }])}>
            <Plus className="size-3.5" /> Add stat
          </Button>
          <div className="pt-2">
            <SaveBar section="stats" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>About Section</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Heading</Label>
            <Input value={String(data.about.heading ?? "")} onChange={(e) => setField("about", "heading", e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>Body</Label>
            <Textarea value={String(data.about.body ?? "")} onChange={(e) => setField("about", "body", e.target.value)} />
          </div>
          <SaveBar section="about" />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>CTA Section</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Heading</Label>
            <Input value={String(data.cta.heading ?? "")} onChange={(e) => setField("cta", "heading", e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>Button Label</Label>
            <Input value={String(data.cta.button ?? "")} onChange={(e) => setField("cta", "button", e.target.value)} />
          </div>
          <SaveBar section="cta" />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Footer</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Tagline</Label>
            <Input value={String(data.footer.tagline ?? "")} onChange={(e) => setField("footer", "tagline", e.target.value)} />
          </div>
          <SaveBar section="footer" />
        </CardContent>
      </Card>
    </div>
  );
}
