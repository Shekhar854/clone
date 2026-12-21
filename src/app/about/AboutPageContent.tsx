"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import {
  ChevronRight,
  Sparkles,
  ShieldCheck,
  Target,
  Compass,
  Building2,
  MapPin,
  Calendar,
  Award,
  Users,
  Briefcase,
  CheckCircle2,
  ArrowRight,
  Factory,
  Truck,
  Leaf,
  Cpu,
  Mail,
} from "lucide-react";
import { LinkedinIcon, TwitterIcon } from "@/components/SocialIcons";
import PanIndiaMap from "@/components/PanIndiaMap";

// --- DATA DEFINITIONS ---

// 1. Stats
const stats = [
  { value: "45+", label: "Years Industrial Heritage", detail: "Pioneering since 1981" },
  { value: "50,000+", label: "Projects Delivered", detail: "Pan-India brand assets" },
  { value: "60,000", unit: "SQ.FT", label: "Central Mega-Plant", detail: "Integrated fabrication in Delhi NCR" },
  { value: "100%", label: "Pan-India Execution", detail: "28 States & 8 Union Territories" },
];

// 2. Mission Pillars
const missionPillars = [
  {
    icon: <ShieldCheck className="w-6 h-6 text-[#F5B82E]" />,
    title: "Structural Safety & Wind Load Zero-Tolerance",
    desc: "Every pylon, high-rise building wrap, and cantilevered sign is mathematically engineered for localized cyclonic wind velocities and seismic zones with certified CAD simulations.",
  },
  {
    icon: <Target className="w-6 h-6 text-[#F5B82E]" />,
    title: "Micrometer Precision & Brand Integrity",
    desc: "Strict Pantone PMS color calibration, CNC laser routing tolerances within 0.1mm, and optical LED diffusers eliminating glare and hot-spots across day and night illumination.",
  },
  {
    icon: <Factory className="w-6 h-6 text-[#F5B82E]" />,
    title: "End-to-End Turnkey Accountability",
    desc: "No outsourced fragmentation. From architectural surveys, structural steel fabrication, and UV curing to certified high-altitude rigging and post-install warranties.",
  },
];

// 3. Vision Pillars
const visionPillars = [
  {
    icon: <Leaf className="w-6 h-6 text-[#F5B82E]" />,
    title: "Sustainable & Circular Substrates",
    desc: "Transitioning Indian signage into zero-VOC water-based latex inks, 100% recyclable non-PVC architectural media, and solar-hybrid low-energy illuminated pylons.",
  },
  {
    icon: <Cpu className="w-6 h-6 text-[#F5B82E]" />,
    title: "Intelligent IoT & Dynamic Signage",
    desc: "Integrating sensor-driven ambient illumination, remote health monitoring for large-format media, and interactive digital-physical wayfinding networks.",
  },
  {
    icon: <Building2 className="w-6 h-6 text-[#F5B82E]" />,
    title: "National Infrastructure Vanguard",
    desc: "Setting world-class visual benchmarks for India's high-speed rail corridors, greenfield international airports, sports stadiums, and smart city commercial centers.",
  },
];

// 4. Timeline Milestones
const milestones = [
  {
    year: "1998",
    title: "The Workshop Foundation",
    tagline: "Humble beginnings in precision steel & acrylics",
    desc: "The Signage Group commenced operations as a specialized engineering workshop in Delhi NCR with 8 master fabricators, delivering bespoke neon and architectural metal signs to early retail pioneers.",
    highlight: "First ISO standard fabrication processes implemented",
  },
  {
    year: "2004",
    title: "Nationwide Banking & Retail Rollout",
    tagline: "Scaling from single cities to national networks",
    desc: "Secured our first multi-state turnkey contract to deliver 500+ branded branches and retail outlets across 18 states in a record 90-day turnaround, establishing our reputation for rapid mobilization.",
    highlight: "Created dedicated mobile installation crews",
  },
  {
    year: "2010",
    title: "International Sporting Mega-Events",
    tagline: "High-stakes stadium overlays & city wayfinding",
    desc: "Appointed turnkey signage and spatial wayfinding contractor for major capital sporting spectacles. Successfully branded multi-venue sports complexes, media tribunes, and transit hubs under tight international deadlines.",
    highlight: "Zero-defect delivery across 12 stadium zones",
  },
  {
    year: "2016",
    title: "60,000 Sq.Ft Automated Mega-Facility",
    tagline: "Industrializing high-speed digital fabrication",
    desc: "Commissioned our flagship state-of-the-art manufacturing plant in Delhi NCR, integrating 5-meter UV roll-to-roll printers, multi-axis fiber lasers, robotic channel letter benders, and electrostatic powder coating booths.",
    highlight: "Production output capacity expanded by 400%",
  },
  {
    year: "2021",
    title: "Pan-India Regional Hubs & Logistics Fleet",
    tagline: "Guaranteed 48-hour rapid site response",
    desc: "In response to growing demand from Fortune 500 tech campuses and national infrastructure projects, we established 4 regional deployment hubs in Mumbai, Bengaluru, Hyderabad, and Kolkata with our own dedicated vehicle fleet.",
    highlight: "ISO 9001:2015 recertification with zero non-conformity",
  },
  {
    year: "2024–2026+",
    title: "Smart Signage & Sustainable Future",
    tagline: "Leading the green revolution in visual media",
    desc: "Pioneering closed-loop recycled substrates, biodegradable display fabrics, IoT remote diagnostic illumination, and solar-powered skyline structures across major Indian airports and smart metro corridors.",
    highlight: "Targeting 100% circular materials across product lines",
  },
];

