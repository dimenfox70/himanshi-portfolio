import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/Hero";
import { AboutTeaser } from "@/components/sections/AboutTeaser";
import { ServicesSection } from "@/components/sections/Services";
import { FeaturedShopifyProjects } from "@/components/sections/FeaturedShopifyProjects";
import { OngoingWork } from "@/components/sections/OngoingWork";
import { Industries } from "@/components/sections/Industries";
import { Timeline } from "@/components/sections/Timeline";
import { Testimonials } from "@/components/sections/Testimonials";
import { Skills } from "@/components/sections/Skills";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { Marquee } from "@/components/Marquee";
import { loadHomeData } from "@/lib/cms";

export const Route = createFileRoute("/")({
  loader: () => loadHomeData(),
  staleTime: 60_000,
  head: () => ({
    meta: [
      { title: "Shopify Growth Partner | Shopify Development, CRO & Custom Solutions" },
      { name: "description", content: "Helping D2C brands scale through Shopify development, conversion optimization, custom integrations, sales funnels, and growth-focused commerce solutions." },
      { property: "og:title", content: "Shopify Growth Partner | Shopify Development, CRO & Custom Solutions" },
      { property: "og:description", content: "Shopify development, conversion optimization, custom integrations and growth-focused commerce solutions for D2C brands." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  const { hero, projects, testimonials, services, skills } = Route.useLoaderData();
  return (
    <>
      <Hero hero={hero} />
      <AboutTeaser />
      <ServicesSection items={services} />
      <FeaturedShopifyProjects projects={projects} />
      <OngoingWork />
      <Marquee items={["Shopify CRO", "Automation", "Chatbot Integration", "Virtual Try-On Integration", "Development", "Custom Software"]} />
      <Industries />
      <Skills items={skills} />
      <Timeline />
      <Testimonials items={testimonials} />
      <ContactCTA />
    </>
  );
}
