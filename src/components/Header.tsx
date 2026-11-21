"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import Image from "next/image";
import SignageGroupLogo from "./SignageGroupLogo";
import {
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  Phone,
  Sparkles,
  CheckCircle2,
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
    href: "#section-about",
    featured: {
      title: "About Signage Group",
      subtitle: "Pioneering visual communication & large-format manufacturing since 1998",
      image:
        "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80",
      badge: "Since 1998",
      link: "#section-about",
    },
    col1Title: "COMPANY OVERVIEW",
    col1: [
      { name: "Company Profile & 25-Year Story", href: "#section-about" },
      { name: "Leadership & Project Directors", href: "#section-team" },
      { name: "Our Manufacturing Philosophy", href: "#section-about" },
      { name: "Milestones & National Footprint", href: "#section-about" },
      { name: "Core Values & Engineering Culture", href: "#section-about" },
      { name: "Discover our full journey →", href: "#section-about", isAction: true },
    ],
    col2Title: "QUALITY & STANDARDS",
    col2: [
      { name: "ISO 9001:2015 Certified Quality", href: "#section-about" },
      { name: "Structural Safety & Wind Load Compliance", href: "#section-about" },
      { name: "Eco-Friendly Inks & Recyclable Substrates", href: "#section-about" },
      { name: "Nationwide Logistics & Fleet Network", href: "#section-about" },
      { name: "Corporate Governance & Accreditations", href: "#section-about" },
      { name: "Careers & Media Opportunities", href: "#contact-section" },
    ],
    callout: {
      title: "25+ Years of Excellence",
      description:
        "From bespoke architectural signs to international sporting tournaments, we manufacture ideas that endure.",
      ctaText: "Learn About Us",
      ctaHref: "#section-about",
      highlight: "Industry Pioneers",
    },
  },
  {
    id: "what-we-do",
    label: "What We Do",
    href: "#section-services",
    featured: {
      title: "Turnkey Brand Solutions",
      subtitle: "Full-spectrum design, fabrication & execution across India",
      image:
        "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=800&q=80",
      badge: "What We Do",
      link: "#section-services",
    },
    col1Title: "EVENT & ARENA BRANDING",
    col1: [
      { name: "Sports Stadium Look & Feel", href: "#section-services" },
      { name: "Perimeter Boards & Tier Wraps", href: "#section-services" },
      { name: "Wayfinding & Crowd Flow Signs", href: "#section-services" },
      { name: "Ceremony & Marquee Structures", href: "#section-services" },
      { name: "Player Dugouts & Media Backdrops", href: "#section-services" },
      { name: "Explore all event capabilities →", href: "#section-services", isAction: true },
    ],
    col2Title: "RETAIL & OUTDOOR MEDIA",
    col2: [
      { name: "Retail POS & Showroom Fixtures", href: "#section-services" },
      { name: "High-Impact OOH Unipoles & Billboards", href: "#section-services" },
      { name: "Fleet Wrap & Commercial Vehicles", href: "#section-services" },
      { name: "Architectural & 3D Metal Signage", href: "#section-services" },
      { name: "Dynamic LED Lightboxes & Displays", href: "#section-services" },
      { name: "Operations & Ongoing Maintenance", href: "#section-services" },
    ],
    callout: {
      title: "Have a project in mind?",
      description:
        "Tell us what you're planning — our engineering & nationwide production teams deliver turnkey visual solutions in 72 hours.",
      ctaText: "Get a quote",
      ctaHref: "#contact-section",
      highlight: "Turnkey Delivery",
    },
  },
  {
    id: "how-we-do",
    label: "How We Do",
    href: "#section-services",
    featured: {
      title: "Our 3-Stage Process",
      subtitle: "Define, Translate, and Install with zero margin for error",
      image:
        "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80",
      badge: "Execution Model",
      link: "#section-services",
    },
    col1Title: "METHODOLOGY & WORKFLOW",
    col1: [
      { name: "1. Define & Design (Consultation & 3D)", href: "#section-services" },
      { name: "2. Translate & Produce (In-House Build)", href: "#section-services" },
      { name: "3. Install & Monitor (Nationwide Deployment)", href: "#section-services" },
      { name: "Structural Wind & Load Calculations", href: "#section-services" },
      { name: "Color Management & Pantone Calibration", href: "#section-services" },
      { name: "See our complete methodology →", href: "#section-services", isAction: true },
    ],
    col2Title: "INFRASTRUCTURE & TECH",
    col2: [
      { name: "High-Speed Industrial UV Flatbed Printers", href: "#section-services" },
      { name: "Eco-Solvent & Latex Large Format Tech", href: "#section-services" },
      { name: "CNC Routers & Precision Laser Cutters", href: "#section-services" },
      { name: "Automated Channel Letter Benders", href: "#section-services" },
      { name: "In-House Metal & Acrylic Fabrication", href: "#section-services" },
      { name: "24/7 Quality Testing & Durability Lab", href: "#section-services" },
    ],
    callout: {
      title: "Flawless Precision",
      description:
        "Every millimeter engineered for durability, color fidelity, and structural compliance in extreme weather conditions.",
      ctaText: "View Infrastructure",
      ctaHref: "#section-services",
      highlight: "Engineering First",
    },
  },
  {
    id: "group-companies",
    label: "Group Companies",
    href: "#section-about",
    featured: {
      title: "The Signage Ecosystem",
      subtitle: "Specialized operating units delivering end-to-end synergy",
      image:
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
      badge: "Group Network",
      link: "#section-about",
    },
    col1Title: "CORE OPERATING DIVISIONS",
    col1: [
      { name: "Signage Event Solutions (Stadiums & Sports)", href: "#section-work" },
      { name: "Signage Retail & POS (National Showrooms)", href: "#section-services" },
      { name: "Signage OOH Media (Billboards & Transit)", href: "#section-services" },
      { name: "Signage Architectural & Wayfinding", href: "#section-about" },
      { name: "Signage Fleet Graphics (Commercial Wraps)", href: "#section-services" },
      { name: "Explore our corporate ecosystem →", href: "#section-about", isAction: true },
    ],
    col2Title: "SPECIALIZED ENTITIES",
    col2: [
      { name: "Signage Print & Tech (Advanced UV & Large Format)", href: "#section-about" },
      { name: "Signage Turnkey Ops & Maintenance (24/7 Care)", href: "#section-services" },
      { name: "Signage Nationwide Logistics & Transport", href: "#section-about" },
      { name: "Signage Sustainable Substrates & Green Media", href: "#section-about" },
      { name: "Signage Global Tenders & Joint Ventures", href: "#contact-section" },
      { name: "Signage Engineering & R&D Hub", href: "#section-about" },
    ],
    callout: {
      title: "Synergistic Scale",
      description:
        "Unified under The Signage Group umbrella to provide seamless turnkey execution without third-party dependencies.",
      ctaText: "Partner With Us",
      ctaHref: "#contact-section",
      highlight: "End-to-End Synergy",
    },
  },
];