// 5. Where We Are (Locations)
const locations = [
  {
    type: "Headquarters & Central Mega-Facility",
    city: "Delhi NCR (Greater Noida / Faridabad Industrial Belt)",
    area: "60,000 Sq. Ft. Facility",
    role: "Central engineering, high-volume CNC routing, 5m UV curing, cleanroom powder coating, and structural steel assembly.",
    stats: "150+ In-House Engineers & Master Fabricators",
    isHQ: true,
  },
  {
    type: "Western Regional Deployment Hub",
    city: "Mumbai & Pune Corridor",
    area: "12,000 Sq. Ft. Logistics Hub",
    role: "Serving corporate BFSI headquarters, luxury retail flagships, and coastal corrosion-resistant marine installations.",
    stats: "30+ Certified Height Riggers & Cranes",
    isHQ: false,
  },
  {
    type: "Southern Tech & Aerospace Hub",
    city: "Bengaluru, Hyderabad & Chennai",
    area: "15,000 Sq. Ft. Facility & Depot",
    role: "Specializing in massive IT campuses, SEZ corporate wayfinding, electronics manufacturing facilities, and international airports.",
    stats: "40+ Structural Technicians & Fleet Trucks",
    isHQ: false,
  },
  {
    type: "Eastern Infrastructure Hub",
    city: "Kolkata & Bhubaneswar",
    area: "8,500 Sq. Ft. Operational Base",
    role: "Supporting eastern port developments, railway station upgrades, highway pylon networks, and multi-state retail chains.",
    stats: "20+ Dedicated Installation Specialists",
    isHQ: false,
  },
];

// 6. Visionaries (3 Circular Portraits)
const visionaries = [
  {
    name: "Rajiv Sharma",
    role: "Founder & Managing Director",
    credentials: "30+ Years in Industrial Branding",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
    bio: "Pioneered the transition of Indian signage from fragmented craftsmanship to industrialized, CAD-driven structural manufacturing. Steering corporate strategy and public mega-infrastructure partnerships.",
    quote: "True architectural signage doesn't just display a name—it anchors a physical landmark in collective human memory.",
    socials: { linkedin: "#", twitter: "#", email: "rajiv@signagegroup.com" },
  },
  {
    name: "Sunil Thathera",
    role: "Co-Founder & Executive Director (Engineering)",
    credentials: "Master of Precision Fabrication & CNC Automation",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80",
    bio: "The technical vanguard behind The Signage Group's automated production floors. Introduced 5-meter UV curing, robotic channel bending, and fiber-laser metal cutting to our 60,000 sq.ft facility.",
    quote: "Precision is not an accident. It is measured in tenths of a millimeter and tested against extreme weather conditions.",
    socials: { linkedin: "#", twitter: "#", email: "sunil@signagegroup.com" },
  },
  {
    name: "Pooja Sharma",
    role: "Director of Brand Strategy & Global Alliances",
    credentials: "Brand Governance & Sustainable Materials Vanguard",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
    bio: "Directs high-profile brand compliance for Fortune 500 multinationals and spearheads our corporate ESG transition to zero-PVC, biodegradable substrates, and solar-hybrid illumination.",
    quote: "Visual communication must evolve. Our duty is delivering striking visual impact with the lowest environmental footprint.",
    socials: { linkedin: "#", twitter: "#", email: "pooja@signagegroup.com" },
  },
];

// 7. Core Team (3 Circular Portraits)
const teamMembers = [
  {
    name: "Anil Kapoor",
    role: "Chief Operating Officer & Head of Nationwide Rigging",
    credentials: "22+ Years High-Altitude Safety & Pan-India Logistics",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
    bio: "Commands our 150+ certified high-altitude rigging personnel and fleet distribution across 28 states, guaranteeing zero site accidents and 48-hour mobilization for mega-projects.",
    focus: "Pan-India Logistics • Heavy Crane Rigging • Safety Protocols",
    socials: { linkedin: "#", twitter: "#" },
  },
  {
    name: "Vikram Singh",
    role: "Chief Technology Officer & Lead Structural Engineer",
    credentials: "M.Tech Structural Dynamics • Wind-Load Specialist",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80",
    bio: "Directs FEA wind-load simulations, seismic anchorage design, and IoT-enabled illumination electronics for high-rise architectural pylons and stadium video walls.",
    focus: "Seismic Design • Wind Simulations • IoT Telemetry",
    socials: { linkedin: "#", twitter: "#" },
  },
  {
    name: "Meera Gupta",
    role: "Head of Industrial Design & Architectural Wayfinding",
    credentials: "B.Arch • Spatial Wayfinding & BIM Integration",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80",
    bio: "Specializes in human crowd psychology, transit flow analysis, and BIM-integrated wayfinding systems for international airports, mega-hospitals, and smart tech parks.",
    focus: "Spatial Psychology • Transit Wayfinding • BIM Modeling",
    socials: { linkedin: "#", twitter: "#" },
  },
];

