import {
  ShoppingBag, TrendingUp, Filter, Rocket, Code2, Plug,
  Zap, Gauge, Repeat, CreditCard, ArrowRightLeft, LineChart,
  Paintbrush, type LucideIcon,
} from "lucide-react";
import { SectionLabel } from "../SectionLabel";
import { Reveal } from "../Reveal";
import { TiltCard } from "../TiltCard";
import type { ServiceItem } from "@/lib/cms";

const STATIC_SERVICES = [
  { icon: ShoppingBag, t: "Shopify Development", d: "Custom Shopify stores built for performance and scalability." },
  { icon: TrendingUp, t: "Conversion Rate Optimization", d: "Improve conversions, revenue, and customer experience." },
  { icon: Filter, t: "Sales Funnels", d: "Upsell, cross-sell and retention-focused customer journeys." },
  { icon: Rocket, t: "Shopify Plus Solutions", d: "Advanced commerce solutions for growing brands." },
  { icon: Code2, t: "Custom Shopify Development", d: "Tailored features using Shopify Liquid and custom coding." },
  { icon: Plug, t: "API Integrations", d: "ERP, CRM, logistics and payment gateway integrations." },
  { icon: Zap, t: "Shopify Automation", d: "Automate operations, marketing and customer workflows." },
  { icon: Gauge, t: "Performance Optimization", d: "Improve speed, Core Web Vitals and mobile experience." },
  { icon: Repeat, t: "Subscription Commerce", d: "Recurring revenue systems and subscription management." },
  { icon: CreditCard, t: "Checkout Optimization", d: "Reduce friction and improve purchase completion." },
  { icon: ArrowRightLeft, t: "Store Migration", d: "Seamless migration from WooCommerce and other platforms." },
  { icon: LineChart, t: "Growth Consulting", d: "Strategy, analytics and commerce planning." },
];

// Maps CMS icon names (lucide) to components, with a sensible fallback.
const ICON_MAP: Record<string, LucideIcon> = {
  ShoppingBag, TrendingUp, Filter, Rocket, Code2, Plug, Zap, Gauge,
  Repeat, CreditCard, ArrowRightLeft, LineChart, Paintbrush,
};

type ResolvedService = { t: string; d: string; icon: LucideIcon };

export function ServicesSection({ items }: { items?: ServiceItem[] }) {
  const services: ResolvedService[] =
    items && items.length
      ? items.map((s) => ({ t: s.t, d: s.d, icon: (s.icon && ICON_MAP[s.icon]) || ShoppingBag }))
      : STATIC_SERVICES;

  return (
    <section id="services" className="relative py-32">
      <div className="container-x mx-auto max-w-[1600px]">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <SectionLabel index="02 /" label="Capabilities" />
            <h2 className="mt-6 font-display text-balance text-5xl leading-[0.95] sm:text-6xl md:text-7xl">
              Everything Your
              <span className="italic text-gradient-gold"> Shopify Store </span>
              Needs To <span className="italic text-gradient-olive">Scale.</span>
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-4 lg:col-start-9" delay={120}>
            <p className="text-foreground/75 leading-relaxed">
              From store development and conversion optimization to custom apps,
              automation, and advanced integrations, I help brands build a
              complete commerce ecosystem designed for growth.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <Reveal key={s.t} delay={i * 40}>
              <TiltCard className="group h-full rounded-3xl">
                <div className="glass relative h-full rounded-3xl p-6 hover-lift overflow-hidden">
                  <div className="flex items-start justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-2xl bg-accent/10 text-accent ring-1 ring-accent/30 transition-all group-hover:bg-accent group-hover:text-accent-foreground">
                      <s.icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/40">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-8 font-display text-2xl leading-tight">{s.t}</h3>
                  <p className="mt-2 text-sm text-foreground/65 leading-relaxed">{s.d}</p>
                  <div className="mt-6 h-px w-full bg-gradient-to-r from-foreground/15 to-transparent" />
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
