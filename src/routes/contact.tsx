import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, MessageCircle, MapPin, Clock, Instagram, Linkedin, Github, Check } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionLabel } from "@/components/SectionLabel";
import { SOCIAL, STUDIO_NAME, WHATSAPP_NUMBER, WHATSAPP_URL, whatsappLink } from "@/lib/site";
import { cmsEnabled } from "@/lib/supabase";
import { submitLead } from "@/lib/cms";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: `Contact — ${STUDIO_NAME}` },
      { name: "description", content: "Start a project with Growth Studio. Shopify development, CRO, custom integrations and growth-focused commerce solutions." },
      { property: "og:title", content: `Contact — ${STUDIO_NAME}` },
      { property: "og:description", content: "Start a project with Growth Studio." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const val = (key: string) => (data.get(key) as string | null)?.trim() ?? "";
    const types = (data.getAll("projectType") as string[]).join(", ");
    const budget = val("budget");
    const message = [budget && `Budget: ${budget}`, val("message")].filter(Boolean).join("\n");

    // Primary path: store the lead in the CMS (contact_leads table).
    if (cmsEnabled) {
      setStatus("submitting");
      setErrorMsg("");
      const res = await submitLead({
        name: val("name"),
        email: val("email"),
        company: val("company"),
        service: types,
        message,
      });
      if (res.ok) {
        setStatus("success");
        form.reset();
        return;
      }
      setStatus("error");
      setErrorMsg(res.error ?? "Something went wrong. Please try WhatsApp instead.");
      return;
    }

    // Fallback when the CMS isn't configured: prefill WhatsApp.
    const lines = [
      "Hi Growth Studio, I'd like to discuss a project.",
      "",
      val("name") && `Name: ${val("name")}`,
      val("email") && `Email: ${val("email")}`,
      val("company") && `Company: ${val("company")}`,
      budget && `Budget: ${budget}`,
      types && `Services: ${types}`,
      val("message") && `Project: ${val("message")}`,
    ].filter(Boolean);
    window.open(whatsappLink(lines.join("\n")), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="relative pt-40 pb-24 overflow-hidden">
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[80vh]"
        style={{ background: "radial-gradient(ellipse at 50% 0%, oklch(0.52 0.090 125 / 0.35), transparent 60%)" }}
      />

      <section className="container-x mx-auto max-w-[1600px]">
        <Reveal>
          <SectionLabel index="C /" label="Contact" />
          <h1 className="mt-6 font-display text-balance text-6xl sm:text-7xl md:text-[8vw] leading-[0.9]">
            Let's Build A <span className="italic text-gradient-gold">High-Converting</span> Shopify Store.
          </h1>
        </Reveal>

        <div className="mt-20 grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            {status === "success" ? (
              <div className="glass-strong flex min-h-[28rem] flex-col items-center justify-center rounded-3xl p-8 text-center md:p-10">
                <span className="grid h-16 w-16 place-items-center rounded-full bg-accent/15 text-accent ring-1 ring-accent/30">
                  <Check className="h-7 w-7" />
                </span>
                <h2 className="mt-8 font-display text-4xl leading-tight md:text-5xl">
                  Thank you. We'll get back to you shortly.
                </h2>
                <p className="mt-4 max-w-md text-foreground/65">
                  Your message has landed. Expect a reply within 24 hours, Mon — Fri.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-8 inline-flex items-center gap-2 rounded-full border border-foreground/15 px-6 py-3 font-mono text-[11px] uppercase tracking-[0.22em] transition-colors hover:border-accent hover:text-accent"
                >
                  Send another
                </button>
              </div>
            ) : (
            <form
              onSubmit={handleSubmit}
              className="glass-strong rounded-3xl p-8 md:p-10"
            >
              <div className="grid gap-6 md:grid-cols-2">
                <Field label="Your name" name="name" placeholder="Anaïs Roux" />
                <Field label="Email" name="email" type="email" placeholder="you@studio.com" />
                <Field label="Company" name="company" placeholder="Maison Noir" />
                <Field label="Budget" name="budget" placeholder="$20k — $80k" />
              </div>

              <div className="mt-6">
                <Label>Project type</Label>
                <div className="mt-3 flex flex-wrap gap-2">
                  {["Shopify Development", "CRO", "Shopify Plus", "API Integration", "Automation", "Store Migration", "Custom Development"].map((t) => (
                    <label key={t} className="cursor-pointer">
                      <input type="checkbox" name="projectType" value={t} className="peer sr-only" />
                      <span className="inline-flex rounded-full border border-foreground/15 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/75 transition-all peer-checked:border-accent peer-checked:bg-accent peer-checked:text-accent-foreground hover:border-accent">
                        {t}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <Label>Tell us about it</Label>
                <textarea
                  name="message"
                  rows={5}
                  placeholder="Tell me about your store, goals, challenges and growth plans."
                  className="mt-3 w-full rounded-2xl border border-foreground/15 bg-background/50 px-4 py-3 text-foreground placeholder:text-foreground/40 outline-none focus:border-accent focus:ring-2 focus:ring-accent/30"
                />
              </div>

              <button
                type="submit"
                disabled={status === "submitting"}
                className="group mt-8 inline-flex items-center gap-3 rounded-full bg-accent px-7 py-4 font-mono text-[11px] uppercase tracking-[0.22em] text-accent-foreground transition-all hover:shadow-[0_0_40px_-5px_var(--accent)] disabled:opacity-60"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                {cmsEnabled
                  ? status === "submitting"
                    ? "Sending…"
                    : "Send message"
                  : "Send via WhatsApp"}
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:rotate-45" />
              </button>
              {status === "error" && (
                <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.22em] text-[oklch(0.62_0.2_25)]">
                  {errorMsg}
                </p>
              )}
              <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
                {cmsEnabled
                  ? "We'll reply within 24 hours, Mon — Fri."
                  : "Opens WhatsApp with your details prefilled — no email required."}
              </p>
            </form>
            )}
          </Reveal>

          <Reveal className="lg:col-span-5 space-y-3" delay={120}>
            {[
              { icon: MessageCircle, k: "WhatsApp", v: WHATSAPP_NUMBER, href: WHATSAPP_URL },
              { icon: MapPin, k: "Based", v: "Jaipur, India · Serving Globally" },
              { icon: Clock, k: "Response", v: "Within 24 hours, Mon — Fri" },
            ].map((c) => {
              const body = (
                <>
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/30">
                    <c.icon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/55">{c.k}</p>
                    <p className="mt-1 font-display text-2xl">{c.v}</p>
                  </div>
                </>
              );
              return c.href ? (
                <a
                  key={c.k}
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass flex items-start gap-4 rounded-2xl p-6 transition-all hover:border-accent/40 hover:bg-accent/5"
                >
                  {body}
                </a>
              ) : (
                <div key={c.k} className="glass flex items-start gap-4 rounded-2xl p-6">
                  {body}
                </div>
              );
            })}
            <div className="glass rounded-2xl p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/55">Channels</p>
              <div className="mt-3 flex gap-2">
                {[
                  { Icon: Instagram, href: SOCIAL.instagram, label: "Instagram" },
                  { Icon: Linkedin, href: SOCIAL.linkedin, label: "LinkedIn" },
                  { Icon: Github, href: SOCIAL.github, label: "GitHub" },
                ].map(({ Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="grid h-11 w-11 place-items-center rounded-full border border-foreground/15 transition-all hover:border-accent hover:text-accent"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-foreground/60">{children}</span>;
}

function Field({ label, name, type = "text", placeholder }: { label: string; name: string; type?: string; placeholder?: string }) {
  return (
    <label className="block">
      <Label>{label}</Label>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        className="mt-2 w-full rounded-2xl border border-foreground/15 bg-background/50 px-4 py-3 text-foreground placeholder:text-foreground/40 outline-none focus:border-accent focus:ring-2 focus:ring-accent/30"
      />
    </label>
  );
}
