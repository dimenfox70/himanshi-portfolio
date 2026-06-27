import webShopify from "@/assets/web-shopify.jpg";
import webDashboard from "@/assets/web-dashboard.jpg";
import packBox from "@/assets/pack-box.jpg";
import meSooYumImg from "@/assets/Mesooyum.png";
import drasImg from "@/assets/Dras.png";
import visionistaImg from "@/assets/visionista-eyewear.jpeg";
import houseOfSereneImg from "@/assets/House-of-serene.jpg";
import nippyJewelImg from "@/assets/Nippy-jewel.jpg";
import gemlabImg from "@/assets/gemlab.jpg";
import vertisImg from "@/assets/vertislogo.jpg";

import meSooYumHome from "@/assets/case-study/mesooyum/Home page.png";
import meSooYumProduct from "@/assets/case-study/mesooyum/product-page.png";
import meSooYumProductDetail from "@/assets/case-study/mesooyum/product-detail-page.png";
import meSooYumRecipe from "@/assets/case-study/mesooyum/Recipe-page.png";
import meSooYumStory from "@/assets/case-study/mesooyum/Our-story.png";
import meSooYumNewsletter from "@/assets/case-study/mesooyum/News-letter-form.png";
import meSooYumCover from "@/assets/case-study/mesooyum/Mesooyum.png";

import visionistaHome from "@/assets/case-study/visionista/Home-page.png";
import visionistaShop from "@/assets/case-study/visionista/shop-page.png";
import visionistaProduct from "@/assets/case-study/visionista/Product detail page.png";
import visionistaShot1 from "@/assets/case-study/visionista/WhatsApp Image 2026-06-21 at 12.17.33 AM.jpeg";
import visionistaShot2 from "@/assets/case-study/visionista/WhatsApp Image 2026-06-21 at 12.19.59 AM.jpeg";
import visionistaShot3 from "@/assets/case-study/visionista/WhatsApp Image 2026-06-21 at 12.20.10 AM.jpeg";
import visionistaShot4 from "@/assets/case-study/visionista/WhatsApp Image 2026-06-21 at 12.20.51 AM.jpeg";
import visionistaShot5 from "@/assets/case-study/visionista/WhatsApp Image 2026-06-21 at 12.21.12 AM.jpeg";
import visionistaShot6 from "@/assets/case-study/visionista/WhatsApp Image 2026-06-21 at 12.21.25 AM.jpeg";

import gemlabHome from "@/assets/case-study/Gem-lab/Home.png";
import gemlabGemstone from "@/assets/case-study/Gem-lab/Get-right-gemstone.png";
import gemlabStores from "@/assets/case-study/Gem-lab/Noida-stores.png";
import gemlabAbout from "@/assets/case-study/Gem-lab/about-us.png";

import sereneHome from "@/assets/case-study/House of serene/Home=page.png";
import sereneShop from "@/assets/case-study/House of serene/shop-page.png";
import sereneServices from "@/assets/case-study/House of serene/services.png";
import sereneStory from "@/assets/case-study/House of serene/ou-story.png";
import sereneDesign1 from "@/assets/case-study/House of serene/Design-1.jpeg";
import sereneDesign2 from "@/assets/case-study/House of serene/Design-2.jpeg";
import sereneDesign3 from "@/assets/case-study/House of serene/Design-3.jpeg";
import sereneDesign4 from "@/assets/case-study/House of serene/Design-4.jpeg";

export type GalleryShot = { label: string; img: string };
export type Outcome = { title: string; desc: string };
export type Highlight = { title: string; desc?: string };
export type StoryBlock = { label: string; body: string };
export type SocialPost = { url?: string; caption?: string; tag?: string; img?: string };

/** Drives which showcase layout the detail page renders. */
export type ProjectKind =
  | "shopify"
  | "social"
  | "cinematography"
  | "branding"
  | "ai";

