"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import {
  ChevronRight,
  ShieldCheck,
  ArrowRight,
  Layers,
  CheckCircle2,
  ChevronLeft,
} from "lucide-react";
import { groupCompanies, GroupCompany } from "@/data/groupCompaniesData";

export default function GroupCompaniesContent() {
  const [activeCompanyId, setActiveCompanyId] = useState<string>(() => {
    if (typeof window !== "undefined") {
      const hash = window.location.hash.replace("#", "");
      if (hash && groupCompanies.some((c) => c.id === hash)) {
        return hash;
      }
    }
    return "signage-india";
  });

  // Sync company selection on hashchange
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace("#", "");
      if (hash && groupCompanies.some((c) => c.id === hash)) {
        setActiveCompanyId(hash);
      }
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const activeCompany: GroupCompany =
    groupCompanies.find((c) => c.id === activeCompanyId) || groupCompanies[0];

  const activeIndex = groupCompanies.findIndex((c) => c.id === activeCompanyId);
  const nextCompany = groupCompanies[(activeIndex + 1) % groupCompanies.length];
  const prevCompany =
    groupCompanies[(activeIndex - 1 + groupCompanies.length) % groupCompanies.length];

  const handleSelectCompany = (id: string) => {
    setActiveCompanyId(id);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${id}`);
    }
  };

  return (
    <div className="bg-[#121417] text-white selection:bg-[#F5B82E] selection:text-black min-h-screen">
      {/* =========================================================================
          PAGE HERO & BREADCRUMBS
      ========================================================================= */}
      <section className="pt-24 pb-12 border-b border-white/10 relative overflow-hidden">
        {/* Ambient Top Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-72 bg-gradient-to-b from-[#F5B82E]/10 via-[#F5B82E]/5 to-transparent blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Breadcrumb Navigation */}
          <nav className="flex items-center gap-2 text-xs font-roboto text-gray-400 mb-6">
            <Link href="/" className="hover:text-[#F5B82E] transition-colors">
              Home
            </Link>
            <ChevronRight size={13} className="text-gray-600" />
            <span className="text-[#F5B82E] font-medium">Group Companies</span>
          </nav>

          {/* Section Heading */}
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5B82E]/15 border border-[#F5B82E]/30 text-[#F5B82E] text-xs font-oswald uppercase tracking-widest font-bold mb-4">
              <Layers size={13} />
              <span>THE SIGNAGE GROUP ECOSYSTEM • 6 OPERATING ENTITIES</span>
            </div>

            <h1 className="font-oswald text-4xl sm:text-6xl uppercase font-extrabold tracking-tight text-white mb-4">
              Group Companies
            </h1>

            <p className="text-sm sm:text-base text-gray-300 font-roboto leading-relaxed font-light max-w-2xl mx-auto">
              Six specialized industrial divisions united to provide end-to-end turnkey architectural branding, smart IoT illumination, automated robotics, and nationwide lifecycle care.
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================================
          THE 6-BOX INTERACTIVE SELECTOR GRID (MATCHING THE WIREFRAME)
      ========================================================================= */}
      <section className="py-12 bg-[#15181D] border-b border-white/10 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6 pb-2 border-b border-white/10">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#F5B82E] animate-pulse" />
              <span className="font-oswald text-xs uppercase tracking-widest text-[#F5B82E] font-bold">
                Select An Operating Entity
              </span>
              <span className="text-[11px] text-gray-400 font-roboto hidden sm:inline-block">
                (Click any of the 6 boxes below to load full company profile)
              </span>
            </div>

            <span className="text-xs font-oswald text-gray-400 uppercase tracking-wider">
              Viewing: <strong className="text-white font-bold">{activeCompany.shortName}</strong>
            </span>
          </div>

          {/* 6 BOXES GRID (2 ROWS x 3 COLUMNS MATCHING WIREFRAME) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {groupCompanies.map((company, index) => {
              const isActive = company.id === activeCompanyId;

              return (
                <button
                  key={company.id}
                  onClick={() => handleSelectCompany(company.id)}
                  className={`relative text-left rounded-3xl p-6 transition-all duration-300 group cursor-pointer flex flex-col justify-between h-48 sm:h-52 overflow-hidden border ${
                    isActive
                      ? "bg-[#1C2027] border-[#F5B82E] shadow-[0_0_35px_rgba(245,184,46,0.25)] ring-2 ring-[#F5B82E]/30 scale-[1.02]"
                      : "bg-[#181B20] border-white/10 hover:border-white/30 hover:bg-[#1A1D23] shadow-lg"
                  }`}
                >
                  {/* Subtle Corner Accent Glow when active */}
                  {isActive && (
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[#F5B82E]/10 rounded-full blur-2xl pointer-events-none" />
                  )}

                  {/* Top Bar: Box Number & Active Status Pill */}
                  <div className="flex items-center justify-between w-full relative z-10">
                    <span
                      className={`text-[10px] font-oswald uppercase tracking-widest font-bold px-2.5 py-1 rounded-full border ${
                        isActive
                          ? "bg-[#F5B82E] text-black border-[#F5B82E]"
                          : "bg-white/5 text-gray-400 border-white/10 group-hover:text-white"
                      }`}
                    >
                      Box 0{index + 1}
                    </span>

                    {isActive ? (
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-oswald uppercase tracking-wider text-[#F5B82E] font-bold">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#F5B82E] animate-ping" />
                        <span>Active Profile</span>
                      </span>
                    ) : (
                      <span className="text-[10px] font-roboto text-gray-500 group-hover:text-gray-300">
                        Click to view
                      </span>
                    )}
                  </div>

                  {/* Center: Company Logo Display */}
                  <div className="my-auto py-2 flex items-center justify-center relative z-10 w-full h-16">
                    <div className="relative w-full h-12 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                      <Image
                        src={company.logo}
                        alt={company.name}
                        width={220}
                        height={50}
                        className={`max-h-12 w-auto object-contain transition-all duration-300 ${
                          isActive
                            ? "filter-none brightness-100"
                            : "filter grayscale contrast-125 opacity-70 group-hover:grayscale-0 group-hover:opacity-100"
                        }`}
                      />
                    </div>
                  </div>

                  {/* Bottom: Company Name & Category Tag */}
                  <div className="pt-2 border-t border-white/10 relative z-10 flex items-center justify-between w-full">
                    <div className="overflow-hidden pr-2">
                      <h3
                        className={`font-oswald text-base uppercase font-bold truncate transition-colors ${
                          isActive ? "text-[#F5B82E]" : "text-white group-hover:text-gray-200"
                        }`}
                      >
                        {company.name}
                      </h3>
                      <p className="text-[11px] font-roboto text-gray-400 truncate font-light">
                        {company.category}
                      </p>
                    </div>

                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${
                        isActive
                          ? "bg-[#F5B82E] text-black"
                          : "bg-white/5 text-gray-400 group-hover:bg-white/10 group-hover:text-white"
                      }`}
                    >
                      <ArrowRight size={13} />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          DYNAMIC COMPANY PROFILE SECTION (CHANGES ACCORDING TO SELECTED BOX)
      ========================================================================= */}
      <AnimatePresence mode="wait">
        <motion.section
          key={activeCompany.id}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.35, ease: "easeInOut" }}
          className="py-16 sm:py-20 relative overflow-hidden"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* COMPANY PROFILE HERO BANNER */}
            <div className="rounded-3xl bg-[#181B20] border border-white/10 overflow-hidden shadow-2xl mb-16">
              <div className="relative h-64 sm:h-96 w-full overflow-hidden">
                <Image
                  src={activeCompany.heroImage}
                  alt={activeCompany.name}
                  fill
                  priority
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#181B20] via-[#181B20]/60 to-black/30" />

                {/* Company Logo Badge Top Left */}
                <div className="absolute top-6 left-6 sm:top-8 sm:left-8">
                  <div className="px-4 py-2 rounded-2xl bg-white/95 backdrop-blur-md shadow-lg border border-gray-100 flex items-center">
                    <Image
                      src={activeCompany.logo}
                      alt={activeCompany.name}
                      width={180}
                      height={42}
                      className="h-8 w-auto object-contain"
                    />
                  </div>
                </div>

                {/* Switcher Controls Top Right */}
                <div className="absolute top-6 right-6 sm:top-8 sm:right-8 flex items-center gap-2">
                  <button
                    onClick={() => handleSelectCompany(prevCompany.id)}
                    className="px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-xs font-oswald uppercase tracking-wider text-gray-300 hover:text-white hover:bg-black/80 flex items-center gap-1 transition-all"
                  >
                    <ChevronLeft size={13} />
                    <span className="hidden sm:inline">Prev</span>
                  </button>
                  <button
                    onClick={() => handleSelectCompany(nextCompany.id)}
                    className="px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-xs font-oswald uppercase tracking-wider text-gray-300 hover:text-white hover:bg-black/80 flex items-center gap-1 transition-all"
                  >
                    <span className="hidden sm:inline">Next</span>
                    <ChevronRight size={13} />
                  </button>
                </div>

                {/* Bottom Overlay Title & Tagline */}
                <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8 sm:right-8">
                  <span className="px-3 py-1 rounded-full bg-[#F5B82E] text-black text-[10px] font-oswald uppercase tracking-widest font-bold inline-block mb-3">
                    {activeCompany.category}
                  </span>
                  <h2 className="font-oswald text-3xl sm:text-5xl lg:text-6xl uppercase font-extrabold text-white tracking-wide leading-tight">
                    {activeCompany.name}
                  </h2>
                  <p className="font-roboto text-sm sm:text-lg text-gray-200 mt-2 font-light max-w-3xl">
                    {activeCompany.tagline}
                  </p>
                </div>
              </div>

              {/* Stats Bar */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-6 sm:p-8 bg-black/30 border-t border-white/10">
                {activeCompany.stats.map((stat, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 text-center">
                    <div className="font-oswald text-2xl sm:text-4xl font-extrabold text-[#F5B82E] mb-1">
                      {stat.value}
                    </div>
                    <div className="font-oswald uppercase text-xs tracking-wider text-white font-bold mb-0.5">
                      {stat.label}
                    </div>
                    <div className="font-roboto text-[11px] text-gray-400 font-light">
                      {stat.detail}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* COMPANY OVERVIEW & MANDATE */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
              {/* Left Column: Full Overview */}
              <div className="lg:col-span-2 space-y-6">
                <div>
                  <span className="text-xs font-oswald uppercase tracking-widest text-[#F5B82E] font-bold">
                    Executive Profile
                  </span>
                  <h3 className="font-oswald text-2xl sm:text-4xl uppercase font-bold text-white mt-1">
                    About {activeCompany.shortName}
                  </h3>
                </div>

                <p className="font-roboto text-base sm:text-lg text-gray-300 font-light leading-relaxed">
                  {activeCompany.summary}
                </p>

                <p className="font-roboto text-sm sm:text-base text-gray-400 font-light leading-relaxed">
                  {activeCompany.overview}
                </p>

                {/* Mandate Box */}
                <div className="p-6 rounded-2xl bg-[#1C2027] border-l-4 border-[#F5B82E] shadow-md">
                  <div className="text-[10px] font-oswald uppercase tracking-widest text-[#F5B82E] font-bold mb-1">
                    Core Corporate Mandate
                  </div>
                  <blockquote className="font-roboto text-sm sm:text-base text-gray-200 italic font-light">
                    “{activeCompany.mandate}”
                  </blockquote>
                </div>
              </div>

              {/* Right Column: Synergy & Leadership Card */}
              <div className="space-y-6">
                {/* Synergy Role */}
                <div className="p-6 rounded-3xl bg-[#181B20] border border-white/10">
                  <span className="text-[10px] font-oswald uppercase tracking-widest text-[#F5B82E] font-bold block mb-1">
                    Group Synergy Role
                  </span>
                  <h4 className="font-oswald text-lg uppercase font-bold text-white mb-2">
                    Turnkey Integration
                  </h4>
                  <p className="font-roboto text-xs text-gray-300 font-light leading-relaxed mb-4">
                    {activeCompany.synergyRole}
                  </p>
                  <div className="pt-3 border-t border-white/5 flex items-center gap-2 text-xs font-roboto text-gray-400">
                    <CheckCircle2 size={13} className="text-[#F5B82E]" />
                    <span>Zero third-party vendor dependency</span>
                  </div>
                </div>

                {/* Operating Director */}
                <div className="p-6 rounded-3xl bg-[#181B20] border border-white/10 flex items-center gap-4">
                  <div className="relative w-16 h-16 rounded-full overflow-hidden flex-shrink-0 border-2 border-[#F5B82E]">
                    <Image
                      src={activeCompany.leadership.image}
                      alt={activeCompany.leadership.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h5 className="font-oswald text-lg font-bold uppercase text-white">
                      {activeCompany.leadership.name}
                    </h5>
                    <div className="text-xs text-[#F5B82E] font-roboto font-medium">
                      {activeCompany.leadership.role}
                    </div>
                    <p className="text-[11px] text-gray-400 font-roboto italic font-light mt-1 line-clamp-2">
                      “{activeCompany.leadership.quote}”
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* CORE CAPABILITIES & OFFERINGS */}
            <div className="mb-16">
              <div className="text-center max-w-3xl mx-auto mb-10">
                <span className="text-xs font-oswald uppercase tracking-widest text-[#F5B82E] font-bold">
                  Technical Offerings
                </span>
                <h3 className="font-oswald text-3xl sm:text-4xl uppercase font-bold text-white tracking-wide mt-1">
                  Core Capabilities & Specializations
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {activeCompany.capabilities.map((cap, idx) => (
                  <div
                    key={idx}
                    className="p-7 rounded-3xl bg-[#16181C] border border-white/10 hover:border-[#F5B82E]/50 transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-10 h-10 rounded-xl bg-[#F5B82E]/10 border border-[#F5B82E]/20 flex items-center justify-center text-[#F5B82E] font-oswald font-bold text-sm mb-4">
                        0{idx + 1}
                      </div>
                      <h4 className="font-oswald text-xl uppercase font-bold text-white mb-2">
                        {cap.title}
                      </h4>
                      <p className="font-roboto text-sm text-gray-400 font-light leading-relaxed mb-6">
                        {cap.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-white/5 space-y-1.5">
                      <span className="text-[10px] font-oswald uppercase tracking-wider text-gray-400 block font-semibold">
                        Technical Specifications:
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {cap.specs.map((spec, sIdx) => (
                          <span
                            key={sIdx}
                            className="text-[11px] font-roboto px-2.5 py-1 rounded bg-white/5 text-gray-300 border border-white/5"
                          >
                            {spec}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* INFRASTRUCTURE & MACHINERY */}
            <div className="mb-16 p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-[#181B20] via-[#1E2228] to-[#181B20] border border-white/10 shadow-xl">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 mb-8 pb-8 border-b border-white/10">
                <div>
                  <span className="text-xs font-oswald uppercase tracking-widest text-[#F5B82E] font-bold">
                    Production Backbone
                  </span>
                  <h3 className="font-oswald text-2xl sm:text-4xl uppercase font-bold text-white mt-1">
                    Dedicated Infrastructure & Equipment
                  </h3>
                  <p className="font-roboto text-sm text-gray-300 font-light mt-1">
                    {activeCompany.infrastructure.facility}
                  </p>
                </div>

                <div className="px-5 py-2.5 rounded-full bg-white/5 border border-white/10 text-xs font-oswald uppercase tracking-wider text-[#F5B82E] font-bold whitespace-nowrap self-start lg:self-center">
                  {activeCompany.infrastructure.area}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {activeCompany.infrastructure.equipment.map((eq, eIdx) => (
                  <div
                    key={eIdx}
                    className="p-4 rounded-xl bg-black/30 border border-white/5 flex items-center gap-3 text-sm font-roboto text-gray-200"
                  >
                    <CheckCircle2 size={16} className="text-[#F5B82E] flex-shrink-0" />
                    <span>{eq}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* LANDMARK PROJECTS & CASE STUDIES */}
            <div className="mb-16">
              <div className="text-center max-w-3xl mx-auto mb-10">
                <span className="text-xs font-oswald uppercase tracking-widest text-[#F5B82E] font-bold">
                  Demonstrated Track Record
                </span>
                <h3 className="font-oswald text-3xl sm:text-4xl uppercase font-bold text-white tracking-wide mt-1">
                  Landmark Case Studies
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {activeCompany.projects.map((proj, pIdx) => (
                  <div
                    key={pIdx}
                    className="rounded-3xl bg-[#181B20] border border-white/10 overflow-hidden shadow-xl flex flex-col justify-between group hover:border-[#F5B82E]/50 transition-all duration-300"
                  >
                    <div>
                      <div className="relative h-48 w-full overflow-hidden">
                        <Image
                          src={proj.image}
                          alt={proj.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover group-hover:scale-108 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#181B20] via-transparent to-transparent" />
                        <div className="absolute top-3 left-3">
                          <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-[10px] font-oswald uppercase tracking-wider text-[#F5B82E] border border-white/10">
                            {proj.location}
                          </span>
                        </div>
                      </div>

                      <div className="p-6">
                        <div className="text-[10px] font-oswald uppercase tracking-widest text-[#F5B82E] font-bold mb-1">
                          {proj.client}
                        </div>
                        <h4 className="font-oswald text-xl uppercase font-bold text-white mb-3">
                          {proj.title}
                        </h4>
                        <p className="font-roboto text-xs text-gray-400 font-light leading-relaxed">
                          {proj.highlight}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 py-3 border-t border-white/5 bg-white/[0.02] flex items-center justify-between text-xs font-oswald uppercase tracking-wider text-gray-400">
                      <span>Verified Deployment</span>
                      <ShieldCheck size={14} className="text-[#F5B82E]" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* BOTTOM INQUIRY & NAVIGATION BAR */}
            <div className="p-8 rounded-3xl bg-gradient-to-r from-[#F5B82E] via-[#F3B01E] to-[#E5A413] text-black flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
              <div>
                <span className="text-[10px] font-oswald uppercase tracking-widest font-extrabold text-black/70 block">
                  Collaborate Directly
                </span>
                <h4 className="font-oswald text-2xl sm:text-3xl uppercase font-extrabold text-black">
                  Engage {activeCompany.name} For Your Upcoming Project
                </h4>
                <p className="font-roboto text-xs sm:text-sm text-black/80 font-normal mt-1 max-w-xl">
                  Consult with our designated project directors, request technical specification sheets, or arrange a facility tour.
                </p>
              </div>

              <div className="flex items-center gap-3 flex-shrink-0">
                <Link
                  href="/#contact-section"
                  className="px-6 py-3 rounded-full bg-black text-white font-oswald uppercase tracking-wider font-bold text-xs hover:bg-[#181B20] transition-colors shadow-lg"
                >
                  Consult Directors
                </Link>
                <button
                  onClick={() => handleSelectCompany(nextCompany.id)}
                  className="px-5 py-3 rounded-full bg-black/10 border border-black/20 text-black font-oswald uppercase tracking-wider font-bold text-xs hover:bg-black/20 transition-colors flex items-center gap-1.5"
                >
                  <span>Next Company</span>
                  <ArrowRight size={13} />
                </button>
              </div>
            </div>
          </div>
        </motion.section>
      </AnimatePresence>
    </div>
  );
}
