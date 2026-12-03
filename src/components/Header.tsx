"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import Image from "next/image";
import SignageGroupLogo from "./SignageGroupLogo";
import { whatWeDoCategories } from "@/data/whatWeDoData";
import { processSteps } from "./ProcessLoop";
import {
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  Phone,
  Sparkles,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";

interface SubItem {
  name: string;
  href: string;
  isAction?: boolean;
}

interface DropdownCategory {
  id: string;
  label: string;
  href: string;
  featured: {
    title: string;
    subtitle: string;
    image: string;
    badge: string;
    link: string;
  };
  col1Title: string;
  col1: SubItem[];
  col2Title: string;
  col2: SubItem[];
  callout: {
    title: string;
    description: string;
    ctaText: string;
    ctaHref: string;
    highlight: string;
  };
}

const dropdownCategories: DropdownCategory[] = [
  {
    id: "about",
    label: "About",
    href: "/about",
    featured: {
      title: "About Signage Group",
      subtitle: "Pioneering visual communication & large-format manufacturing since 1998",
      image:
        "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80",
      badge: "Since 1998",
      link: "/about",
    },
    col1Title: "COMPANY OVERVIEW",
    col1: [
      { name: "Company Profile & 25-Year Story", href: "/about#about-intro" },
      { name: "Our Mission & Quality Philosophy", href: "/about#mission" },
      { name: "Future Vision & Green Substrates", href: "/about#vision" },
      { name: "25-Year Milestone Chronicle", href: "/about#timeline" },
      { name: "Pan-India Manufacturing & Logistics", href: "/about#footprint" },
      { name: "Discover our full journey →", href: "/about", isAction: true },
    ],
    col2Title: "LEADERSHIP & STANDARDS",
    col2: [
      { name: "Founding Leadership & Visionaries", href: "/about#visionaries" },
      { name: "Core Executive Operations Team", href: "/about#team" },
      { name: "Technical & Structural Advisory Board", href: "/about#advisors" },
      { name: "Structural Safety & Wind Load Compliance", href: "/about#mission" },
      { name: "Central 60,000 Sq.Ft Mega-Plant", href: "/about#footprint" },
      { name: "Consult With Leadership →", href: "/#contact-section" },
    ],
    callout: {
      title: "25+ Years of Excellence",
      description:
        "From bespoke architectural signs to international sporting tournaments, we manufacture ideas that endure.",
      ctaText: "Explore Full Story",
      ctaHref: "/about",
      highlight: "Industry Pioneers",
    },
  },
  {
    id: "what-we-do",
    label: "What We Do",
    href: "/what-we-do",
    featured: {
      title: "Turnkey Brand Solutions",
      subtitle: "Full-spectrum design, fabrication & execution across India",
      image:
        "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=800&q=80",
      badge: "What We Do",
      link: "/what-we-do",
    },
    col1Title: "CAPABILITIES",
    col1: [],
    col2Title: "SUBCATEGORIES",
    col2: [],
    callout: {
      title: "Custom Fabrication",
      description:
        "Tell us what you're planning — our engineering & nationwide production teams deliver turnkey visual solutions in 72 hours.",
      ctaText: "Get a quote",
      ctaHref: "/#contact-section",
      highlight: "Turnkey Delivery",
    },
  },
  {
    id: "how-we-do",
    label: "How We Do",
    href: "/#section-services",
    featured: {
      title: "Our 3-Stage Process",
      subtitle: "Define, Translate, and Install with zero margin for error",
      image:
        "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80",
      badge: "Execution Model",
      link: "/#section-services",
    },
    col1Title: "METHODOLOGY & WORKFLOW",
    col1: [
      { name: "1. Define & Design (Consultation & 3D)", href: "/#section-services" },
      { name: "2. Translate & Produce (In-House Build)", href: "/#section-services" },
      { name: "3. Install & Monitor (Nationwide Deployment)", href: "/#section-services" },
      { name: "Structural Wind & Load Calculations", href: "/#section-services" },
      { name: "Color Management & Pantone Calibration", href: "/#section-services" },
      { name: "See our complete methodology →", href: "/#section-services", isAction: true },
    ],
    col2Title: "INFRASTRUCTURE & TECH",
    col2: [
      { name: "High-Speed Industrial UV Flatbed Printers", href: "/#section-services" },
      { name: "Eco-Solvent & Latex Large Format Tech", href: "/#section-services" },
      { name: "CNC Routers & Precision Laser Cutters", href: "/#section-services" },
      { name: "Automated Channel Letter Benders", href: "/#section-services" },
      { name: "In-House Metal & Acrylic Fabrication", href: "/#section-services" },
      { name: "24/7 Quality Testing & Durability Lab", href: "/#section-services" },
    ],
    callout: {
      title: "Flawless Precision",
      description:
        "Every millimeter engineered for durability, color fidelity, and structural compliance in extreme weather conditions.",
      ctaText: "View Infrastructure",
      ctaHref: "/#section-services",
      highlight: "Engineering First",
    },
  },
  {
    id: "group-companies",
    label: "Group Companies",
    href: "/group-companies",
    featured: {
      title: "The Signage Ecosystem",
      subtitle: "6 specialized operating units delivering end-to-end turnkey synergy",
      image:
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
      badge: "6 Operating Units",
      link: "/group-companies",
    },
    col1Title: "FOUNDING & CORE ENTITIES",
    col1: [
      { name: "Signage India Pvt. Ltd. (Flagship & Pylons)", href: "/group-companies#signage-india" },
      { name: "PromoCare (24/7 Illumination & Maintenance)", href: "/group-companies#promocare" },
      { name: "Start Retail (Store Build-Outs & P.O.P.)", href: "/group-companies#start-retail" },
      { name: "Explore all 6 group companies →", href: "/group-companies", isAction: true },
    ],
    col2Title: "ADVANCED TECH & FACADES",
    col2: [
      { name: "Shock Innovation (Smart IoT & Dynamic LED)", href: "/group-companies#shock-innovation" },
      { name: "Asilo (Architectural Cladding & Facades)", href: "/group-companies#asilo" },
      { name: "Robotics (Automated CNC & 12kW Lasers)", href: "/group-companies#robotics" },
      { name: "Engage Group Corporate Tenders →", href: "/#contact-section", isAction: true },
    ],
    callout: {
      title: "Synergistic Scale",
      description:
        "Unified under The Signage Group umbrella to provide seamless turnkey execution without third-party dependencies.",
      ctaText: "Explore 6 Companies",
      ctaHref: "/group-companies",
      highlight: "End-to-End Synergy",
    },
  },
];

const directNavLinks = [
  { name: "Client", href: "/#section-clients" },
  { name: "Contact Us", href: "/#contact-section" },
];

const attachedGroupLogos = [
  { name: "Orbital", src: "/logos/orbital.png", width: 140, height: 32 },
  { name: "Splash", src: "/logos/splash.png", width: 115, height: 36 },
  { name: "Novaink", src: "/logos/novaink.png", width: 145, height: 36 },
  { name: "PromoCare", src: "/logos/promocare.png", width: 140, height: 32 },
];

// Repeat 6 times (total 24 items) for a continuous, seamless infinite loop
const repeatedAttachedLogos = [
  ...attachedGroupLogos,
  ...attachedGroupLogos,
  ...attachedGroupLogos,
  ...attachedGroupLogos,
  ...attachedGroupLogos,
  ...attachedGroupLogos,
];

const processStepImages: Record<
  number,
  { img: string; badge: string; subtitle: string }
> = {
  1: {
    img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80",
    badge: "01 • Discovery & Audit",
    subtitle: "On-ground site engineering audits & brand feasibility studies",
  },
  2: {
    img: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=800&q=80",
    badge: "02 • Concept & Lighting",
    subtitle: "Wayfinding hierarchy, CAD blueprints & lux nighttime simulations",
  },
  3: {
    img: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80",
    badge: "03 • Structural Engineering",
    subtitle: "Metal gauge selection, wind shear ratings & thermal analysis",
  },
  4: {
    img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80",
    badge: "04 • Transparent BOQ",
    subtitle: "Comprehensive bill of quantities & substrate value engineering",
  },
  5: {
    img: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=800&q=80",
    badge: "05 • Physical Mockup",
    subtitle: "1:1 scale prototypes, Pantone calibration & lux meter testing",
  },
  6: {
    img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80",
    badge: "06 • Industrial Output",
    subtitle: "5m UV flatbed printing, multi-axis CNC routing & fabrication",
  },
  7: {
    img: "https://images.unsplash.com/photo-1541888946425-d0fbb186c5f7?auto=format&fit=crop&w=800&q=80",
    badge: "07 • Rigging & Anchorage",
    subtitle: "Certified heavy crane lifts, high-altitude rigging & safety",
  },
  8: {
    img: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80",
    badge: "08 • Lifecycle Care",
    subtitle: "24/7 photometric monitoring, scheduled care & warranty",
  },
};

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [hoveredWhatWeDoSlug, setHoveredWhatWeDoSlug] = useState<string>(
    whatWeDoCategories[0]?.slug || "design-consultancy-services"
  );
  const [hoveredHowWeDoStepId, setHoveredHowWeDoStepId] = useState<number>(1);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState<string | null>(null);

  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleMouseEnter = (id: string) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setActiveDropdown(id);
  };

  const handleMouseLeave = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 180);
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href.startsWith("#") || href.startsWith("/#")) {
      const hashIndex = href.indexOf("#");
      const targetId = href.substring(hashIndex + 1);

      // If already on homepage, smoothly scroll to element
      if (typeof window !== "undefined" && window.location.pathname === "/") {
        e.preventDefault();
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
          const headerOffset = 80;
          const elementPosition = targetElement.getBoundingClientRect().top;
          const offsetPosition =
            elementPosition + window.pageYOffset - headerOffset;

          window.scrollTo({
            top: offsetPosition,
            behavior: "smooth",
          });
        }
      }
    }
    setActiveDropdown(null);
    setMobileMenuOpen(false);
  };

  const activeCategory = dropdownCategories.find(
    (c) => c.id === activeDropdown
  );

  const activeWhatWeDoCategory =
    whatWeDoCategories.find((c) => c.slug === hoveredWhatWeDoSlug) ||
    whatWeDoCategories[0];

  const activeHowWeDoStep =
    processSteps.find((s) => s.id === hoveredHowWeDoStepId) || processSteps[0];

  const activeHowWeDoImg =
    processStepImages[activeHowWeDoStep.id] || processStepImages[1];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
            ? "bg-white/95 backdrop-blur-md text-[#121417] shadow-[0_4px_20px_rgba(0,0,0,0.08)] py-3"
            : "bg-[#121417]/85 backdrop-blur-md text-white py-4 border-b border-white/10"
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <Link
            href="/"
            onClick={(e) => handleNavClick(e, "/#hero")}
            className="flex items-center group flex-shrink-0"
          >
            <SignageGroupLogo variant={scrolled ? "dark" : "light"} />
          </Link>

          {/* Desktop Navigation: About | What We Do | How We Do | Group Companies | Client | Contact Us */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {dropdownCategories.map((cat) => {
              const isOpen = activeDropdown === cat.id;

              return (
                <div
                  key={cat.id}
                  className="relative"
                  onMouseEnter={() => handleMouseEnter(cat.id)}
                  onMouseLeave={handleMouseLeave}
                >
                  <Link
                    href={cat.href}
                    onClick={(e) => handleNavClick(e, cat.href)}
                    className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-roboto font-semibold tracking-wide uppercase transition-all duration-200 cursor-pointer ${isOpen
                        ? scrolled
                          ? "bg-gray-100 text-black shadow-inner"
                          : "bg-white/15 text-[#F5B82E]"
                        : scrolled
                          ? "text-gray-700 hover:text-black hover:bg-gray-50"
                          : "text-gray-200 hover:text-white hover:bg-white/10"
                      }`}
                    aria-expanded={isOpen}
                  >
                    <span>{cat.label}</span>
                    <ChevronDown
                      size={13}
                      className={`transition-transform duration-300 ${isOpen ? "rotate-180 text-[#F5B82E]" : "opacity-60"
                        }`}
                    />
                  </Link>
                </div>
              );
            })}

            {/* Direct Links: Client | Contact Us */}
            {directNavLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-roboto font-semibold tracking-wide uppercase transition-colors duration-200 ${scrolled
                    ? "text-gray-700 hover:text-black hover:bg-gray-50"
                    : "text-gray-200 hover:text-white hover:bg-white/10"
                  }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-3">
            {/* Quick hamburger icon button (MindMarket style circle) */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center bg-[#F5B82E] text-black hover:bg-white transition-all duration-300 shadow-sm cursor-pointer"
              aria-label="Toggle menu drawer"
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>

            {/* "Get a quote" CTA Pill Button */}
            <Link
              href="/#contact-section"
              onClick={(e) => handleNavClick(e, "/#contact-section")}
              className={`hidden sm:inline-flex items-center gap-2.5 pl-4 pr-1.5 py-1.5 rounded-full text-xs font-roboto font-bold uppercase tracking-wider transition-all duration-300 shadow-sm group ${scrolled
                  ? "bg-[#121417] text-white hover:bg-[#F5B82E] hover:text-black"
                  : "bg-white text-black hover:bg-[#F5B82E] hover:text-black"
                }`}
            >
              
            </Link>
          </div>
        </div>

        {/* Desktop MindMarket-Style Mega Menu Dropdown Box */}
        <AnimatePresence>
          {activeCategory && (
            <div
              className="hidden lg:block absolute left-0 right-0 top-full pt-2"
              onMouseEnter={() => {
                if (timeoutRef.current) {
                  clearTimeout(timeoutRef.current);
                  timeoutRef.current = null;
                }
              }}
              onMouseLeave={handleMouseLeave}
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* SPECIAL INTERACTIVE WHAT WE DO MEGA DROPDOWN (MINDMARKET 3-BOX LAYOUT FROM EXCEL) */}
                {activeCategory.id === "what-we-do" ? (
                  <motion.div
                    key="what-we-do-mega-menu"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                    className="bg-white text-gray-900 rounded-3xl shadow-[0_25px_70px_-15px_rgba(0,0,0,0.35)] border border-gray-100 p-6 xl:p-8 h-[506px] flex flex-col justify-between overflow-hidden"
                  >
                    {/* Top Info Bar */}
                    <div className="flex items-center justify-between pb-3.5 mb-5 border-b border-gray-100 flex-shrink-0">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[#F5B82E]" />
                        <span className="text-xs font-oswald uppercase tracking-wider text-gray-900 font-bold">
                          {whatWeDoCategories.length} Segments
                        </span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 font-roboto">
                          From Master Excel Dataset
                        </span>
                      </div>

                      <Link
                        href="/what-we-do"
                        onClick={() => setActiveDropdown(null)}
                        className="text-xs font-oswald uppercase tracking-wider text-[#D99A16] hover:text-black flex items-center gap-1 font-bold transition-colors"
                      >
                        <span>Explore Overview Hub</span>
                        <ArrowRight size={13} />
                      </Link>
                    </div>

                    {/* MindMarket 3-Box Layout: Left Photo Card + Center Categories + Right Subcategories */}
                    <div className="flex items-stretch gap-6 xl:gap-8 h-[380px] flex-shrink-0">
                      {/* Box 1 (Left): Dynamic Featured Photo Card that changes with category hover */}
                      <Link
                        href={`/what-we-do/${activeWhatWeDoCategory.slug}`}
                        onClick={() => setActiveDropdown(null)}
                        className="relative w-64 xl:w-72 h-[380px] rounded-2xl overflow-hidden group cursor-pointer flex-shrink-0 shadow-md bg-gray-900 block"
                      >
                        <Image
                          src={activeWhatWeDoCategory.image}
                          alt={activeWhatWeDoCategory.title}
                          fill
                          sizes="(max-width: 1280px) 256px, 288px"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                        />

                        {/* Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-black/10" />

                        {/* Top Badge */}
                        <div className="absolute top-4 left-4">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-[10px] font-oswald uppercase tracking-widest text-white border border-white/25">
                            <Sparkles size={11} className="text-[#F5B82E]" />
                            {activeWhatWeDoCategory.badge}
                          </span>
                        </div>

                        {/* Bottom Card Title + Circular Arrow Button */}
                        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                          <div>
                            <span className="text-[10px] font-oswald uppercase tracking-wider text-[#F5B82E] font-bold block mb-0.5">
                              Category 0{activeWhatWeDoCategory.sNo}
                            </span>
                            <h4 className="font-oswald text-lg xl:text-xl font-bold uppercase tracking-wide text-white leading-tight">
                              {activeWhatWeDoCategory.shortTitle}
                            </h4>
                            <p className="text-xs text-gray-300 font-roboto mt-1 line-clamp-2">
                              {activeWhatWeDoCategory.shortDescription}
                            </p>
                          </div>

                          {/* Circular Arrow Button */}
                          <div className="w-9 h-9 rounded-full bg-white text-black flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 group-hover:bg-[#F5B82E] transition-all duration-300">
                            <ArrowRight size={15} />
                          </div>
                        </div>
                      </Link>

                      {/* Box 2 (Center): The Categories from Excel with Interactive Hover */}
                      <div className="w-72 xl:w-80 h-[380px] flex flex-col justify-between py-1 border-r border-gray-100 pr-5 flex-shrink-0">
                        <div>
                          <div className="flex items-center justify-between text-[11px] font-oswald uppercase tracking-widest text-gray-400 font-bold mb-2 pb-1 border-b border-gray-100">
                            <span>EXCEL CATEGORIES</span>
                            <span className="text-[#F5B82E] text-[10px]">
                              Hover to preview
                            </span>
                          </div>

                          <div className="space-y-1 max-h-[305px] overflow-y-auto pr-1 scrollbar-thin">
                            {whatWeDoCategories.map((cat) => {
                              const isSelected =
                                cat.slug === activeWhatWeDoCategory.slug;

                              return (
                                <Link
                                  key={cat.slug}
                                  href={`/what-we-do/${cat.slug}`}
                                  onMouseEnter={() =>
                                    setHoveredWhatWeDoSlug(cat.slug)
                                  }
                                  onClick={() => setActiveDropdown(null)}
                                  className={`group flex items-center justify-between px-3 py-1.5 rounded-xl text-xs font-roboto transition-all duration-200 ${isSelected
                                      ? "bg-gray-100 text-black font-semibold shadow-sm border-l-4 border-[#F5B82E]"
                                      : "text-gray-700 hover:bg-gray-50 hover:text-black"
                                    }`}
                                >
                                  <div className="flex items-center gap-2.5 truncate">
                                    <span
                                      className={`text-[9px] font-oswald font-bold px-1.5 py-0.5 rounded ${isSelected
                                          ? "bg-[#121417] text-[#F5B82E]"
                                          : "bg-gray-200 text-gray-600 group-hover:bg-[#121417] group-hover:text-white"
                                        }`}
                                    >
                                      0{cat.sNo}
                                    </span>
                                    <span className="truncate">{cat.title}</span>
                                  </div>
                                  <ChevronRight
                                    size={13}
                                    className={`flex-shrink-0 transition-transform ${isSelected
                                        ? "text-[#F5B82E] translate-x-1"
                                        : "opacity-40 group-hover:opacity-100"
                                      }`}
                                  />
                                </Link>
                              );
                            })}
                          </div>
                        </div>

                        <div className="pt-2 border-t border-gray-100 mt-1">
                          <Link
                            href="/what-we-do"
                            onClick={() => setActiveDropdown(null)}
                            className="w-full flex items-center justify-between text-xs font-oswald uppercase tracking-wider text-[#D99A16] hover:text-black font-bold transition-colors"
                          >
                            <span>View All {whatWeDoCategories.length} Capabilities Hub</span>
                            <ArrowRight size={13} />
                          </Link>
                        </div>
                      </div>

                      {/* Box 3 (Right): Subcategories & Specializations for Hovered Category */}
                      <div className="flex-1 h-[380px] flex flex-col justify-between py-1">
                        <div>
                          <div className="flex items-center justify-between text-[11px] font-oswald uppercase tracking-widest text-gray-400 font-bold mb-3 pb-1 border-b border-gray-100">
                            <span>
                              0{activeWhatWeDoCategory.sNo} • SUBCATEGORIES & SPECIALIZATIONS
                            </span>
                            <span className="text-gray-500 text-[10px] font-roboto">
                              {activeWhatWeDoCategory.subcategories.length} offerings
                            </span>
                          </div>

                          <p className="text-xs text-gray-600 font-roboto leading-relaxed mb-4">
                            {activeWhatWeDoCategory.shortDescription}
                          </p>

                          {/* 2-Column Grid of Subcategory Items */}
                          <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
                            {activeWhatWeDoCategory.subcategories.slice(0, 8).map((sub, sIdx) => (
                              <div
                                key={sIdx}
                                className="flex items-start gap-2 text-xs text-gray-800 font-roboto"
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-[#F5B82E] flex-shrink-0 mt-1.5" />
                                <div>
                                  <span className="font-semibold block leading-tight text-gray-900">
                                    {sub.title}
                                  </span>
                                  <span className="text-[11px] text-gray-500 line-clamp-1 leading-snug">
                                    {sub.description}
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Bottom CTA to View Selected Category Page */}
                        <div className="pt-4 border-t border-gray-100 mt-4 flex items-center justify-between">
                          <span className="text-xs text-gray-500 font-roboto">
                            Turnkey engineering, BOQ & nationwide installation included
                          </span>
                          <Link
                            href={`/what-we-do/${activeWhatWeDoCategory.slug}`}
                            onClick={() => setActiveDropdown(null)}
                            className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#121417] text-white hover:bg-[#F5B82E] hover:text-black font-oswald text-xs uppercase tracking-wider font-bold transition-all duration-300 shadow-sm"
                          >
                            <span>Explore {activeWhatWeDoCategory.shortTitle}</span>
                            <ArrowRight size={13} />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ) : activeCategory.id === "how-we-do" ? (
                  /* SPECIAL HOW WE DO MEGA DROPDOWN (CLEAN 3-BOX PROFESSIONAL WHITE BG LAYOUT) */
                  <motion.div
                    key="how-we-do-mega-menu"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                    className="bg-white text-gray-900 rounded-3xl shadow-[0_25px_70px_-15px_rgba(0,0,0,0.35)] border border-gray-100 p-6 xl:p-8 h-[506px] flex flex-col justify-between overflow-hidden"
                  >
                    {/* Top Switcher / Header Bar */}
                    <div className="flex items-center justify-between pb-3.5 mb-5 border-b border-gray-100 flex-shrink-0">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[#F5B82E]" />
                        <span className="text-xs font-oswald uppercase tracking-wider text-gray-900 font-bold">
                          8-Stage Execution Methodology
                        </span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 font-roboto hidden sm:inline-block">
                          Full-Service Turnkey Delivery Pipeline
                        </span>
                      </div>

                      <Link
                        href="/#section-services"
                        onClick={(e) => handleNavClick(e, "/#section-services")}
                        className="text-xs font-oswald uppercase tracking-wider text-[#D99A16] hover:text-black flex items-center gap-1 font-bold transition-colors"
                      >
                        <span>View Infrastructure & Facilities</span>
                        <ArrowRight size={13} />
                      </Link>
                    </div>

                    {/* 3-Box Rectilinear Clean Layout matching What We Do */}
                    <div className="flex items-stretch gap-6 xl:gap-8 h-[380px] flex-shrink-0">
                      {/* Box 1 (Left): Dynamic Photo Card */}
                      <Link
                        href="/#section-services"
                        onClick={(e) => handleNavClick(e, "/#section-services")}
                        className="w-64 xl:w-72 h-[380px] flex-shrink-0 relative rounded-2xl overflow-hidden group shadow-md block"
                      >
                        <Image
                          src={activeHowWeDoImg.img}
                          alt={activeHowWeDoStep.name}
                          fill
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                          sizes="(max-width: 1280px) 256px, 288px"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-transparent" />

                        {/* Top Badge */}
                        <div className="absolute top-3.5 left-3.5">
                          <span className="px-2.5 py-1 rounded-full bg-[#121417]/80 backdrop-blur-md text-[10px] font-oswald uppercase tracking-wider text-[#F5B82E] font-bold border border-white/10 shadow-sm">
                            {activeHowWeDoImg.badge}
                          </span>
                        </div>

                        {/* Bottom Content */}
                        <div className="absolute bottom-4 left-4 right-4 text-white">
                          <span className="text-[10px] font-oswald uppercase tracking-widest text-[#F5B82E] font-semibold block">
                            Stage 0{activeHowWeDoStep.id} of 08
                          </span>
                          <h3 className="text-xl font-oswald uppercase font-bold tracking-wide mt-1 leading-tight text-white drop-shadow-sm">
                            {activeHowWeDoStep.name}
                          </h3>
                          <p className="text-xs text-gray-200 font-roboto line-clamp-2 mt-1 leading-relaxed">
                            {activeHowWeDoImg.subtitle}
                          </p>

                          <div className="mt-3 flex items-center justify-between pt-2 border-t border-white/15">
                            <span className="text-[11px] font-oswald uppercase tracking-wider text-gray-300 font-semibold group-hover:text-white transition-colors">
                              Explore Stage 0{activeHowWeDoStep.id}
                            </span>
                            <div className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center transition-all duration-300 group-hover:bg-[#F5B82E] group-hover:scale-105 shadow-md flex-shrink-0">
                              <ArrowRight size={13} />
                            </div>
                          </div>
                        </div>
                      </Link>

                      {/* Box 2 (Center): 8-Stage Interactive Stepper */}
                      <div className="w-72 xl:w-80 h-[380px] flex-shrink-0 flex flex-col justify-between py-1 border-r border-gray-100 pr-5 xl:pr-6">
                        <div>
                          <div className="flex items-center justify-between text-[11px] font-oswald uppercase tracking-widest text-gray-400 font-bold mb-2 pb-1 border-b border-gray-100">
                            <span>EXECUTION STAGES</span>
                            <span className="text-[#D99A16] text-[10px] font-oswald font-bold">
                              HOVER TO PREVIEW
                            </span>
                          </div>

                          <div className="flex flex-col gap-1 overflow-y-auto max-h-[300px] pr-1 scrollbar-thin">
                            {processSteps.map((step) => {
                              const isSelected = activeHowWeDoStep.id === step.id;

                              return (
                                <div
                                  key={step.id}
                                  onMouseEnter={() => setHoveredHowWeDoStepId(step.id)}
                                  className={`group flex items-center justify-between px-3 py-1.5 rounded-xl text-xs font-roboto cursor-pointer transition-all duration-150 ${
                                    isSelected
                                      ? "bg-gray-100 text-black font-semibold shadow-sm border-l-4 border-[#F5B82E]"
                                      : "text-gray-700 hover:bg-gray-50 hover:text-black"
                                  }`}
                                >
                                  <div className="flex items-center gap-2.5 truncate">
                                    <span
                                      className={`text-[9px] font-oswald font-bold px-1.5 py-0.5 rounded transition-colors ${
                                        isSelected
                                          ? "bg-[#121417] text-[#F5B82E]"
                                          : "bg-gray-200 text-gray-600 group-hover:bg-[#121417] group-hover:text-white"
                                      }`}
                                    >
                                      0{step.id}
                                    </span>
                                    <span className="truncate">{step.name}</span>
                                  </div>
                                  <ChevronRight
                                    size={13}
                                    className={`flex-shrink-0 transition-transform ${
                                      isSelected
                                        ? "text-[#F5B82E] translate-x-1"
                                        : "opacity-40 group-hover:opacity-100"
                                    }`}
                                  />
                                </div>
                              );
                            })}
                          </div>
                        </div>

                        <div className="pt-2 border-t border-gray-100 mt-1">
                          <Link
                            href="/#section-services"
                            onClick={(e) => handleNavClick(e, "/#section-services")}
                            className="w-full flex items-center justify-between text-xs font-oswald uppercase tracking-wider text-[#D99A16] hover:text-black font-bold transition-colors"
                          >
                            <span>Interactive Process Loop</span>
                            <ArrowRight size={13} />
                          </Link>
                        </div>
                      </div>

                      {/* Box 3 (Right): Scope, Specifications & Deliverables */}
                      <div className="flex-1 h-[380px] flex flex-col justify-between py-1 bg-[#FBFBFA] rounded-2xl p-5 border border-gray-100">
                        <div>
                          <div className="flex items-center justify-between text-[11px] font-oswald uppercase tracking-widest text-gray-400 font-bold mb-2 pb-1 border-b border-gray-200/60">
                            <span>
                              STAGE 0{activeHowWeDoStep.id} • SCOPE & DELIVERABLES
                            </span>
                            <span className="text-[#D99A16] text-[10px] font-oswald font-bold px-2 py-0.5 rounded bg-[#F5B82E]/10">
                              CLOSED LOOP
                            </span>
                          </div>

                          <h4 className="text-sm xl:text-base font-oswald uppercase font-bold text-gray-900 tracking-wide mb-1 leading-snug">
                            {activeHowWeDoStep.name}: {activeHowWeDoStep.tagline}
                          </h4>

                          <p className="text-xs text-gray-600 font-roboto leading-relaxed mb-4">
                            {activeHowWeDoStep.description}
                          </p>

                          {/* Mandatory Deliverables */}
                          <div>
                            <div className="text-[10px] font-oswald uppercase tracking-wider text-gray-400 font-bold mb-2">
                              STAGE SPECIFICATIONS & ARTIFACTS
                            </div>
                            <div className="flex flex-col gap-2">
                              {activeHowWeDoStep.deliverables.map((deliv, dIdx) => (
                                <div
                                  key={dIdx}
                                  className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-white border border-gray-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.02)] text-xs text-gray-800 font-roboto"
                                >
                                  <CheckCircle2
                                    size={14}
                                    className="text-[#F5B82E] flex-shrink-0"
                                  />
                                  <span className="font-medium text-gray-800">
                                    {deliv}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Bottom CTA to View Process on Homepage */}
                        <div className="pt-3 border-t border-gray-200/60 mt-3 flex items-center justify-between">
                          <span className="text-xs text-gray-500 font-roboto hidden sm:inline-block">
                            100% in-house engineering, fabrication & nationwide deployment
                          </span>
                          <Link
                            href="/#section-services"
                            onClick={(e) => handleNavClick(e, "/#section-services")}
                            className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#121417] text-white hover:bg-[#F5B82E] hover:text-black font-oswald text-xs uppercase tracking-wider font-bold transition-all duration-300 shadow-sm ml-auto"
                          >
                            <span>Explore {activeHowWeDoStep.name}</span>
                            <ArrowRight size={13} />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  /* Standard Mega Menu for About and Group Companies */
                  <motion.div
                    key={activeCategory.id}
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                    className="bg-white text-gray-900 rounded-3xl shadow-[0_25px_70px_-15px_rgba(0,0,0,0.35)] border border-gray-100 p-6 xl:p-8 h-[506px] flex flex-col justify-between overflow-hidden"
                  >
                    {/* Top Info Bar matching What We Do */}
                    <div className="flex items-center justify-between pb-3.5 mb-5 border-b border-gray-100 flex-shrink-0">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[#F5B82E]" />
                        <span className="text-xs font-oswald uppercase tracking-wider text-gray-900 font-bold">
                          {activeCategory.id === "about"
                            ? "About Signage Group"
                            : "Corporate Ecosystem"}
                        </span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 font-roboto">
                          {activeCategory.id === "about"
                            ? "Pioneering Visual Communication Since 1998"
                            : "8 Operating Divisions Across India"}
                        </span>
                      </div>

                      <Link
                        href={activeCategory.href}
                        onClick={(e) => handleNavClick(e, activeCategory.href)}
                        className="text-xs font-oswald uppercase tracking-wider text-[#D99A16] hover:text-black flex items-center gap-1 font-bold transition-colors"
                      >
                        <span>
                          {activeCategory.id === "about"
                            ? "Explore Full Story"
                            : "Explore Group Network"}
                        </span>
                        <ArrowRight size={13} />
                      </Link>
                    </div>

                    {/* 3-Box Body layout matching What We Do exactly */}
                    <div className="flex items-stretch gap-6 xl:gap-8 h-[380px] flex-shrink-0">
                      {/* Left Box: Photo Card */}
                      <Link
                        href={activeCategory.featured.link}
                        onClick={(e) =>
                          handleNavClick(e, activeCategory.featured.link)
                        }
                        className="relative w-64 xl:w-72 h-[380px] rounded-2xl overflow-hidden group cursor-pointer flex-shrink-0 shadow-md bg-gray-900 block"
                      >
                        <Image
                          src={activeCategory.featured.image}
                          alt={activeCategory.featured.title}
                          fill
                          sizes="(max-width: 1280px) 256px, 288px"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                        />

                        {/* Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/10" />

                        {/* Top Badge */}
                        <div className="absolute top-4 left-4">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-[10px] font-oswald uppercase tracking-widest text-white border border-white/25">
                            <Sparkles size={11} className="text-[#F5B82E]" />
                            {activeCategory.featured.badge}
                          </span>
                        </div>

                        {/* Bottom Card Title + Circular Arrow Button */}
                        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                          <div>
                            <h4 className="font-oswald text-lg xl:text-xl font-bold uppercase tracking-wide text-white leading-tight">
                              {activeCategory.featured.title}
                            </h4>
                            <p className="text-xs text-gray-300 font-roboto mt-1 line-clamp-2">
                              {activeCategory.featured.subtitle}
                            </p>
                          </div>

                          {/* Circular Arrow Button */}
                          <div className="w-9 h-9 rounded-full bg-white text-black flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 group-hover:bg-[#F5B82E] transition-all duration-300">
                            <ArrowRight size={15} />
                          </div>
                        </div>
                      </Link>

                      {/* Center Box: Two Columns of Links */}
                      <div className="flex-1 h-[380px] flex flex-col justify-between py-1 border-r border-gray-100 pr-5">
                        <div className="grid grid-cols-2 gap-x-8 gap-y-1">
                          {/* Column 1 */}
                          <div className="space-y-1.5">
                            <div className="text-[11px] font-oswald uppercase tracking-widest text-gray-400 font-bold mb-3 pb-1 border-b border-gray-100">
                              {activeCategory.col1Title}
                            </div>
                            <div className="space-y-1">
                              {activeCategory.col1.map((item, idx) => (
                                <Link
                                  key={idx}
                                  href={item.href}
                                  onClick={(e) => handleNavClick(e, item.href)}
                                  className={`group flex items-center gap-2 py-1.5 text-xs font-roboto transition-all duration-200 ${item.isAction
                                      ? "text-[#D99A16] font-bold mt-2 hover:underline"
                                      : "text-gray-700 hover:text-black hover:translate-x-1"
                                    }`}
                                >
                                  <span
                                    className={`w-1.5 h-1.5 rounded-full transition-colors duration-200 ${item.isAction
                                        ? "bg-[#F5B82E]"
                                        : "bg-gray-300 group-hover:bg-[#F5B82E]"
                                      }`}
                                  />
                                  <span>{item.name}</span>
                                </Link>
                              ))}
                            </div>
                          </div>

                          {/* Column 2 */}
                          <div className="space-y-1.5">
                            <div className="text-[11px] font-oswald uppercase tracking-widest text-gray-400 font-bold mb-3 pb-1 border-b border-gray-100">
                              {activeCategory.col2Title}
                            </div>
                            <div className="space-y-1">
                              {activeCategory.col2.map((item, idx) => (
                                <Link
                                  key={idx}
                                  href={item.href}
                                  onClick={(e) => handleNavClick(e, item.href)}
                                  className={`group flex items-center gap-2 py-1.5 text-xs font-roboto transition-all duration-200 ${item.isAction
                                      ? "text-[#D99A16] font-bold mt-2 hover:underline"
                                      : "text-gray-700 hover:text-black hover:translate-x-1"
                                    }`}
                                >
                                  <span
                                    className={`w-1.5 h-1.5 rounded-full transition-colors duration-200 ${item.isAction
                                        ? "bg-[#F5B82E]"
                                        : "bg-gray-300 group-hover:bg-[#F5B82E]"
                                      }`}
                                  />
                                  <span>{item.name}</span>
                                </Link>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Bottom link */}
                        <div className="pt-3 border-t border-gray-100 mt-2">
                          <Link
                            href={activeCategory.href}
                            onClick={(e) =>
                              handleNavClick(e, activeCategory.href)
                            }
                            className="w-full flex items-center justify-between text-xs font-oswald uppercase tracking-wider text-[#D99A16] hover:text-black font-bold transition-colors"
                          >
                            <span>
                              {activeCategory.id === "about"
                                ? "Discover our full 25-year corporate story"
                                : "Explore our unified multi-brand operations"}
                            </span>
                            <ArrowRight size={13} />
                          </Link>
                        </div>
                      </div>

                      {/* Right Box: Quick Project Callout Card */}
                      <div className="w-64 xl:w-72 h-[380px] bg-[#F8F7F3] border border-stone-200/70 rounded-2xl p-5 flex flex-col justify-between flex-shrink-0">
                        <div>
                          <div className="inline-flex items-center gap-1 text-[10px] font-oswald uppercase tracking-widest text-amber-700 font-bold bg-amber-50 px-2 py-0.5 rounded mb-2">
                            <CheckCircle2 size={11} />
                            {activeCategory.callout.highlight}
                          </div>
                          <h5 className="font-oswald text-lg font-bold text-gray-900 uppercase tracking-wide leading-snug">
                            {activeCategory.callout.title}
                          </h5>
                          <p className="text-xs text-gray-600 font-roboto leading-relaxed mt-2">
                            {activeCategory.callout.description}
                          </p>
                        </div>

                        <div className="space-y-3 pt-4 border-t border-stone-200/60 mt-4">
                          <Link
                            href={activeCategory.callout.ctaHref}
                            onClick={(e) =>
                              handleNavClick(e, activeCategory.callout.ctaHref)
                            }
                            className="w-full py-2.5 px-4 rounded-full bg-[#121417] text-white hover:bg-[#F5B82E] hover:text-black font-oswald text-xs uppercase tracking-wider font-bold flex items-center justify-center gap-2 transition-colors duration-300 shadow-sm"
                          >
                            <span>{activeCategory.callout.ctaText}</span>
                            <ArrowRight size={13} />
                          </Link>

                          <div className="flex items-center justify-center gap-1.5 text-[11px] text-gray-500 font-roboto">
                            <Phone size={11} className="text-[#F5B82E]" />
                            <span>Direct: +91 (0) 11 2681 1234</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* INFINITY LOOP OF ATTACHED LOGOS (BELOW THE HOVER WINDOW) */}
                <motion.div
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18, delay: 0.03 }}
                  className="mt-3 bg-white text-gray-900 rounded-2xl border border-gray-100 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.22)] px-5 py-2.5 overflow-hidden flex items-center gap-4 sm:gap-6 group"
                >
                  {/* Left Indicator Badge */}
                  <div className="flex items-center gap-2 flex-shrink-0 pr-4 sm:pr-6 border-r border-gray-100">
                    <span className="w-2 h-2 rounded-full bg-[#F5B82E] animate-pulse" />
                    <span className="text-[11px] font-oswald uppercase tracking-widest text-gray-900 font-bold whitespace-nowrap">
                      Group Network
                    </span>
                    <span className="text-[9px] px-2 py-0.5 rounded-full bg-gray-100 text-gray-500 font-roboto whitespace-nowrap hidden sm:inline-block">
                      Continuous Loop
                    </span>
                  </div>

                  {/* Infinite Continuous Ticker with Grayscale Hover Animation */}
                  <div className="relative flex-1 overflow-hidden">
                    <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-10 sm:w-16 bg-gradient-to-r from-white via-white/80 to-transparent z-10" />
                    <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-10 sm:w-16 bg-gradient-to-l from-white via-white/80 to-transparent z-10" />

                    <div className="animate-header-marquee flex items-center">
                      {repeatedAttachedLogos.map((logo, idx) => (
                        <div
                          key={idx}
                          className="relative flex items-center justify-center px-6 sm:px-8 py-1 group/item cursor-pointer flex-shrink-0"
                        >
                          <div className="relative flex items-center justify-center transition-all duration-300 transform group-hover/item:scale-110">
                            <Image
                              src={logo.src}
                              alt={logo.name}
                              width={logo.width}
                              height={logo.height}
                              className="h-6 sm:h-7 w-auto object-contain filter grayscale contrast-125 opacity-60 group-hover/item:grayscale-0 group-hover/item:opacity-100 group-hover/item:contrast-100 transition-all duration-300 drop-shadow-sm"
                            />
                          </div>
                          <span className="absolute -top-7 opacity-0 pointer-events-none group-hover/item:opacity-100 transition-all duration-200 text-[10px] font-oswald uppercase tracking-wider text-black bg-white px-2 py-0.5 rounded shadow-md border border-gray-100 whitespace-nowrap z-20">
                            {logo.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>

                {/* NEW SECTION BEHIND THE INFINITE CONTINUOUS LOOP: LOGOS 3 TIMES IN A ROW */}
                <motion.div
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18, delay: 0.05 }}
                  className="mt-2.5 bg-white text-gray-900 rounded-2xl border border-gray-100 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.22)] px-5 py-3 overflow-hidden"
                >
                  {/* Top Bar for New Section */}
                  <div className="flex items-center justify-between pb-2 mb-2.5 border-b border-gray-100">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#F5B82E]" />
                      <span className="text-[11px] font-oswald uppercase tracking-wider text-gray-900 font-bold">
                        Group Companies
                      </span>
                      <span className="text-[9px] px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 font-roboto">
                        Parent & Key Entities (3x in a row)
                      </span>
                    </div>

                    <span className="text-[10px] font-roboto text-gray-400 hidden sm:inline-block">
                      Hover to illuminate in full color
                    </span>
                  </div>

                  {/* 3 Times in a Row Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-center">
                    {[1, 2, 3].map((cycle) => (
                      <div
                        key={cycle}
                        className="flex items-center justify-around py-2 px-3 sm:px-4 rounded-xl bg-gray-50/70 border border-gray-100 hover:border-[#F5B82E]/50 hover:bg-white hover:shadow-sm transition-all duration-300 group/static-set"
                      >
                        {/* 1. The Signage Group (Official Yellow Badge) */}
                        <div className="flex items-center justify-center transition-transform duration-300 group-hover/static-set:scale-105 cursor-pointer">
                          <Image
                            src="/logos/signage-group-yellow-cropped.png"
                            alt="The Signage Group"
                            width={124}
                            height={25}
                            className="h-6 sm:h-6.5 w-auto object-contain filter grayscale contrast-125 opacity-70 group-hover/static-set:grayscale-0 group-hover/static-set:opacity-100 group-hover/static-set:contrast-100 transition-all duration-300"
                          />
                        </div>

                        <div className="w-px h-5 bg-gray-200" />

                        {/* 2. PromoCare */}
                        <div className="flex items-center justify-center transition-transform duration-300 group-hover/static-set:scale-105 cursor-pointer">
                          <Image
                            src="/logos/promocare.png"
                            alt="PromoCare"
                            width={118}
                            height={25}
                            className="h-6 sm:h-6.5 w-auto object-contain filter grayscale contrast-125 opacity-70 group-hover/static-set:grayscale-0 group-hover/static-set:opacity-100 group-hover/static-set:contrast-100 transition-all duration-300"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          )}
        </AnimatePresence>
      </header>

      {/* Dim Backdrop when Dropdown is open */}
      <AnimatePresence>
        {activeCategory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveDropdown(null)}
            className="fixed inset-0 top-[72px] bg-black/40 backdrop-blur-[2px] z-40"
          />
        )}
      </AnimatePresence>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden fixed top-[60px] left-0 right-0 bottom-0 bg-[#121417] text-white z-50 overflow-y-auto border-t border-white/10"
          >
            <div className="px-6 py-6 space-y-4">
              {/* Dropdown items for mobile: About | What We Do | How We Do | Group Companies */}
              {dropdownCategories.map((cat) => {
                const isExpanded = mobileSubmenu === cat.id;

                return (
                  <div key={cat.id} className="border-b border-white/10 pb-3">
                    <button
                      onClick={() =>
                        setMobileSubmenu(isExpanded ? null : cat.id)
                      }
                      className="w-full flex items-center justify-between text-sm font-oswald uppercase tracking-wider font-bold py-2 text-gray-200 hover:text-[#F5B82E]"
                    >
                      <span>{cat.label}</span>
                      <ChevronDown
                        size={16}
                        className={`transition-transform duration-200 ${isExpanded ? "rotate-180 text-[#F5B82E]" : ""
                          }`}
                      />
                    </button>

                    {isExpanded && (
                      <div className="pt-2 pb-3 space-y-3 pl-2">
                        {cat.id === "what-we-do" ? (
                          /* Mobile special 7 categories from Excel */
                          <div className="space-y-2">
                            {whatWeDoCategories.map((wwd) => (
                              <Link
                                key={wwd.slug}
                                href={`/what-we-do/${wwd.slug}`}
                                onClick={() => setMobileMenuOpen(false)}
                                className="block p-3 rounded-xl bg-white/5 border border-white/5 hover:border-[#F5B82E] transition-colors"
                              >
                                <div className="text-[10px] font-oswald uppercase text-[#F5B82E] font-bold">
                                  Category 0{wwd.sNo}
                                </div>
                                <div className="text-xs font-oswald uppercase text-white font-bold">
                                  {wwd.title}
                                </div>
                                <div className="text-[10px] text-gray-400 font-roboto mt-0.5 line-clamp-1">
                                  {wwd.shortDescription}
                                </div>
                              </Link>
                            ))}
                            <Link
                              href="/what-we-do"
                              onClick={() => setMobileMenuOpen(false)}
                              className="block text-center text-xs font-oswald uppercase text-[#F5B82E] font-bold py-2"
                            >
                              View All {whatWeDoCategories.length} Capabilities →
                            </Link>
                          </div>
                        ) : (
                          <>
                            {/* Mini featured card */}
                            <Link
                              href={cat.featured.link}
                              onClick={(e) =>
                                handleNavClick(e, cat.featured.link)
                              }
                              className="relative h-28 rounded-xl overflow-hidden block shadow"
                            >
                              <Image
                                src={cat.featured.image}
                                alt={cat.featured.title}
                                fill
                                sizes="(max-width: 1024px) 100vw, 400px"
                                className="object-cover"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                              <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between">
                                <span className="font-oswald text-xs uppercase font-bold text-white">
                                  {cat.featured.title}
                                </span>
                                <span className="w-6 h-6 rounded-full bg-white text-black flex items-center justify-center text-[10px]">
                                  →
                                </span>
                              </div>
                            </Link>

                            {/* Links list */}
                            <div className="space-y-1.5 pl-2">
                              {[...cat.col1, ...cat.col2].map((sub, sIdx) => (
                                <Link
                                  key={sIdx}
                                  href={sub.href}
                                  onClick={(e) => handleNavClick(e, sub.href)}
                                  className={`block text-xs py-1 transition-colors ${sub.isAction
                                      ? "text-[#F5B82E] font-bold"
                                      : "text-gray-300 hover:text-white"
                                    }`}
                                >
                                  • {sub.name}
                                </Link>
                              ))}
                            </div>
                          </>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Direct Links: Client | Contact Us */}
              {directNavLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="block text-sm font-oswald uppercase tracking-wider font-bold text-gray-200 hover:text-[#F5B82E] py-2 border-b border-white/10"
                >
                  {link.name}
                </Link>
              ))}

              {/* Mobile Group Network Infinite Ticker */}
              <div className="pt-2 pb-1">
                <div className="text-[10px] font-oswald uppercase tracking-widest text-[#F5B82E] font-bold mb-2 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F5B82E]" />
                  <span>Group Network Brands</span>
                </div>
                <div className="rounded-xl bg-white/5 border border-white/10 p-3 overflow-hidden relative">
                  <div className="animate-header-marquee flex items-center">
                    {repeatedAttachedLogos.map((logo, idx) => (
                      <div key={idx} className="px-4 flex-shrink-0">
                        <Image
                          src={logo.src}
                          alt={logo.name}
                          width={logo.width}
                          height={logo.height}
                          className="h-5 w-auto object-contain filter grayscale contrast-125 opacity-75 brightness-200"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Mobile CTA Button */}
              <div className="pt-4">
                <Link
                  href="/#contact-section"
                  onClick={(e) => handleNavClick(e, "/#contact-section")}
                  className="w-full py-3.5 rounded-full bg-[#F5B82E] text-black font-oswald text-xs uppercase tracking-widest font-bold flex items-center justify-center gap-2 shadow-lg"
                >
                  <span>Get a quote</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
