# Creative Portfolio — Build Plan

A cinematic, dark-luxury portfolio for a multidisciplinary designer/AI creator/developer. Olive + forest + matte black + warm beige + gold accent. Built as a multi-route TanStack Start site (not a single-scroll page) so each section is SSR-friendly and SEO-indexable.

## Design system

Update `src/styles.css` with the brand tokens (oklch equivalents):
- `--background` matte black `#111111`
- `--foreground` warm beige `#EAE3D2`
- `--primary` deep olive `#556B2F`
- `--secondary` forest green `#2F3E2C`
- `--accent` gold `#B59A5B`
- `--muted` near-black surface for cards
- Gradients: `--gradient-hero` (olive→forest→black radial), `--gradient-gold` (gold sheen), `--gradient-glass` (translucent olive)
- Shadows: `--shadow-glow` (olive bloom), `--shadow-gold` (gold rim)
- Typography: Inter Tight / Space Grotesk for display, Inter for body, JetBrains Mono for micro-labels (via Google Fonts in `<head>`)
- Custom utilities: `.glass`, `.text-gradient-gold`, `.hover-tilt`, `.cinematic-reveal`
- Tailwind keyframes for fade-up, scale-in, shimmer, float, marquee, gradient-pulse

## Routes (file-based)

```
src/routes/
  __root.tsx           # shell: cursor, nav, footer, page transitions
  index.tsx            # Home (hero + condensed previews of each section)
  work.tsx             # Full project showcase (filterable bento + masonry)
  branding.tsx         # Logo & brand identity showcase
  packaging.tsx        # Packaging + mockup gallery
  development.tsx      # Web/Shopify/CMS/portal projects
  ai.tsx               # AI visuals & video showcase
  about.tsx            # Story, philosophy, timeline
  contact.tsx          # Contact form + socials
```

Each route gets its own `head()` with unique title/description/og tags.

## Shared components

`src/components/`
- `Navigation.tsx` — fixed top, glass blur, animated underline links, gold CTA
- `Footer.tsx` — matte black, oversized wordmark, socials
- `CustomCursor.tsx` — mouse-follow olive glow + scale-on-hover (disabled on touch)
- `PageTransition.tsx` — fullscreen olive curtain on route change
- `Reveal.tsx` — IntersectionObserver wrapper for scroll-triggered fade/slide
- `ParallaxLayer.tsx` — translateY on scroll
- `MagneticButton.tsx` — hover attraction
- `MarqueeRow.tsx` — looping client/skills marquee
- `BentoCard.tsx`, `ProjectCard.tsx`, `LogoCard.tsx`, `MockupCard.tsx`, `ServiceCard.tsx`
- `TiltCard.tsx` — 3D mouse-tilt wrapper
- `SectionLabel.tsx` — mono numbered eyebrow ("01 / WORK")

## Home page composition

1. **Hero** — fullscreen, layered olive→forest radial gradient, animated noise/particles (CSS), floating mockup placeholders with parallax, oversized display headline with staggered word reveal, mono subline, two CTAs (gold primary, ghost secondary), corner meta (location, year, status dot)
2. **About teaser** — split editorial layout, portrait placeholder, large pull-quote
3. **Services bento** — 12 service cards in mixed-size bento grid, hover gold glow + icon motion
4. **Selected work** — 6-tile bento with cinematic imagery, "View all work →"
5. **Logo strip** — marquee of brand monograms
6. **AI showcase teaser** — dark panel with neon-olive grid, looping placeholder visuals
7. **Timeline highlight** — horizontal scrolling year-in-review
8. **Testimonials** — minimal stacked quotes with gold accent
9. **Contact CTA** — fullscreen olive gradient with magnetic button

## Subpage compositions (brief)

- **work.tsx**: filter chips (All / Branding / Web / Packaging / AI / CMS), animated masonry grid, hover reveals title + tag
- **branding.tsx**: logo grid on matte black, each card flips to show variations + palette + mockup
- **packaging.tsx**: large bento with tilt-on-hover mockup cards, fullscreen lightbox modal
- **development.tsx**: browser-frame mockups, tech stack chips, before/after slider component
- **ai.tsx**: dark grid background, glowing card surfaces, video placeholders with play state
- **about.tsx**: editorial story, philosophy pillars, vertical timeline with sticky year markers
- **contact.tsx**: glass card form (name/email/project/message), social row, large wordmark footer

## Images

Use `imagegen` (fast tier) to produce ~10 hero/section visuals stored in `src/assets/`:
- Hero ambient gradient atmosphere
- 3 packaging mockups (bottle, box, cosmetic)
- 2 brand identity mood boards
- 2 web/dashboard mockups
- 2 AI cinematic stills
- Portrait silhouette for about

## Interactions

- Smooth scroll via CSS `scroll-behavior` + `scroll-padding`
- All reveals via IntersectionObserver hook (no GSAP dependency — keep bundle small)
- Cursor + magnetic + tilt implemented with pointer events
- Page transitions via overlay component keyed on `useLocation`
- Respect `prefers-reduced-motion`

## SEO & a11y

- Per-route `head()` metadata
- Semantic landmarks, single H1 per route, alt text on all images
- Focus rings using gold token
- Color contrast checked against beige-on-black

## Out of scope (ask before adding)

- Real CMS / contact form backend (form will be presentational; wiring to Lovable Cloud can be a follow-up)
- Real client testimonials/logos (placeholders used)
- Video generation (static stills only)

Ready to build on approval.