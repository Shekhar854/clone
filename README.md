# Brooklyn Demo 1 — One-Page Agency Site Recreation

A pixel-faithful recreation of the iconic one-page agency site **"Brooklyn" (Demo 1)**, built using **Next.js 15 App Router**, **TypeScript**, **Tailwind CSS**, and the **Motion** library (`motion/react`) for all animations.

---

## 🚀 Features & Architecture

- **Pixel-Faithful Design System**:
  - Accent Yellow (`#F5B82E`) & Dark theme (`#121417` / `#16181B`) tokens.
  - Section Box Titles in **Oswald** (700 Uppercase) with thick rectangular borders (black on light sections, white on dark sections).
  - Body copy in **Roboto** and **Open Sans** via `next/font/google`.
- **Motion Animation Specs (`ANIMATIONS.md`)**:
  - **Sticky Header**: Fixed navigation with logo color transition (`fill-white` → `fill-black`), backdrop shadow, and scroll-spy active section highlighting.
  - **Hero Rotating Headline**: `AnimatePresence` mode="wait" rotating between *"LEADER IN DESIGN"* and *"WE ARE BROOKLYN"* with vertical slide + fade.
  - **Parallax Background Layers**: Multi-layer depth scrolling using `useScroll` + `useTransform` + `useSpring` across Quote, Achievements, Services, Get Connected, and Contact sections.
  - **Number Counters**: Smooth animated counters (`3.000 H`, `40.000+`, `17.`) using `animate()` from `motion/react` when scrolled into view.
  - **Interactive Portfolio Grid**: Dynamic reflow filtering (`ALL`, `SLIDE UP`, `SEPERATE PAGE`, `LIGHT BOX`, `VIDEO`), inline expanding detail panel, image lightbox modal, and video modal.
  - **Testimonial Slider**: Directional motion transitions with touch drag/swipe support (`drag="x"`).
  - **Contact Form**: Built with `react-hook-form` and `zod` schema validation, with dark translucent glassmorphism inputs.
  - **Accessibility & Reduced Motion**: Full `useReducedMotion()` fallback support.

---

## 🛠️ Stack & Dependencies

- **Framework**: Next.js 15 (App Router, TypeScript)
- **Animation**: `motion` (`motion/react`)
- **Styling**: Tailwind CSS v4
- **Form & Validation**: `react-hook-form` + `zod` + `@hookform/resolvers`
- **Fonts**: `next/font/google` (Oswald, Roboto, Open Sans)

---

## 💻 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Production Build & Test
```bash
npm run build
npm run start
```

---

## 📂 Project Structure

```
├── ANIMATIONS.md             # Recorded animation timing & motion specifications
├── src/
│   ├── app/
│   │   ├── globals.css       # Global styles & design tokens
│   │   ├── layout.tsx        # Root layout with google fonts
│   │   ├── page.tsx          # Main assembly of 12 section components
│   │   └── heroes/[slug]/    # Dynamic stub route for hero dropdown links
│   └── components/
│       ├── Header.tsx        # Sticky header, dropdowns, scroll-spy & mobile drawer
│       ├── Hero.tsx          # 100vh hero section with rotating headline & chevron
│       ├── SectionTitle.tsx  # Reusable rectangular box title & subtitle component
│       ├── AboutSection.tsx  # 3x2 grid with SVG line icons
│       ├── QuoteBand.tsx     # Parallax quote section
│       ├── TeamSection.tsx   # 4 square portraits with hover overlay & socials
│       ├── AchievementsSection.tsx # Parallax animated number counters & contact rules
│       ├── ServicesSection.tsx     # Notched dark icon tiles & service columns
│       ├── WorkSection.tsx         # Animated filter grid, slide-up panel & lightbox
│       ├── GetConnectedSection.tsx # Social platforms with hover scaling circles
│       ├── ClientsSection.tsx      # Testimonial slider with touch swipe & logo bar
│       ├── ContactSection.tsx      # Address panel & react-hook-form contact form
│       ├── Footer.tsx              # 4-column footer & bottom copyright bar
│       ├── SocialIcons.tsx         # Clean inline SVG social icon components
│       └── BackToTop.tsx           # Floating back-to-top button
```
