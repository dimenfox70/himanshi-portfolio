# Projects — Content Worksheet

List and write about your real projects here. Fill in the fields under each
project, add as many new ones as you like (copy a blank template), then hand
this file back and the projects will be wired into the site.

---

## How projects show up on the site

| Where | File | What it shows | Fields used |
|-------|------|---------------|-------------|
| **Work gallery** (main list) | `src/routes/work.tsx` | Filterable grid of all projects | Title, Client, Category, Year, Image |
| **Home — Featured** | `src/components/sections/FeaturedWork.tsx` | 6 highlighted projects | Title, Tag, Year, Image, Link |
| **Development case studies** | `src/routes/development.tsx` | Detailed build write-ups | Title, Type, Tech stack, Summary, Image |
| **Branding** | `src/routes/branding.tsx` | Identity/logo projects | Name, Industry, Monogram, Concept |
| **Packaging** | `src/routes/packaging.tsx` | Packaging mockups | Title, Category, Image |
| **AI Lab** | `src/routes/ai.tsx` | Reels / video work | Title, Duration, Tag, Image |

> Note: the Work filter categories are currently **Branding, Packaging, Web,
> CMS, AI, Campaign**. Since the studio is now Shopify-focused, tell me if you
> want these changed to e.g. **Shopify, CRO, Custom Dev, Integrations,
> Migration, Subscriptions** and I'll update the filters.

## Field reference

- **Title** — project or brand name (card heading). Keep it short, ~5–22 chars.
- **Client** — who it was for / the brand category (e.g. "DTC fashion"). ~8–22 chars.
- **Category** — one filter tag (see list above).
- **Year** — e.g. `2025`.
- **Card summary** — one line shown on cards. Aim for ~60–95 chars.
- **About** — your full write-up (challenge, what you built, results). Any length.
- **Live URL** — link to the live store/case study (optional).
- **Image file** — drop the image into `src/assets/` and put the filename here
  (e.g. `maison-noir.jpg`). Leave blank to reuse an existing placeholder image.
- **Featured on home?** — `yes` to also show it in the Home highlights.

---

# 1) Work gallery  (`src/routes/work.tsx`)

The main project list. Below are the current placeholder entries — overwrite
them with your real projects, and copy the BLANK template to add more.

### P01
- Title:           Lèon & Sons
- Client:          Hospitality group
- Category:        Branding
- Year:            2026
- Card summary:    
- Live URL:        
- Image file:      brand-identity.jpg
- Featured home:   yes
- About:
  

### P02
- Title:           Aurora Reel
- Client:          Campaign film
- Category:        AI
- Year:            2026
- Card summary:    
- Live URL:        
- Image file:      ai-still-1.jpg
- Featured home:   yes
- About:
  

### P03
- Title:           Verde 33
- Client:          Fragrance
- Category:        Packaging
- Year:            2026
- Card summary:    
- Live URL:        
- Image file:      pack-bottle.jpg
- Featured home:   yes
- About:
  

### P04
- Title:           Maison Noir
- Client:          DTC fashion
- Category:        Web
- Year:            2025
- Card summary:    
- Live URL:        
- Image file:      web-shopify.jpg
- Featured home:   yes
- About:
  

### P05
- Title:           Atlas Portal
- Client:          Travel SaaS
- Category:        CMS
- Year:            2025
- Card summary:    
- Live URL:        
- Image file:      web-dashboard.jpg
- Featured home:   yes
- About:
  

### P06
- Title:           Olív Skincare
- Client:          Beauty
- Category:        Packaging
- Year:            2026
- Card summary:    
- Live URL:        
- Image file:      pack-cosmetic.jpg
- Featured home:   yes
- About:
  

### P07
- Title:           Neon Editorial
- Client:          AI imagery
- Category:        AI
- Year:            2026
- Card summary:    
- Live URL:        
- Image file:      ai-still-2.jpg
- Featured home:   no
- About:
  

### P08
- Title:           Field of Vision
- Client:          OOH campaign
- Category:        Campaign
- Year:            2026
- Card summary:    
- Live URL:        
- Image file:      billboard.jpg
- Featured home:   no
- About:
  

### P09
- Title:           Maison B.
- Client:          Retail identity
- Category:        Branding
- Year:            2025
- Card summary:    
- Live URL:        
- Image file:      pack-bag.jpg
- Featured home:   no
- About:
  

### P10
- Title:           Cèdre Edition
- Client:          Packaging
- Category:        Packaging
- Year:            2025
- Card summary:    
- Live URL:        
- Image file:      pack-box.jpg
- Featured home:   no
- About:
  

### BLANK TEMPLATE — copy for each new project
- Title:           
- Client:          
- Category:        
- Year:            
- Card summary:    
- Live URL:        
- Image file:      
- Featured home:   
- About:
  