// 8. Advisory Board (3 Circular Portraits)
const advisors = [
  {
    name: "Dr. Arvind K. Mehta",
    role: "Senior Structural & Wind-Load Engineering Advisor",
    credentials: "Former IIT Structural Dynamics Fellow • Ph.D. Civil Eng.",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80",
    advisoryScope:
      "35+ years advising national infrastructure ministries. Provides independent mathematical validation for our high-altitude pylons and cyclone-resistant exterior structures.",
    badge: "Structural Dynamics & Safety",
  },
  {
    name: "Elena Rostova",
    role: "Global Materials & Green Chemistry Consultant",
    credentials: "M.Sc. Polymer Science • European Circular Materials Council",
    image: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=600&q=80",
    advisoryScope:
      "Advises our R&D lab on biodegradable non-PVC fabrics, water-based UV coatings, and optical diffusers that cut electricity consumption by up to 45%.",
    badge: "Circular Substrates & ESG",
  },
  {
    name: "K. S. Narayanan",
    role: "Mega-Infrastructure & Public Policy Advisor",
    credentials: "Ex-Senior Advisor to National Highways & Airport Authorities",
    image: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=600&q=80",
    advisoryScope:
      "Guides the group on statutory compliance with national highway retroreflective standards, airport passenger safety bylaws, and public tender governance.",
    badge: "Public Policy & Compliance",
  },
];