const directNavLinks = [
  { name: "Client", href: "#section-clients" },
  { name: "Contact Us", href: "#contact-section" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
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
    if (href.startsWith("#")) {
      e.preventDefault();
      const targetId = href.substring(1);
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
      setActiveDropdown(null);
      setMobileMenuOpen(false);
    }
  };

  const activeCategory = dropdownCategories.find(
    (c) => c.id === activeDropdown
  );

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md text-[#121417] shadow-[0_4px_20px_rgba(0,0,0,0.08)] py-3"
            : "bg-[#121417]/85 backdrop-blur-md text-white py-4 border-b border-white/10"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <Link
            href="#hero"
            onClick={(e) => handleNavClick(e, "#hero")}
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
                    className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-roboto font-semibold tracking-wide uppercase transition-all duration-200 cursor-pointer ${
                      isOpen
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
                      className={`transition-transform duration-300 ${
                        isOpen ? "rotate-180 text-[#F5B82E]" : "opacity-60"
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
                className={`px-3.5 py-1.5 rounded-full text-xs font-roboto font-semibold tracking-wide uppercase transition-colors duration-200 ${
                  scrolled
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
              href="#contact-section"
              onClick={(e) => handleNavClick(e, "#contact-section")}
              className={`hidden sm:inline-flex items-center gap-2.5 pl-4 pr-1.5 py-1.5 rounded-full text-xs font-roboto font-bold uppercase tracking-wider transition-all duration-300 shadow-sm group ${
                scrolled
                  ? "bg-[#121417] text-white hover:bg-[#F5B82E] hover:text-black"
                  : "bg-white text-black hover:bg-[#F5B82E] hover:text-black"
              }`}
            >
              <span>Get a quote</span>
              <span className="w-7 h-7 rounded-full bg-[#F5B82E] text-black flex items-center justify-center group-hover:scale-110 group-hover:bg-[#121417] group-hover:text-[#F5B82E] transition-all duration-300">
                <ArrowRight size={13} />
              </span>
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
                <motion.div
                  key={activeCategory.id}
                  initial={{ opacity: 0, y: -8, scale: 0.99 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.99 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="bg-white text-gray-900 rounded-3xl shadow-[0_25px_70px_-15px_rgba(0,0,0,0.35)] border border-gray-100 p-6 xl:p-8 flex items-stretch gap-6 xl:gap-8"
                >
                  {/* Left Box: MindMarket Photo Card */}
                  <Link
                    href={activeCategory.featured.link}
                    onClick={(e) =>
                      handleNavClick(e, activeCategory.featured.link)
                    }
                    className="relative w-72 xl:w-80 h-[340px] rounded-2xl overflow-hidden group cursor-pointer flex-shrink-0 shadow-md bg-gray-900 block"
                  >
                    <Image
                      src={activeCategory.featured.image}
                      alt={activeCategory.featured.title}
                      fill
                      sizes="(max-width: 1280px) 288px, 320px"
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
                        <h4 className="font-oswald text-xl xl:text-2xl font-bold uppercase tracking-wide text-white leading-tight">
                          {activeCategory.featured.title}
                        </h4>
                        <p className="text-xs text-gray-300 font-roboto mt-1 line-clamp-2">
                          {activeCategory.featured.subtitle}
                        </p>
                      </div>

                      {/* White circle with arrow button (MindMarket style) */}
                      <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 group-hover:bg-[#F5B82E] transition-all duration-300">
                        <ArrowRight size={16} />
                      </div>
                    </div>
                  </Link>

                  {/* Center Box: Two Columns of Links */}
                  <div className="flex-1 grid grid-cols-2 gap-x-8 gap-y-1 py-1">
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
                            className={`group flex items-center gap-2 py-1.5 text-xs font-roboto transition-all duration-200 ${
                              item.isAction
                                ? "text-[#D99A16] font-bold mt-2 hover:underline"
                                : "text-gray-700 hover:text-black hover:translate-x-1"
                            }`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full transition-colors duration-200 ${
                                item.isAction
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
                            className={`group flex items-center gap-2 py-1.5 text-xs font-roboto transition-all duration-200 ${
                              item.isAction
                                ? "text-[#D99A16] font-bold mt-2 hover:underline"
                                : "text-gray-700 hover:text-black hover:translate-x-1"
                            }`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full transition-colors duration-200 ${
                                item.isAction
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

                  {/* Right Box: Quick Project Callout Card */}
                  <div className="w-64 xl:w-72 bg-[#F8F7F3] border border-stone-200/70 rounded-2xl p-5 flex flex-col justify-between flex-shrink-0">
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
                        className={`transition-transform duration-200 ${
                          isExpanded ? "rotate-180 text-[#F5B82E]" : ""
                        }`}
                      />
                    </button>

                    {isExpanded && (
                      <div className="pt-2 pb-3 space-y-3 pl-2">
                        {/* Mini featured card */}
                        <Link
                          href={cat.featured.link}
                          onClick={(e) => handleNavClick(e, cat.featured.link)}
                          className="relative h-28 rounded-xl overflow-hidden block shadow"
                        >
                          <Image
                            src={cat.featured.image}
                            alt={cat.featured.title}
                            fill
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
                              className={`block text-xs py-1 transition-colors ${
                                sub.isAction
                                  ? "text-[#F5B82E] font-bold"
                                  : "text-gray-300 hover:text-white"
                              }`}
                            >
                              • {sub.name}
                            </Link>
                          ))}
                        </div>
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

              {/* Mobile CTA Button */}
              <div className="pt-4">
                <Link
                  href="#contact-section"
                  onClick={(e) => handleNavClick(e, "#contact-section")}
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
