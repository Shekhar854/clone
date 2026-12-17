# Project Memory & Conversation Reminder — The Signage Group

This file serves as a persistent reminder of all design decisions, implemented features, brand assets, and workflow preferences established during development.

---

## 1. Workflow & Deployment Rules (Mandatory)
- **Push Directly to GitHub Every Time:** After every update/change, always stage, commit, and push directly to GitHub (`origin main`) (`https://github.com/Shekhar854/clone.git`).
- **Production Hosting:** Vercel (`https://signage-group.vercel.app`, project `shekharthathera-1067s-projects/clone`).
- **Build Verification:** Run `npm run build` after code changes before pushing to ensure TypeScript and Next.js App Router routes compile cleanly.

---

## 2. Brand Identity & Assets
- **Brand Name:** The Signage Group (`SIGNAGE GROUP`)
- **Color Palette:**
  - Primary Dark Background: `#121417` / `#16181C`
  - Primary Accent Gold: `#F5B82E` (hover/text accent `#D99A16`)
  - Clean Light Surfaces (mega-menus, cards): `#FFFFFF`, `#FBFBFA`, `#F8F7F3`
- **Typography:** `Oswald` (headings/uppercase labels) & `Roboto` (body copy).
- **Favicons & Icons:**
  - `src/app/favicon.ico`, `src/app/icon.svg`, `src/app/apple-icon.png`
  - `public/favicon.ico`, `public/favicon.svg`, `public/apple-touch-icon.png`, `public/icon-192x192.png`, `public/icon-32x32.png`
- **Unified Vector Logo:** `src/components/SignageGroupLogo.tsx` (tight 5px gap between `SIGNAGE` and `GROUP`).
- **Group & Partner Logos (`public/logos/`):**
  - `signage-group-transparent.png`, `signage-group-yellow.png`, `signage-group-yellow-cropped.png`
  - `orbital.png`, `splash.png`, `novaink.png`, `promocare.png`
  - `start-retail.svg`, `shock-innovation.svg`, `asilo.svg`, `robotics.svg`

---

## 3. Navigation & Header Mega-Menus (`src/components/Header.tsx`)
- **Top-Level Navigation Order:** `About` | `What We Do` | `How We Do` | `Group Companies` | `Client` | `Contact Us`
- **Standardized Dropdown Window Size:**
  - Every hover mega-menu uses a strict `h-[506px]` outer container and `h-[380px]` inner content area so switching tabs causes zero layout jumping.
- **What We Do Mega-Menu (8 Segments / Excel Categories):**
  - Clean 3-box layout: Left dynamic photo card, Center interactive category list (`01`–`08`), Right subcategories & CTA.
- **How We Do Mega-Menu:**
  - Clean 3-box white background (`bg-white`) layout with zero element overlap (replaced the earlier dark SVG loop in the dropdown).
  - Left: Dynamic stage photo card (`Stage 01 of 08`–`Stage 08 of 08`).
  - Center: Interactive 8-stage stepper (`Define`, `Design`, `Translate`, `Estimate`, `Prototype`, `Produce`, `Install`, `Maintain & Monitor`).
  - Right: Soft stone (`#FBFBFA`) scope & 3 checkmarked deliverables card.
- **Below-Dropdown Logo Bars:**
  - **Partner Network:** Continuous infinite marquee loop of logos (`Orbital`, `Splash`, `Novaink`, `PromoCare`) with grayscale-to-color hover animation.
  - **Group Companies Row:** Static logo bar displaying `Signage Group` and `PromoCare` repeated 3x in a row with hover illumination.

---

## 4. Pages & Data Architecture

### Home Page (`src/app/page.tsx`)
- Hero (`Hero.tsx`), About (`AboutSection.tsx`), Services & 8-Stage Process Loop (`ServicesSection.tsx` + `ProcessLoop.tsx`), Work (`WorkSection.tsx`), Achievements (`AchievementsSection.tsx`), Quote Band (`QuoteBand.tsx`), Team (`TeamSection.tsx`), Clients (`ClientsSection.tsx`), Get Connected (`GetConnectedSection.tsx`), Contact (`ContactSection.tsx`), Footer (`Footer.tsx`).

### About Page (`src/app/about/page.tsx`, `src/app/about/AboutPageContent.tsx`)
- 8-section layout based on the user's wireframe:
  1. About Hero
  2. Mission
  3. Vision
  4. 45-Year Timeline / History
  5. Where We Are (Footprint & 60,000 sq.ft Mega-Plant)
  6. Visionaries (3 circular portraits)
  7. Team (3 circular portraits)
  8. Advisor (3 circular portraits)

### What We Do (`src/app/what-we-do/page.tsx`, `src/app/what-we-do/[slug]/page.tsx`, `src/data/whatWeDoData.ts`)
- Overview page (`/what-we-do`) displays Hero Banner → 8 Capabilities Grid → Bottom CTA. *(The 8-Stage Turnkey Process Loop section was intentionally removed from `/what-we-do` overview.)*
- **8 Categories in `whatWeDoCategories`:**
  1. `01` Design & Consultancy Services (`design-consultancy-services`)
  2. `02` Architectural Sign & Way Finding Systems (`architectural-signs-wayfinding`)
  3. `03` Traffic & Safety Sign Systems (`traffic-safety-sign-systems`)
  4. `04` Sports & Entertainment Events Look & Feel (`sports-events-branding`)
  5. `05` P.O.P. Displays & Retail Store Build Outs (`pop-displays-retail-buildouts`)
  6. `06` Commercial Graphics / Large Format Digital Printing (`commercial-graphics-large-format`)
  7. `07` Vehicle & Fleet Graphics Branding (`vehicle-fleet-graphics`)
  8. `08` Beautification & Public Art Projects (`beautification-public-art-projects`) — Sub-categories: **Graffiti Street Art**, **Murals**, **Sculptures**, **Horticulture**, Civic Urban Beautification, Smart City Art Landmarks.

### Group Companies Page (`src/app/group-companies/page.tsx`, `src/app/group-companies/GroupCompaniesContent.tsx`, `src/data/groupCompaniesData.ts`)
- Interactive 6-box company selector matching the user's wireframe; clicking any box switches the full company profile below:
  1. Signage India Pvt. Ltd.
  2. PromoCare
  3. Start Retail
  4. Shock Innovation
  5. Asilo
  6. Robotics