---

# 2) Development case studies  (`src/routes/development.tsx`)

Richer build write-ups (with tech stack). Overwrite the current 4 or add more.

### DEV01
- Title:        Maison Noir
- Type:         Shopify storefront
- Tech stack:   Shopify Hydrogen, TypeScript, Sanity
- Summary:      Headless storefront with custom checkout and editorial PDPs. 4× conversion vs prior theme.
- Live URL:     
- Image file:   web-shopify.jpg
- About:
  

### DEV02
- Title:        Atlas Travel Portal
- Type:         Custom CMS · Travel
- Tech stack:   Next.js, Postgres, Stripe Connect
- Summary:      Multi-tenant B2B booking portal with admin, agent and supplier roles.
- Live URL:     
- Image file:   web-dashboard.jpg
- About:
  

### DEV03
- Title:        Helix Admin
- Type:         Internal tools dashboard
- Tech stack:   React, tRPC, Drizzle
- Summary:      Operations console for a logistics startup — reports, RBAC, audit trail.
- Live URL:     
- Image file:   web-dashboard.jpg
- About:
  

### DEV04
- Title:        Cèdre Commerce
- Type:         Headless commerce
- Tech stack:   Astro, Shopify Storefront API
- Summary:      Ultra-light marketing + commerce hybrid. 98 PageSpeed across devices.
- Live URL:     
- Image file:   web-shopify.jpg
- About:
  

### BLANK TEMPLATE — copy for each new case study
- Title:        
- Type:         
- Tech stack:   
- Summary:      
- Live URL:     
- Image file:   
- About:
  

---

# 3) Branding projects  (`src/routes/branding.tsx`)

Identity work shown as monogram cards.

### BR01
- Name:       Lèon & Sons
- Industry:   Hospitality
- Monogram:   L&S
- Concept:    Heritage hospitality reimagined through serif geometry.

### BR02
- Name:       Verde 33
- Industry:   Fragrance
- Monogram:   V33
- Concept:    Numerals as identity — minimal, scientific, intimate.

### BR03
- Name:       Maison Noir
- Industry:   Fashion
- Monogram:   MN
- Concept:    Quiet luxury, sharp counters, black-on-black system.

### BR04
- Name:       Olív
- Industry:   Skincare
- Monogram:   OL
- Concept:    Botanical typography meets clinical layout grids.

### BR05
- Name:       Atlas
- Industry:   Travel SaaS
- Monogram:   AT
- Concept:    Cartographic monogram inspired by old shipping routes.

### BR06
- Name:       Cèdre
- Industry:   Wellness
- Monogram:   C·
- Concept:    Singular letter, infinite product extensions.

### BR07
- Name:       Aurora
- Industry:   AI studio
- Monogram:   A∞
- Concept:    Glyphs as data — identity that mutates per channel.

### BR08
- Name:       Maison B.
- Industry:   Retail
- Monogram:   B.
- Concept:    Single-letter mark, gold foiled across collateral.

### BLANK TEMPLATE
- Name:       
- Industry:   
- Monogram:   
- Concept:    

---

# 4) Packaging projects  (`src/routes/packaging.tsx`)

### PK01
- Title:      Verde 33
- Category:   Fragrance bottle
- Image file: pack-bottle.jpg

### PK02
- Title:      Olív Set
- Category:   Cosmetic system
- Image file: pack-cosmetic.jpg

### PK03
- Title:      Cèdre Edition
- Category:   Rigid box
- Image file: pack-box.jpg

### PK04
- Title:      Maison B.
- Category:   Retail bag
- Image file: pack-bag.jpg

### PK05
- Title:      Field of Vision
- Category:   OOH campaign
- Image file: billboard.jpg

### BLANK TEMPLATE
- Title:      
- Category:   
- Image file: 

---

# 5) AI Lab reels  (`src/routes/ai.tsx`)

### AI01
- Title:      Aurora Reel
- Duration:   01:24
- Tag:        Brand film
- Image file: ai-still-1.jpg

### AI02
- Title:      Neon Editorial
- Duration:   00:48
- Tag:        Editorial
- Image file: ai-still-2.jpg

### AI03
- Title:      Liquid Gold
- Duration:   00:36
- Tag:        Concept
- Image file: ai-still-1.jpg

### AI04
- Title:      Verdant Hours
- Duration:   02:10
- Tag:        Campaign
- Image file: ai-still-2.jpg

### BLANK TEMPLATE
- Title:      
- Duration:   
- Tag:        
- Image file: 

---

## Adding images

1. Put image files in `src/assets/` (jpg, png or webp).
2. Use clear lowercase names, e.g. `acme-store.jpg`.
3. Write the exact filename on the project's `Image file:` line.
4. Recommended size: ~1600px wide, landscape, optimized/compressed.