export type Project = {
  slug: string;
  name: string;
  industry: string;
  /** Client/brand name (CMS-managed). */
  client?: string;
  year: string;
  summary: string;
  thumbnail: string;
  /** Large hero image on the detail page (defaults to thumbnail). */
  cover?: string;
  featured?: boolean;
  liveUrl?: string;
  duration: string;
  /** Single "Challenge" narrative (CMS-managed). */
  challenge?: string;
  /** Layout selector — defaults to "shopify". */
  kind: ProjectKind;
  services: string[];
  highlights: string[];
  results: string[];

  // Shopify case-study layout (optional for non-shopify kinds)
  overview?: { requirements: string; goals: string; challenges: string };
  solution?: { title: string; desc: string }[];
  gallery?: GalleryShot[];
  features?: string[];
  tech?: string[];
  outcomes?: Outcome[];

  // Social Media Marketing layout
  social?: { instagramUrl?: string; posts: SocialPost[] };

  // Cinematography storytelling layout
  cinematography?: { highlightCards: Highlight[]; story: StoryBlock[] };

  // Branding identity layout
  branding?: { deliverables: Highlight[]; gallery?: GalleryShot[] };

  // AI product overview layout
  ai?: { features: Highlight[]; tech?: string[] };
};

const TECH_FULL = [
  "Shopify",
  "Liquid",
  "JavaScript",
  "HTML",
  "CSS",
  "GraphQL",
  "Shopify Admin API",
  "Shopify Storefront API",
];

const FEATURES_DEFAULT = [
  "Custom Liquid Development",
  "Bundle Builder",
  "Subscription System",
  "Razorpay Integration",
  "Stripe Integration",
  "Inventory Sync",
  "Custom App Logic",
  "Automated Workflows",
];

const OUTCOMES_DEFAULT: Outcome[] = [
  { title: "Improved User Experience", desc: "A cleaner, more intuitive journey from landing to checkout." },
  { title: "Better Mobile Experience", desc: "Mobile-first layouts tuned for thumb-friendly shopping." },
  { title: "Faster Store Speed", desc: "Lean theme code and optimised media improved load times." },
  { title: "Improved Customer Journey", desc: "Clearer paths shortened the route to purchase." },
  { title: "Higher Conversion Potential", desc: "Reduced friction at every step of the funnel." },
];

// Placeholder store-screen gallery built from the project image + sample shots.
// Swap these for real store screenshots in src/assets when available.
function storeGallery(thumb: string): GalleryShot[] {
  return [
    { label: "Homepage", img: thumb },
    { label: "Collection Page", img: webShopify },
    { label: "Product Page", img: webDashboard },
    { label: "Cart", img: packBox },
    { label: "Checkout", img: webShopify },
    { label: "Mobile", img: webDashboard },
  ];
}

function makeProject(opts: {
  slug: string;
  name: string;
  industry: string;
  year: string;
  summary: string;
  thumbnail: string;
  services: string[];
  results: string[];
  cover?: string;
  gallery?: GalleryShot[];
}): Project {
  return {
    ...opts,
    kind: "shopify",
    duration: "6–10 weeks",
    highlights: opts.services,
    liveUrl: "https://example.com",
    overview: {
      requirements: `${opts.name} needed a Shopify store that captured their ${opts.industry} brand and converted far better than their previous setup.`,
      goals: "Elevate the brand, lift conversion, and ship a fast, scalable storefront that's easy to manage.",
      challenges: "Translating a distinct brand into a flexible theme while keeping the store fast on mobile.",
    },
    solution: [
      { title: "Shopify Build", desc: "A custom, brand-led theme architecture engineered for growth." },
      { title: "Custom Liquid", desc: "Bespoke sections and components tailored to the catalog." },
      { title: "CRO Pass", desc: "Reworked PDP, cart, and checkout around tested conversion patterns." },
      { title: "Performance", desc: "Optimised media and lean code for strong Core Web Vitals." },
    ],
    gallery: opts.gallery ?? storeGallery(opts.thumbnail),
    features: FEATURES_DEFAULT,
    tech: TECH_FULL,
    outcomes: OUTCOMES_DEFAULT,
  };
}

