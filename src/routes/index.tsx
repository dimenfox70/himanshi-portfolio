import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/Hero";
import { AboutTeaser } from "@/components/sections/AboutTeaser";
import { ServicesSection } from "@/components/sections/Services";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { AITeaser } from "@/components/sections/AITeaser";
import { Timeline } from "@/components/sections/Timeline";
import { Testimonials } from "@/components/sections/Testimonials";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { Marquee } from "@/components/Marquee";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Studio Aurelis — Brand, Build, Intelligence" },
      { name: "description", content: "Multidisciplinary creative studio crafting premium brand systems, immersive websites, CMS portals and cinematic AI visuals." },
      { property: "og:title", content: "Studio Aurelis — Brand, Build, Intelligence" },
      { property: "og:description", content: "Premium brand systems, immersive websites, CMS portals and cinematic AI visuals." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <AboutTeaser />
      <ServicesSection />
      <FeaturedWork />
      <Marquee items={["Branding", "Shopify", "CMS", "AI Films", "Packaging", "UI / UX", "Motion", "Travel Portals"]} />
      <AITeaser />
      <Timeline />
      <Testimonials />
      <ContactCTA />
    </>
  );
}
