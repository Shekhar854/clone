# Brooklyn Demo 1 — Motion & Animation Specifications

This document outlines all exact animation parameters, transitions, scroll behaviors, and hover states observed from the official Brooklyn (Demo 1) WordPress theme specification and screenshots.

---

## 1. Sticky Header Transition
- **Trigger**: Scroll Y > 80px (or scrolled past Hero top threshold)
- **Background**: `transparent` → `#FFFFFF`
- **Box Shadow**: `none` → `0 4px 20px rgba(0,0,0,0.06)`
- **Header Height**: `80px` → `64px`
- **Text Color**: `#FFFFFF` (over Hero) → `#121417` (sticky mode)
- **Logo Color**: `#FFFFFF` → `#121417` (SVG fill transition)
- **Active Scroll-Spy Nav**: Accent Yellow (`#F5B82E`) text color
- **Transition Duration**: `300ms ease-in-out`

---

## 2. Hero Section Animations
- **Eyebrow ("BROOKLYN 2018 EDITION")**:
  - Fade-in + translateY(`20px` → `0px`), duration `0.6s`, ease `"easeOut"`
  - Yellow underline bar expands width `0` → `100%` over `0.5s`
- **Rotating Headline ("LEADER IN DESIGN" ↔ "WE ARE BROOKLYN")**:
  - `AnimatePresence` with `mode="wait"`
  - Exit: opacity `1` → `0`, translateY `0` → `-20px`, duration `0.4s`
  - Enter: opacity `0` → `1`, translateY `20px` → `0`, duration `0.4s`
  - Rotation Interval: `3500ms`
- **Hero Subtitle & CTA Button**:
  - Staggered delay: eyebrow `0.0s`, headline `0.2s`, subtitle `0.4s`, CTA `0.6s`
  - Fade-in + translateY(`20px` → `0px`)
- **Bouncing Chevron**:
  - Keyframes Y: `[0, 10, 0]`, duration `2.0s`, repeat `Infinity`, easing `"easeInOut"`

---

## 3. Section Titles & Scroll-Triggered Entrance
- **Box Title Styling**:
  - Font: Oswald 700 Uppercase, letter spacing `0.1em`
  - Border: `3px solid #121417` (light sections) / `3px solid #FFFFFF` (dark sections)
  - Display: Inline-block with padded container (`16px 32px`)
- **Scroll Entrance**:
  - Target: `whileInView`, `viewport={{ once: true, amount: 0.25 }}`
  - Animation: opacity `0` → `1`, translateY(`40px` → `0px`), duration `0.6s`, easing `[0.215, 0.61, 0.355, 1]` (cubic-bezier easeOutCubic)
  - Stagger Children: `0.1s` per grid element

---

## 4. Parallax Background Layers
- **Hook**: `useScroll({ target: containerRef, offset: ["start end", "end start"] })`
- **Transform**: `useTransform(scrollYProgress, [0, 1], ["-15%", "15%"])`
- **Smoothing**: `useSpring(transform, { damping: 25, stiffness: 120 })`
- **Dark Overlay**: `bg-black/65` to `bg-black/75` across quote/achievements/services/contact parallax bands
- **Reduced Motion Support**: `useReducedMotion()` fallback sets static background Y position to `0%`.

---

## 5. Achievements / Number Counters
- **Trigger**: Section enters viewport (`inView`)
- **Counter Engine**: `animate(0, targetValue, { duration: 2.0, ease: "easeOut" })`
- **Formatting**:
  - `3.000 H` (3000 formatted with dot separator + H suffix)
  - `40.000+` (40000 formatted with dot separator + + suffix)
  - `17.` (17 with trailing dot)
- **Label Entrance**: Icon & label fade in with delay `0.3s` after counter starts.

---

## 6. Team Cards & Hover States
- **Card Container**: `relative overflow-hidden aspect-square`
- **Image Hover**: `whileHover={{ scale: 1.06 }}` with duration `0.4s easeOut`
- **Overlay Fade**: Opacity `0` → `0.92`, background `#121417`
- **Content Reveal**: Name & role slide up from `translateY(15px)` → `0px`, duration `0.3s`
- **Social Icons**: Staggered fade + scale `0.8` → `1.0` (delay `0.05s` between icons)

---

## 7. Services Section
- **Tile Design**: Dark box (`#16181B`) with right-side SVG notch path cutout
- **Hover State**: Border/accent yellow glow, icon scales `1.0` → `1.1` duration `0.25s`
- **Stagger**: Entrance staggered by `0.12s` per service card

---

## 8. Portfolio Work Section
- **Filter Switcher**:
  - Tabs: ALL, SLIDE UP, SEPERATE PAGE, LIGHT BOX, VIDEO
  - Active Tab: Yellow text + yellow bottom indicator bar (`layoutId="activeFilterIndicator"`)
- **Grid Layout Reflow**:
  - Motion wrapper `<motion.div layout>` with `<AnimatePresence mode="popLayout">`
  - Item exit: `scale: 0.8, opacity: 0` duration `0.3s`
  - Item enter: `scale: 1.0, opacity: 1` duration `0.3s`
- **Item Hover Overlay**: Dark translucent overlay with dual action buttons (Zoom / Info)
- **Slide-Up Detail Panel**:
  - Animate height `0` → `auto`, opacity `0` → `1`, duration `0.4s easeOut`
  - Close button retracts panel back to `0` height
- **Lightbox Modal**:
  - Backdrop: opacity `0` → `1`, duration `0.25s`
  - Window: scale `0.92` → `1.0`, opacity `0` → `1`, duration `0.3s spring`
- **Video Modal**: Embed iframe with autoplay, full overlay backdrop and close button.

---

## 9. Get Connected Section
- **Social Blocks**: Twitter, Facebook, Behance, Instagram
- **Hover Circle**: Background circle (`bg-white/10`) scales from `scale(0.8)` → `scale(1.0)` with opacity `0` → `1`, duration `0.3s easeOut`
- **Icon Hover**: Icon color transitions to accent yellow `#F5B82E`.

---

## 10. Testimonials Slider
- **Navigation**: Prev/Next chevron buttons + pagination dot indicators
- **Slider Motion**:
  - Directional slide: Next `[100%, 0]`, Prev `[-100%, 0]` with `AnimatePresence mode="wait"`
  - Easing: `[0.4, 0.0, 0.2, 1]` (standard smooth curve)
- **Touch Gesture**: `drag="x"`, `dragConstraints={{ left: 0, right: 0 }}` with threshold velocity drag detection.

---

## 11. Contact Form
- **Form Inputs**: Translucent dark (`bg-white/5 border border-white/10 focus:border-[#F5B82E]`)
- **Validation**: React Hook Form + Zod schema validation
- **Send Button**: Accent yellow (`#F5B82E`) background with `whileHover={{ y: -2, boxShadow: "0 10px 25px -5px rgba(245, 184, 46, 0.4)" }}`

---

## 12. Footer & Back-to-Top Button
- **Footer Grid**: 4 columns (Brand & copyright, Hero Effects links, Hero Title Styles links, Tag pills)
- **Tag Pills**: Bordered capsules `border border-white/20 hover:border-[#F5B82E] hover:text-[#F5B82E]`
- **Back to Top Button**:
  - Fixed position bottom-right
  - Hidden when scroll Y < 400px; opacity `0` → `1`, translateY `10px` → `0px` when active
  - Smooth scroll execution `window.scrollTo({ top: 0, behavior: 'smooth' })`