export default function AboutPageContent() {
  const [activeMilestone, setActiveMilestone] = useState(0);

  return (
    <div className="bg-[#121417] text-white selection:bg-[#F5B82E] selection:text-black">
      {/* =========================================================================
          SECTION 1: HERO / ABOUT INTRO
      ========================================================================= */}
      <section id="about-intro" className="relative pt-24 pb-20 overflow-hidden border-b border-white/10">
        {/* Subtle Ambient Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-[#F5B82E]/10 via-[#F5B82E]/5 to-transparent blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Breadcrumb Navigation */}
          <nav className="flex items-center gap-2 text-xs font-roboto text-gray-400 mb-8">
            <Link href="/" className="hover:text-[#F5B82E] transition-colors">
              Home
            </Link>
            <ChevronRight size={13} className="text-gray-600" />
            <span className="text-[#F5B82E] font-medium">About Us</span>
          </nav>

          {/* Hero Header */}
          <div className="text-center max-w-4xl mx-auto mb-14">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F5B82E]/15 border border-[#F5B82E]/30 text-[#F5B82E] text-xs font-oswald uppercase tracking-widest font-bold mb-6"
            >
              <ShieldCheck size={14} />
              <span>EST.1981 • 45+ YEARS OF VISUAL EXCELLENCE</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-oswald text-4xl sm:text-6xl lg:text-7xl uppercase font-extrabold tracking-tight text-white mb-6 leading-tight"
            >
              Giving Life to Ideas With{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F5B82E] via-[#F3B01E] to-white">
                Industrial Precision
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-xl text-gray-300 font-roboto leading-relaxed font-light max-w-3xl mx-auto"
            >
              From monumental skyline pylons to fast-track stadium overlays, <strong className="text-white font-medium">The Signage Group</strong> is India’s turnkey powerhouse for architectural branding, large-format manufacturing, and certified national installations.
            </motion.p>
          </div>

          {/* 4 Stats Grid Bar */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-16">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + idx * 0.1 }}
                className="p-6 rounded-2xl bg-[#181B20] border border-white/10 hover:border-[#F5B82E]/50 transition-all duration-300 group shadow-lg text-center"
              >
                <div className="font-oswald text-3xl sm:text-5xl font-extrabold text-[#F5B82E] mb-2 tracking-tight flex items-baseline justify-center gap-1">
                  <span>{stat.value}</span>
                  {stat.unit && <span className="text-sm font-semibold text-gray-400">{stat.unit}</span>}
                </div>
                <div className="font-oswald uppercase text-xs tracking-wider text-white font-bold mb-1">
                  {stat.label}
                </div>
                <div className="font-roboto text-xs text-gray-400 font-light">
                  {stat.detail}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Hero Feature Showcase Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl h-80 sm:h-[460px] w-full"
          >
            <Image
              src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1800&q=80"
              alt="The Signage Group Advanced Manufacturing Facility"
              fill
              priority
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#121417] via-[#121417]/50 to-transparent" />
            <div className="absolute inset-0 bg-black/30" />

            {/* Bottom Overlay Info */}
            <div className="absolute bottom-6 sm:bottom-10 left-6 sm:left-10 right-6 sm:right-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <span className="px-3 py-1 rounded-full bg-[#F5B82E] text-black text-[10px] font-oswald uppercase tracking-widest font-bold inline-block mb-3">
                  Integrated Manufacturing Plant • Delhi NCR
                </span>
                <h3 className="font-oswald text-2xl sm:text-4xl uppercase font-bold text-white tracking-wide">
                  Where Heavy Engineering Meets Architectural Elegance
                </h3>
                <p className="font-roboto text-xs sm:text-sm text-gray-200 mt-2 font-light line-clamp-2">
                  Operating multi-axis CNC routers, 5m roll-to-roll UV curing lines, robotic channel benders, and cleanroom powder coating booths under one roof.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Link
                  href="/what-we-do"
                  className="px-5 py-3 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white font-oswald text-xs uppercase tracking-wider font-semibold hover:bg-[#F5B82E] hover:text-black hover:border-[#F5B82E] transition-all flex items-center gap-2"
                >
                  <span>Explore Capabilities</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: MISSION
      ========================================================================= */}
      <section id="mission" className="py-24 bg-[#14171B] border-b border-white/10 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-oswald uppercase tracking-widest text-[#F5B82E] font-bold inline-flex items-center gap-1.5">
              <Target size={14} />
              <span>01. Our Driving Purpose</span>
            </span>
            <h2 className="font-oswald text-3xl sm:text-5xl uppercase font-bold text-white tracking-wide mt-2">
              Mission Statement
            </h2>
            <div className="w-16 h-1 bg-[#F5B82E] mx-auto mt-4 rounded-full" />
          </div>

          {/* High-Impact Mission Statement Card */}
          <div className="rounded-3xl bg-gradient-to-br from-[#1C1F25] to-[#16181D] border border-[#F5B82E]/30 p-8 sm:p-14 shadow-2xl mb-12 relative overflow-hidden">
            <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-[#F5B82E]/5 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-4xl mx-auto text-center space-y-6">
              <div className="font-oswald text-xs sm:text-sm uppercase tracking-widest text-[#F5B82E] font-semibold">
                — Our Corporate Mandate Since Day One —
              </div>
              <blockquote className="font-roboto text-xl sm:text-3xl text-white font-light italic leading-relaxed">
                “To engineer world-class, structurally resilient, and architecturally inspiring visual communication assets that transform physical spaces, elevate brand prestige, and set uncompromised benchmarks in safety, quality, and precision fabrication.”
              </blockquote>
              <div className="font-oswald text-xs uppercase tracking-wider text-gray-400 font-medium">
                The Signage Group Executive Commitment
              </div>
            </div>
          </div>

          {/* 3 Mission Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {missionPillars.map((pillar, idx) => (
              <div
                key={idx}
                className="p-8 rounded-2xl bg-[#181B20] border border-white/10 hover:border-[#F5B82E] transition-all duration-300 group shadow-lg flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#F5B82E]/10 border border-[#F5B82E]/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    {pillar.icon}
                  </div>
                  <h3 className="font-oswald text-xl uppercase font-bold text-white mb-3 group-hover:text-[#F5B82E] transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="font-roboto text-sm text-gray-400 font-light leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-2 text-xs font-oswald uppercase text-[#F5B82E] font-semibold">
                  <CheckCircle2 size={13} />
                  <span>Standard Execution Protocol</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: VISION
      ========================================================================= */}
      <section id="vision" className="py-24 bg-[#121417] border-b border-white/10 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-oswald uppercase tracking-widest text-[#F5B82E] font-bold inline-flex items-center gap-1.5">
              <Compass size={14} />
              <span>02. The Road Ahead</span>
            </span>
            <h2 className="font-oswald text-3xl sm:text-5xl uppercase font-bold text-white tracking-wide mt-2">
              Vision Statement
            </h2>
            <div className="w-16 h-1 bg-[#F5B82E] mx-auto mt-4 rounded-full" />
          </div>

          {/* High-Impact Vision Statement Card */}
          <div className="rounded-3xl bg-gradient-to-br from-[#1A1D23] to-[#14161A] border border-white/10 p-8 sm:p-14 shadow-2xl mb-12 relative overflow-hidden">
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <div className="font-oswald text-xs sm:text-sm uppercase tracking-widest text-[#F5B82E] font-semibold">
                — Shaping Tomorrow&apos;s Physical Skylines —
              </div>
              <blockquote className="font-roboto text-xl sm:text-3xl text-white font-light italic leading-relaxed">
                “To be the undisputed global benchmark in intelligent architectural signage, sustainable OOH media, and mega-event branding ecosystems—integrating smart illumination, recycled eco-substrates, and digital-physical convergence across India and international markets.”
              </blockquote>
              <div className="font-oswald text-xs uppercase tracking-wider text-gray-400 font-medium">
                Pioneering The Next 25 Years of Visual Engineering
              </div>
            </div>
          </div>

          {/* 3 Vision Initiatives */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {visionPillars.map((pillar, idx) => (
              <div
                key={idx}
                className="p-8 rounded-2xl bg-[#16181C] border border-white/10 hover:border-[#F5B82E] transition-all duration-300 group shadow-lg flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#F5B82E]/10 border border-[#F5B82E]/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    {pillar.icon}
                  </div>
                  <h3 className="font-oswald text-xl uppercase font-bold text-white mb-3 group-hover:text-[#F5B82E] transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="font-roboto text-sm text-gray-400 font-light leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-2 text-xs font-oswald uppercase text-[#F5B82E] font-semibold">
                  <Sparkles size={13} />
                  <span>Strategic 2026+ Focus</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: TIMELINE / HISTORY
      ========================================================================= */}
      <section id="timeline" className="py-24 bg-[#14171B] border-b border-white/10 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-oswald uppercase tracking-widest text-[#F5B82E] font-bold inline-flex items-center gap-1.5">
              <Calendar size={14} />
              <span>03. Heritage & Milestones</span>
            </span>
            <h2 className="font-oswald text-3xl sm:text-5xl uppercase font-bold text-white tracking-wide mt-2">
              Timeline / History
            </h2>
            <p className="font-roboto text-sm text-gray-400 mt-4 max-w-2xl mx-auto">
              A 45+ year chronicle of relentless industrial growth, pioneering technology adoption, and landmark national installations.
            </p>
            <div className="w-16 h-1 bg-[#F5B82E] mx-auto mt-4 rounded-full" />
          </div>

          {/* Interactive Milestone Selector Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
            {milestones.map((item, idx) => (
              <button
                key={idx}
                onClick={() => setActiveMilestone(idx)}
                className={`px-4 sm:px-6 py-2.5 rounded-full font-oswald text-xs sm:text-sm uppercase tracking-wider font-bold transition-all duration-300 ${activeMilestone === idx
                  ? "bg-[#F5B82E] text-black shadow-lg shadow-[#F5B82E]/20 scale-105"
                  : "bg-[#181B20] text-gray-400 border border-white/10 hover:text-white hover:border-[#F5B82E]/50"
                  }`}
              >
                {item.year}
              </button>
            ))}
          </div>

          {/* Active Milestone Highlight Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeMilestone}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="rounded-3xl bg-[#181B20] border border-[#F5B82E]/40 p-8 sm:p-12 shadow-2xl mb-16"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-white/10">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="font-oswald text-4xl sm:text-6xl font-extrabold text-[#F5B82E]">
                      {milestones[activeMilestone].year}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-oswald uppercase tracking-wider text-gray-300">
                      Major Milestone 0{activeMilestone + 1}
                    </span>
                  </div>
                  <h3 className="font-oswald text-2xl sm:text-3xl uppercase font-bold text-white mt-2">
                    {milestones[activeMilestone].title}
                  </h3>
                  <p className="font-roboto text-sm text-[#F5B82E] font-medium mt-1">
                    {milestones[activeMilestone].tagline}
                  </p>
                </div>

                <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-roboto text-gray-300 flex items-center gap-2">
                  <Award size={16} className="text-[#F5B82E]" />
                  <span>{milestones[activeMilestone].highlight}</span>
                </div>
              </div>

              <div className="pt-6">
                <p className="font-roboto text-base sm:text-lg text-gray-300 font-light leading-relaxed">
                  {milestones[activeMilestone].desc}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Full Chronological Milestone Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {milestones.map((m, idx) => (
              <div
                key={idx}
                onClick={() => setActiveMilestone(idx)}
                className={`p-6 rounded-2xl cursor-pointer transition-all duration-300 border ${activeMilestone === idx
                  ? "bg-[#181B20] border-[#F5B82E] shadow-lg"
                  : "bg-[#16181C] border-white/5 hover:border-white/20"
                  }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-oswald text-2xl font-bold text-[#F5B82E]">{m.year}</span>
                  <span className="text-[10px] font-oswald uppercase tracking-widest px-2 py-0.5 rounded bg-white/5 text-gray-400">
                    Step {idx + 1}
                  </span>
                </div>
                <h4 className="font-oswald text-lg font-bold uppercase text-white mb-2">
                  {m.title}
                </h4>
                <p className="font-roboto text-xs text-gray-400 font-light line-clamp-3 leading-relaxed">
                  {m.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 5: WHERE WE ARE (NATIONWIDE FOOTPRINT)
      ========================================================================= */}
      <section id="footprint" className="py-24 bg-[#121417] border-b border-white/10 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-oswald uppercase tracking-widest text-[#F5B82E] font-bold inline-flex items-center gap-1.5">
              <MapPin size={14} />
              <span>04. Geographic Reach</span>
            </span>
            <h2 className="font-oswald text-3xl sm:text-5xl uppercase font-bold text-white tracking-wide mt-2">
              Where We Are
            </h2>
            <p className="font-roboto text-sm text-gray-400 mt-4 max-w-2xl mx-auto">
              Centered at our 60,000 sq.ft industrial manufacturing plant in Delhi NCR, backed by 4 rapid-deployment logistics hubs guaranteeing 48-hour mobilization nationwide.
            </p>
            <div className="w-16 h-1 bg-[#F5B82E] mx-auto mt-4 rounded-full" />
          </div>

          {/* Interactive Pan-India Execution Map */}
          <PanIndiaMap />

          {/* Central Mega-Facility Spotlight Card */}
          <div className="rounded-3xl bg-gradient-to-r from-[#181B20] via-[#1E2228] to-[#181B20] border border-[#F5B82E]/50 p-8 sm:p-12 shadow-2xl mb-12">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5B82E] text-black font-oswald text-xs uppercase tracking-widest font-bold mb-4">
                  <Factory size={13} />
                  <span>Central Headquarters & Main Production Plant</span>
                </div>
                <h3 className="font-oswald text-3xl sm:text-4xl uppercase font-bold text-white mb-4">
                  Delhi NCR Industrial Mega-Hub
                </h3>
                <p className="font-roboto text-sm sm:text-base text-gray-300 font-light leading-relaxed mb-6">
                  With heritage dating back to 1984 (&ldquo;We are not into manufacturing of products, we manufacture ideas!&rdquo;), our primary manufacturing complex houses 60,000 sq.ft of precision production lines—backed by 5 coordinated workstations across Delhi NCR.
                </p>

                {/* 3-Unit Machinery Specs from Company Profile */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6 text-xs font-roboto">
                  <div className="p-3.5 rounded-xl bg-black/30 border border-white/10">
                    <div className="font-oswald uppercase text-[#F5B82E] font-bold tracking-wider mb-1">
                      Printing Unit
                    </div>
                    <p className="text-gray-300 leading-relaxed">
                      Roland 8-Color Digital, Vutek 10.5 Ft, Mutoh 84&rdquo;, HP 9000 Eco-Solvent, HP Scitex 950 UV &amp; Heidelberg Offset.
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-black/30 border border-white/10">
                    <div className="font-oswald uppercase text-[#F5B82E] font-bold tracking-wider mb-1">
                      Fabrication &amp; Erection
                    </div>
                    <p className="text-gray-300 leading-relaxed">
                      Gerber &lsquo;Sabre&rsquo; Router, Spot &amp; Argon Welding, Powder Coating Plant, Lathe, Pipe &amp; Sheet Bending.
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-black/30 border border-white/10">
                    <div className="font-oswald uppercase text-[#F5B82E] font-bold tracking-wider mb-1">
                      Screen &amp; Textile Unit
                    </div>
                    <p className="text-gray-300 leading-relaxed">
                      Cotton/Satin/Jeans backdrops, flags, T-shirts, caps, umbrellas &amp; 3M preferred media stock.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-4 text-xs font-roboto text-gray-300">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-[#F5B82E]" />
                    <span>ISO 9001:2015 Quality Certified</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-[#F5B82E]" />
                    <span>In-House Structural CAD & Simulation Cell</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-[#F5B82E]" />
                    <span>24/7 Quality Inspection Laboratory</span>
                  </div>
                </div>
              </div>

              <div className="bg-black/40 backdrop-blur-md rounded-2xl p-6 border border-white/10 lg:w-80 flex-shrink-0 text-center">
                <span className="font-oswald text-5xl font-extrabold text-[#F5B82E] block">
                  60,000
                </span>
                <span className="font-oswald uppercase text-xs tracking-widest text-white font-bold block mt-1">
                  Square Feet Facility
                </span>
                <div className="w-12 h-0.5 bg-[#F5B82E] mx-auto my-3" />
                <p className="font-roboto text-xs text-gray-400 font-light">
                  150+ in-house master engineers, certified riggers, and architectural fabricators operating round the clock.
                </p>
              </div>
            </div>
          </div>

          {/* Regional Hubs Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {locations.slice(1).map((loc, idx) => (
              <div
                key={idx}
                className="p-8 rounded-2xl bg-[#16181C] border border-white/10 hover:border-[#F5B82E] transition-all duration-300 shadow-xl flex flex-col justify-between group"
              >
                <div>
                  <div className="text-[10px] font-oswald uppercase tracking-widest text-[#F5B82E] font-bold mb-2">
                    {loc.type}
                  </div>
                  <h4 className="font-oswald text-2xl font-bold uppercase text-white mb-2 group-hover:text-[#F5B82E] transition-colors">
                    {loc.city}
                  </h4>
                  <div className="inline-block px-2.5 py-1 rounded bg-white/5 text-gray-300 font-oswald text-xs uppercase tracking-wider mb-4 border border-white/5">
                    {loc.area}
                  </div>
                  <p className="font-roboto text-xs sm:text-sm text-gray-400 font-light leading-relaxed mb-6">
                    {loc.role}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs font-roboto text-gray-300">
                  <span className="flex items-center gap-1.5 text-gray-400">
                    <Truck size={13} className="text-[#F5B82E]" />
                    <span>{loc.stats}</span>
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Pan-India Capability Bar */}
          <div className="mt-12 p-6 rounded-2xl bg-white/[0.02] border border-white/5 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="font-oswald text-2xl font-bold text-white">28 States</div>
              <div className="text-xs text-gray-400 font-roboto mt-1">Direct Rigging Presence</div>
            </div>
            <div>
              <div className="font-oswald text-2xl font-bold text-white">48 Hours</div>
              <div className="text-xs text-gray-400 font-roboto mt-1">Emergency Mobilization</div>
            </div>
            <div>
              <div className="font-oswald text-2xl font-bold text-white">150+ Crew</div>
              <div className="text-xs text-gray-400 font-roboto mt-1">Height-Certified Riggers</div>
            </div>
            <div>
              <div className="font-oswald text-2xl font-bold text-white">100% Pan-India</div>
              <div className="text-xs text-gray-400 font-roboto mt-1">Maintenance & SLA Care</div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 6: VISIONARIES (3 CIRCULAR PORTRAITS)
      ========================================================================= */}
      <section id="visionaries" className="py-24 bg-[#14171B] border-b border-white/10 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-oswald uppercase tracking-widest text-[#F5B82E] font-bold inline-flex items-center gap-1.5">
              <Users size={14} />
              <span>05. Founding Directors</span>
            </span>
            <h2 className="font-oswald text-3xl sm:text-5xl uppercase font-bold text-white tracking-wide mt-2">
              The Visionaries
            </h2>
            <p className="font-roboto text-sm text-gray-400 mt-4 max-w-2xl mx-auto">
              Decades of visionary entrepreneurship, industrial manufacturing foresight, and engineering leadership steering The Signage Group across India.
            </p>
            <div className="w-16 h-1 bg-[#F5B82E] mx-auto mt-4 rounded-full" />
          </div>

          {/* 3 Circular Portrait Cards as per wireframe */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
            {visionaries.map((v, idx) => (
              <div
                key={idx}
                className="rounded-3xl bg-[#181B20] border border-white/10 hover:border-[#F5B82E] p-8 text-center transition-all duration-300 group shadow-xl flex flex-col items-center justify-between relative overflow-hidden"
              >
                {/* Background ambient halo */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 bg-[#F5B82E]/5 rounded-full blur-2xl group-hover:bg-[#F5B82E]/15 transition-all duration-500 pointer-events-none" />

                <div className="flex flex-col items-center w-full">
                  {/* Wireframe Circular Portrait */}
                  <div className="relative w-44 h-44 sm:w-48 sm:h-48 rounded-full p-1.5 border-2 border-[#F5B82E] mb-6 shadow-2xl group-hover:scale-105 transition-transform duration-500">
                    <div className="relative w-full h-full rounded-full overflow-hidden bg-neutral-800">
                      <Image
                        src={v.image}
                        alt={v.name}
                        fill
                        sizes="(max-width: 768px) 176px, 192px"
                        className="object-cover object-center group-hover:scale-110 transition-transform duration-700"
                      />
                    </div>
                    {/* Golden accent badge on avatar */}
                    <div className="absolute bottom-1 right-2 w-8 h-8 rounded-full bg-[#F5B82E] text-black flex items-center justify-center font-oswald text-xs font-bold shadow-md">
                      0{idx + 1}
                    </div>
                  </div>

                  <h3 className="font-oswald text-2xl font-bold uppercase text-white tracking-wider group-hover:text-[#F5B82E] transition-colors mb-1">
                    {v.name}
                  </h3>

                  <div className="font-roboto text-sm text-[#F5B82E] font-medium mb-1">
                    {v.role}
                  </div>

                  <div className="text-[11px] font-roboto uppercase tracking-wider text-gray-400 mb-5">
                    {v.credentials}
                  </div>

                  <p className="font-roboto text-xs sm:text-sm text-gray-300 font-light leading-relaxed mb-6">
                    {v.bio}
                  </p>

                  <div className="w-full p-4 rounded-xl bg-white/[0.03] border border-white/5 mb-6 text-left">
                    <p className="font-roboto text-xs text-gray-300 italic font-light">
                      “{v.quote}”
                    </p>
                  </div>
                </div>

                {/* Social contact links */}
                <div className="flex items-center gap-3 pt-4 border-t border-white/10 w-full justify-center">
                  <a
                    href={v.socials.linkedin}
                    className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:bg-[#F5B82E] hover:text-black hover:border-[#F5B82E] transition-all"
                    aria-label={`${v.name} LinkedIn`}
                  >
                    <LinkedinIcon size={15} />
                  </a>
                  <a
                    href={v.socials.twitter}
                    className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:bg-[#F5B82E] hover:text-black hover:border-[#F5B82E] transition-all"
                    aria-label={`${v.name} Twitter`}
                  >
                    <TwitterIcon size={15} />
                  </a>
                  <a
                    href={`mailto:${v.socials.email}`}
                    className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:bg-[#F5B82E] hover:text-black hover:border-[#F5B82E] transition-all"
                    aria-label={`Email ${v.name}`}
                  >
                    <Mail size={15} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 7: TEAM (3 CIRCULAR PORTRAITS)
      ========================================================================= */}
      <section id="team" className="py-24 bg-[#121417] border-b border-white/10 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-oswald uppercase tracking-widest text-[#F5B82E] font-bold inline-flex items-center gap-1.5">
              <Briefcase size={14} />
              <span>06. Operational Core</span>
            </span>
            <h2 className="font-oswald text-3xl sm:text-5xl uppercase font-bold text-white tracking-wide mt-2">
              Our Core Team
            </h2>
            <p className="font-roboto text-sm text-gray-400 mt-4 max-w-2xl mx-auto">
              The operational, technological, and design leaders driving daily factory excellence, rigorous safety audits, and flawless site execution.
            </p>
            <div className="w-16 h-1 bg-[#F5B82E] mx-auto mt-4 rounded-full" />
          </div>

          {/* 3 Circular Portrait Cards as per wireframe */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
            {teamMembers.map((m, idx) => (
              <div
                key={idx}
                className="rounded-3xl bg-[#16181C] border border-white/10 hover:border-[#F5B82E] p-8 text-center transition-all duration-300 group shadow-xl flex flex-col items-center justify-between relative overflow-hidden"
              >
                <div className="flex flex-col items-center w-full">
                  {/* Wireframe Circular Portrait */}
                  <div className="relative w-40 h-40 sm:w-44 sm:h-44 rounded-full p-1.5 border-2 border-white/20 group-hover:border-[#F5B82E] mb-6 shadow-xl group-hover:scale-105 transition-all duration-500">
                    <div className="relative w-full h-full rounded-full overflow-hidden bg-neutral-800">
                      <Image
                        src={m.image}
                        alt={m.name}
                        fill
                        sizes="(max-width: 768px) 160px, 176px"
                        className="object-cover object-center group-hover:scale-110 transition-transform duration-700"
                      />
                    </div>
                  </div>

                  <h3 className="font-oswald text-2xl font-bold uppercase text-white tracking-wider group-hover:text-[#F5B82E] transition-colors mb-1">
                    {m.name}
                  </h3>

                  <div className="font-roboto text-sm text-[#F5B82E] font-medium mb-1">
                    {m.role}
                  </div>

                  <div className="text-[11px] font-roboto uppercase tracking-wider text-gray-400 mb-5">
                    {m.credentials}
                  </div>

                  <p className="font-roboto text-xs sm:text-sm text-gray-300 font-light leading-relaxed mb-6">
                    {m.bio}
                  </p>

                  <div className="w-full py-2.5 px-3 rounded-lg bg-white/5 border border-white/5 text-[11px] font-roboto text-gray-300 mb-6">
                    <strong className="text-white font-medium">Domain:</strong> {m.focus}
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-white/10 w-full justify-center">
                  <a
                    href={m.socials.linkedin}
                    className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:bg-[#F5B82E] hover:text-black hover:border-[#F5B82E] transition-all"
                    aria-label={`${m.name} LinkedIn`}
                  >
                    <LinkedinIcon size={14} />
                  </a>
                  <a
                    href={m.socials.twitter}
                    className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:bg-[#F5B82E] hover:text-black hover:border-[#F5B82E] transition-all"
                    aria-label={`${m.name} Twitter`}
                  >
                    <TwitterIcon size={14} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 8: ADVISOR (3 CIRCULAR PORTRAITS)
      ========================================================================= */}
      <section id="advisors" className="py-24 bg-[#14171B] border-b border-white/10 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-oswald uppercase tracking-widest text-[#F5B82E] font-bold inline-flex items-center gap-1.5">
              <Award size={14} />
              <span>07. Technical & Governance Standards</span>
            </span>
            <h2 className="font-oswald text-3xl sm:text-5xl uppercase font-bold text-white tracking-wide mt-2">
              Advisory Board
            </h2>
            <p className="font-roboto text-sm text-gray-400 mt-4 max-w-2xl mx-auto">
              Independent senior civil fellows, polymer chemists, and public infrastructure consultants guiding our structural safety and environmental compliance.
            </p>
            <div className="w-16 h-1 bg-[#F5B82E] mx-auto mt-4 rounded-full" />
          </div>

          {/* 3 Circular Portrait Cards as per wireframe */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
            {advisors.map((adv, idx) => (
              <div
                key={idx}
                className="rounded-3xl bg-[#181B20] border border-white/10 hover:border-[#F5B82E] p-8 text-center transition-all duration-300 group shadow-xl flex flex-col items-center justify-between relative overflow-hidden"
              >
                <div className="flex flex-col items-center w-full">
                  {/* Wireframe Circular Portrait */}
                  <div className="relative w-40 h-40 sm:w-44 sm:h-44 rounded-full p-1.5 border-2 border-white/20 group-hover:border-[#F5B82E] mb-6 shadow-xl group-hover:scale-105 transition-all duration-500">
                    <div className="relative w-full h-full rounded-full overflow-hidden bg-neutral-800">
                      <Image
                        src={adv.image}
                        alt={adv.name}
                        fill
                        sizes="(max-width: 768px) 160px, 176px"
                        className="object-cover object-center group-hover:scale-110 transition-transform duration-700"
                      />
                    </div>
                  </div>

                  <span className="px-3 py-1 rounded-full bg-[#F5B82E]/10 border border-[#F5B82E]/20 text-[#F5B82E] text-[10px] font-oswald uppercase tracking-widest font-bold mb-3">
                    {adv.badge}
                  </span>

                  <h3 className="font-oswald text-2xl font-bold uppercase text-white tracking-wider group-hover:text-[#F5B82E] transition-colors mb-1">
                    {adv.name}
                  </h3>

                  <div className="font-roboto text-sm text-gray-200 font-medium mb-1">
                    {adv.role}
                  </div>

                  <div className="text-[11px] font-roboto uppercase tracking-wider text-gray-400 mb-5">
                    {adv.credentials}
                  </div>

                  <p className="font-roboto text-xs sm:text-sm text-gray-300 font-light leading-relaxed mb-6">
                    {adv.advisoryScope}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 w-full flex items-center justify-center text-xs font-oswald uppercase tracking-wider text-[#F5B82E]">
                  <span>Independent Council Member</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 9: BOTTOM CALL TO ACTION
      ========================================================================= */}
      <section className="py-20 bg-gradient-to-r from-[#F5B82E] via-[#F3B01E] to-[#E5A413] text-black text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 relative z-10">
          <span className="px-3 py-1 rounded-full bg-black/10 border border-black/20 text-black text-xs font-oswald uppercase tracking-widest font-bold">
            Visit Our Delhi NCR Manufacturing Plant
          </span>
          <h2 className="font-oswald text-3xl sm:text-4xl lg:text-5xl uppercase font-extrabold tracking-tight">
            Ready to Build Something Extraordinary?
          </h2>
          <p className="font-roboto text-sm sm:text-base text-black/80 max-w-xl mx-auto leading-relaxed font-normal">
            Whether you are planning a nationwide retail rebrand, a high-rise skyline architectural sign, or a fast-track stadium overlay, our senior engineering directors are ready to assist.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link
              href="/#contact-section"
              className="px-8 py-3.5 rounded-full bg-black text-white font-oswald uppercase tracking-wider font-bold text-xs hover:bg-[#181B20] transition-colors shadow-lg"
            >
              Consult Our Directors
            </Link>
            <Link
              href="/what-we-do"
              className="px-8 py-3.5 rounded-full bg-white/20 backdrop-blur-md border border-black/20 text-black font-oswald uppercase tracking-wider font-bold text-xs hover:bg-white/40 transition-colors"
            >
              Explore Capabilities Hub
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
