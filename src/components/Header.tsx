"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import SignageGroupLogo from "./SignageGroupLogo";
import { ChevronDown, Menu, X } from "lucide-react";

const mainNavItems = [
  { name: "HOME", href: "#hero" },
  { name: "ABOUT", href: "#section-about" },
  { name: "TEAM", href: "#section-team" },
  { name: "SERVICES", href: "#section-services" },
  { name: "WORK", href: "#section-work" },
  { name: "CLIENTS", href: "#section-clients" },
  { name: "CONTACT", href: "#contact-section" },
];

const heroesItems = [
  "Consultancy & Design",
  "Event Look & Feel",
  "Wayfinding Signs",
  "Retail POS",
  "OOH Outdoor Media",
  "Fleet Wrap Graphics",
  "Large Format Printing",
  "Operations & Maintenance",
  "World Class Supplies",
];

const blogItems = [
  { name: "Cricket Event Branding", href: "#" },
  { name: "Commonwealth Games 2010", href: "#" },
  { name: "Maruti Suzuki POS Launch", href: "#" },
  { name: "OOH High Impact Innovations", href: "#" },
];

const pagesItems = [
  "Company Profile",
  "Our Infrastructure",
  "Process & Quality",
  "Accreditations",
  "Event Solutions",
  "Contact Us",
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      const sections = [
        "hero",
        "section-about",
        "section-team",
        "section-services",
        "section-work",
        "section-clients",
        "contact-section",
      ];

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const targetId = href.substring(1);
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        const headerOffset = 70;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
      setMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white text-[#121417] shadow-md py-3"
          : "bg-transparent text-white py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Left: Signage Group Logo */}
        <Link
          href="#hero"
          onClick={(e) => handleNavClick(e, "#hero")}
          className="flex items-center group"
        >
          <SignageGroupLogo variant={scrolled ? "dark" : "light"} />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-1 text-xs font-roboto font-semibold tracking-wider">
          {mainNavItems.map((item) => {
            const isActive =
              activeSection === item.href.replace("#", "") ||
              (item.href === "#hero" && activeSection === "hero");
            return (
              <div key={item.name} className="flex items-center">
                <Link
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`px-2.5 py-1 uppercase transition-colors duration-200 ${
                    isActive
                      ? "text-[#F5B82E]"
                      : scrolled
                      ? "hover:text-[#F5B82E] text-[#121417]"
                      : "hover:text-[#F5B82E] text-white"
                  }`}
                >
                  {item.name}
                </Link>
                <span
                  className={`text-[8px] mx-1 ${
                    scrolled ? "text-gray-400" : "text-white/40"
                  }`}
                >
                  •
                </span>
              </div>
            );
          })}

          {/* SOLUTIONS Dropdown */}
          <div
            className="relative flex items-center"
            onMouseEnter={() => setActiveDropdown("HEROES")}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button
              className={`px-2.5 py-1 uppercase flex items-center gap-1 transition-colors duration-200 ${
                scrolled
                  ? "text-[#121417] hover:text-[#F5B82E]"
                  : "text-white hover:text-[#F5B82E]"
              }`}
            >
              SOLUTIONS
              <ChevronDown size={12} />
            </button>
            <span
              className={`text-[8px] mx-1 ${
                scrolled ? "text-gray-400" : "text-white/40"
              }`}
            >
              •
            </span>

            <AnimatePresence>
              {activeDropdown === "HEROES" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-full left-0 w-60 bg-[#16181B] text-white shadow-xl py-2 border-t-2 border-[#F5B82E]"
                >
                  {heroesItems.map((hItem, idx) => (
                    <Link
                      key={idx}
                      href="#"
                      className="block px-4 py-2 text-xs text-gray-300 hover:text-[#F5B82E] hover:bg-white/5 transition-colors"
                    >
                      {hItem}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* CASE STUDIES Dropdown */}
          <div
            className="relative flex items-center"
            onMouseEnter={() => setActiveDropdown("BLOG")}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button
              className={`px-2.5 py-1 uppercase flex items-center gap-1 transition-colors duration-200 ${
                scrolled
                  ? "text-[#121417] hover:text-[#F5B82E]"
                  : "text-white hover:text-[#F5B82E]"
              }`}
            >
              CASE STUDIES
              <ChevronDown size={12} />
            </button>
            <span
              className={`text-[8px] mx-1 ${
                scrolled ? "text-gray-400" : "text-white/40"
              }`}
            >
              •
            </span>

            <AnimatePresence>
              {activeDropdown === "BLOG" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-full left-0 w-56 bg-[#16181B] text-white shadow-xl py-2 border-t-2 border-[#F5B82E]"
                >
                  {blogItems.map((bItem, idx) => (
                    <Link
                      key={idx}
                      href={bItem.href}
                      className="block px-4 py-2 text-xs text-gray-300 hover:text-[#F5B82E] hover:bg-white/5 transition-colors"
                    >
                      {bItem.name}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* ABOUT US Dropdown */}
          <div
            className="relative flex items-center"
            onMouseEnter={() => setActiveDropdown("PAGES")}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button
              className={`px-2.5 py-1 uppercase flex items-center gap-1 transition-colors duration-200 ${
                scrolled
                  ? "text-[#121417] hover:text-[#F5B82E]"
                  : "text-white hover:text-[#F5B82E]"
              }`}
            >
              COMPANY
              <ChevronDown size={12} />
            </button>

            <AnimatePresence>
              {activeDropdown === "PAGES" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-full right-0 w-48 bg-[#16181B] text-white shadow-xl py-2 border-t-2 border-[#F5B82E]"
                >
                  {pagesItems.map((pItem, idx) => (
                    <Link
                      key={idx}
                      href="#"
                      className="block px-4 py-2 text-xs text-gray-300 hover:text-[#F5B82E] hover:bg-white/5 transition-colors"
                    >
                      {pItem}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className={`lg:hidden p-2 rounded-md transition-colors ${
            scrolled ? "text-[#121417]" : "text-white"
          }`}
          aria-label="Toggle mobile menu"
        >
          {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-[#121417] border-t border-white/10 overflow-hidden"
          >
            <div className="px-6 py-6 space-y-3 font-roboto">
              {mainNavItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="block text-sm font-semibold uppercase text-gray-200 hover:text-[#F5B82E]"
                >
                  {item.name}
                </Link>
              ))}

              {/* Mobile SOLUTIONS */}
              <div>
                <button
                  onClick={() =>
                    setMobileSubmenu(
                      mobileSubmenu === "HEROES" ? null : "HEROES"
                    )
                  }
                  className="w-full flex justify-between items-center text-sm font-semibold uppercase text-gray-200 hover:text-[#F5B82E] py-1"
                >
                  SOLUTIONS <ChevronDown size={14} />
                </button>
                {mobileSubmenu === "HEROES" && (
                  <div className="pl-4 py-2 space-y-2 border-l border-white/10 my-1">
                    {heroesItems.map((hItem, idx) => (
                      <Link
                        key={idx}
                        href="#"
                        onClick={() => setMobileMenuOpen(false)}
                        className="block text-xs text-gray-400 hover:text-[#F5B82E]"
                      >
                        {hItem}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