export const projects: Project[] = [
  {
    slug: "me-soo-yum",
    name: "Me Soo Yum",
    industry: "FMCG • Food & Beverage",
    year: "2026",
    summary:
      "A high-converting Shopify experience built for a premium Asian condiments brand, featuring custom bundle builders, personalized gift boxes, subscription-ready architecture, and conversion-focused shopping journeys.",
    thumbnail: meSooYumImg,
    cover: meSooYumHome,
    featured: true,
    kind: "shopify",
    liveUrl: "https://example.com",
    duration: "Shopify Growth",
    services: ["Shopify Development", "Custom Liquid", "Bundle Builder", "CRO", "Subscription Setup"],
    highlights: ["Shopify Development", "Custom Liquid", "Bundle Builder", "CRO", "Subscription Setup"],
    results: ["Custom Product Experience", "Higher Average Order Value", "Mobile Optimized", "Faster Shopping Journey"],
    overview: {
      requirements:
        "Me Soo Yum needed a premium storefront that could showcase a growing condiments range and support gifting and bundles.",
      goals:
        "Lift average order value with bundles and gift boxes, prepare for subscriptions, and create a conversion-focused journey.",
      challenges:
        "Building a flexible bundle and gift-box experience while keeping the store fast and the brand feeling premium.",
    },
    solution: [
      { title: "Bundle Builder", desc: "Custom build-a-box and gift-box experiences with dynamic pricing." },
      { title: "Subscription-Ready", desc: "Architecture prepared for recurring orders and replenishment." },
      { title: "Custom Liquid", desc: "Bespoke sections for storytelling, recipes, and product education." },
      { title: "CRO Pass", desc: "Conversion-focused PDP, cart, and checkout flows." },
    ],
    gallery: [
      { label: "Homepage", img: meSooYumHome },
      { label: "Collection Page", img: meSooYumProduct },
      { label: "Product Page", img: meSooYumProductDetail },
      { label: "Recipe Page", img: meSooYumRecipe },
      { label: "Our Story", img: meSooYumStory },
      { label: "Newsletter", img: meSooYumNewsletter },
      { label: "Brand Cover", img: meSooYumCover },
    ],
    features: FEATURES_DEFAULT,
    tech: TECH_FULL,
    outcomes: [
      { title: "Custom Product Experience", desc: "Bundles and gift boxes tailored to how customers shop." },
      { title: "Higher Average Order Value", desc: "Curated bundles encouraged larger baskets." },
      { title: "Mobile Optimized", desc: "A smooth, fast experience on every device." },
      { title: "Faster Shopping Journey", desc: "Fewer steps from discovery to checkout." },
      { title: "Improved Customer Journey", desc: "Guided storytelling that built trust and intent." },
    ],
  },
  makeProject({
    slug: "dras",
    name: "Dras",
    industry: "Fashion & Apparel",
    year: "2026",
    summary:
      "A modern Shopify storefront for a contemporary apparel label, with editorial collections and a frictionless mobile checkout.",
    thumbnail: drasImg,
    services: ["Shopify Development", "Custom Liquid", "CRO", "Performance Optimization"],
    results: ["Improved UX", "Faster Store", "Mobile Optimized"],
  }),
  makeProject({
    slug: "visionista",
    name: "Visionista",
    industry: "Eyewear & Optical",
    year: "2026",
    summary:
      "A Shopify eyewear store with a guided product experience, lens options, and a conversion-led product page.",
    thumbnail: visionistaImg,
    cover: visionistaHome,
    services: ["Shopify Development", "Custom Liquid", "Bundle Builder", "CRO"],
    results: ["Custom Product Experience", "Mobile Optimized", "Higher AOV"],
    gallery: [
      { label: "Homepage", img: visionistaHome },
      { label: "Shop Page", img: visionistaShop },
      { label: "Product Page", img: visionistaProduct },
      { label: "Store Screen", img: visionistaShot1 },
      { label: "Store Screen 2", img: visionistaShot2 },
      { label: "Store Screen 3", img: visionistaShot3 },
      { label: "Store Screen 4", img: visionistaShot4 },
      { label: "Store Screen 5", img: visionistaShot5 },
      { label: "Store Screen 6", img: visionistaShot6 },
    ],
  }),
  makeProject({
    slug: "house-of-serene",
    name: "House of Serene",
    industry: "Wellness & Lifestyle",
    year: "2025",
    summary:
      "A calm, subscription-ready Shopify store for a wellness and lifestyle brand, designed to grow repeat revenue.",
    thumbnail: houseOfSereneImg,
    cover: sereneHome,
    services: ["Shopify Development", "Subscription Setup", "CRO", "Performance Optimization"],
    results: ["Improved UX", "Higher AOV", "Mobile Optimized"],
    gallery: [
      { label: "Homepage", img: sereneHome },
      { label: "Shop Page", img: sereneShop },
      { label: "Services", img: sereneServices },
      { label: "Our Story", img: sereneStory },
      { label: "Design Detail", img: sereneDesign1 },
      { label: "Design Detail 2", img: sereneDesign2 },
      { label: "Design Detail 3", img: sereneDesign3 },
      { label: "Design Detail 4", img: sereneDesign4 },
    ],
  }),
  {
    slug: "nippy-jewel",
    name: "Nippy Jewel",
    industry: "Social Media Marketing",
    year: "2025",
    summary:
      "Social-first brand growth for a jewelry label — content strategy, creative design, and community building that turned the feed into a storefront.",
    thumbnail: nippyJewelImg,
    kind: "social",
    duration: "Ongoing · Social Growth",
    services: ["Social Media Management", "Creative Design", "Content Strategy", "Brand Growth"],
    highlights: ["Social Media Management", "Creative Design", "Content Strategy"],
    results: ["Brand Growth", "Engaged Community", "Consistent Content"],
    social: {
      // Add the brand's Instagram profile URL here to surface the "Visit Instagram" button.
      instagramUrl: "",
      posts: [
        { url: "https://www.instagram.com/p/DXZbduogaxz/" },
        { url: "https://www.instagram.com/p/DWTyIV4geR4/" },
        { url: "https://www.instagram.com/p/DSM38m7AY3J/" },
        { url: "https://www.instagram.com/p/DR18mZIAVwB/" },
        { url: "https://www.instagram.com/p/DR12sPyAUXf/" },
        { url: "https://www.instagram.com/p/DSkU7w_AWHb/" },
        { url: "https://www.instagram.com/p/DS2PPUAgbSR/" },
        { url: "https://www.instagram.com/p/DTIhhRNAVVW/" },
      ],
    },
  },
  makeProject({
    slug: "gemlab",
    name: "GemLab",
    industry: "Jewelry & Gems",
    year: "2025",
    summary:
      "A Shopify Plus build for a fine gems and jewelry house, with a custom configurator and secure high-value checkout.",
    thumbnail: gemlabImg,
    cover: gemlabHome,
    services: ["Shopify Plus", "Custom Liquid", "Payment Gateway", "Performance Optimization"],
    results: ["Custom Product Experience", "Faster Store", "Custom Checkout"],
    gallery: [
      { label: "Homepage", img: gemlabHome },
      { label: "Gemstone Finder", img: gemlabGemstone },
      { label: "Store Locator", img: gemlabStores },
      { label: "About", img: gemlabAbout },
    ],
  }),
  {
    slug: "vertis-infrastructure",
    name: "Vertis Infra",
    industry: "Infrastructure Cinematography",
    year: "2024",
    summary:
      "A cinematic infrastructure film — a 20-hour highway shoot blending aerial drone coverage with ground cinematography for a commercial production.",
    thumbnail: vertisImg,
    kind: "cinematography",
    duration: "20-Hour Highway Shoot",
    services: ["Aerial Drone Footage", "Ground Cinematography", "Commercial Production", "Post-Production"],
    highlights: ["Drone Footage", "Ground Cinematography", "Commercial Production"],
    results: ["Highway Coverage", "Professional Drone Footage", "Commercial Production"],
    cinematography: {
      highlightCards: [
        { title: "20 Hours", desc: "Continuous production across day and night." },
        { title: "Highway Coverage", desc: "The full corridor captured end to end." },
        { title: "Professional Drone Footage", desc: "Aerial coverage conveying scale and motion." },
        { title: "Ground Cinematography", desc: "Cinematic ground-level storytelling." },
        { title: "Commercial Production", desc: "Broadcast-ready commercial output." },
      ],
      story: [
        {
          label: "Challenge",
          body: "Capture the full scale of a working highway corridor in a single production window — without disrupting live traffic — and turn raw infrastructure into a cinematic, commercial-grade story.",
        },
        {
          label: "Planning",
          body: "We mapped the route, scouted vantage points, and built a shot list balancing sweeping aerial passes with intimate ground detail. Drone corridors, timing, and safety windows were locked before a single frame was shot.",
        },
        {
          label: "Production",
          body: "Across a 20-hour shoot we ran parallel aerial and ground units, chasing golden hour, blue hour, and night light to give the edit a full emotional range from dawn to dusk.",
        },
        {
          label: "Execution",
          body: "Footage was graded for a premium, filmic look and cut into a commercial narrative — pacing scale against human detail to make the infrastructure feel monumental yet human.",
        },
      ],
    },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProject(): Project {
  return projects.find((p) => p.featured) ?? projects[0];
}

/** Previous/next for detail-page navigation (wraps around). */
export function getAdjacentProjects(slug: string): { prev: Project; next: Project } {
  const i = Math.max(0, projects.findIndex((p) => p.slug === slug));
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];
  return { prev, next };
}
