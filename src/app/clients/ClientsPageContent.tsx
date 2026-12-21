"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight, ArrowRight, Sparkles } from "lucide-react";
import { clientSectors, allClientLogos } from "@/data/clientsData";

export default function ClientsPageContent() {
  const [selectedSector, setSelectedSector] = useState<string>("all");

  const visibleSectors =
    selectedSector === "all"
      ? clientSectors
      : clientSectors.filter((s) => s.id === selectedSector);

  return (
    <div className="bg-[#FAF8F3] text-[#121417]">
      {/* Top Dark Header Strip for Fixed Nav Contrast */}
      <section className="bg-[#121417] text-white pt-28 pb-10 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs font-roboto text-gray-400">
            <Link href="/" className="hover:text-[#F5B82E] transition-colors">
              Home
            </Link>
            <ChevronRight size={13} className="text-gray-600" />
            <span className="text-[#F5B82E] font-medium">Clients</span>
          </nav>
        </div>
      </section>

      {/* Editorial Hero Inspired by Reference Screenshot */}
      <section className="py-14 sm:py-20 border-b border-stone-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-oswald uppercase tracking-[0.22em] text-[#B47B09] font-bold mb-4">
              <Sparkles size={12} className="text-[#D99A16]" />
              <span>CLIENTS</span>
            </div>

            <h1 className="font-oswald text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#121417] leading-[1.05]">
              {allClientLogos.length} flagship brands.{" "}
              {clientSectors.length} sectors.
              <br />
              <span className="text-[#D99A16]">One signature.</span>
            </h1>

            <p className="font-roboto text-sm sm:text-base text-gray-600 leading-relaxed mt-5 max-w-xl">
              For over 45 years, leading public sector enterprises, QSR chains,
              automotive leaders, and healthcare networks across 28 Indian states
              have trusted The Signage Group to give life to their brand presence.
            </p>
          </div>

          {/* Sector Filter Pills */}
          <div className="mt-10 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedSector("all")}
              className={`px-4 py-2 rounded-full font-oswald text-xs uppercase tracking-wider font-bold transition-all cursor-pointer ${
                selectedSector === "all"
                  ? "bg-[#121417] text-white shadow-sm"
                  : "bg-white text-gray-700 border border-stone-200 hover:border-[#F5B82E]"
              }`}
            >
              All Sectors ({allClientLogos.length})
            </button>

            {clientSectors.map((sector) => (
              <button
                key={sector.id}
                type="button"
                onClick={() => setSelectedSector(sector.id)}
                className={`px-4 py-2 rounded-full font-oswald text-xs uppercase tracking-wider font-bold transition-all cursor-pointer ${
                  selectedSector === sector.id
                    ? "bg-[#F5B82E] text-black shadow-sm"
                    : "bg-white text-gray-700 border border-stone-200 hover:border-[#F5B82E]"
                }`}
              >
                {sector.title} ({sector.brands.length})
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Sector-Grouped Logo Grid (Matching Reference Screenshot) */}
      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {visibleSectors.map((sector) => (
            <div key={sector.id}>
              {/* Sector Header Row */}
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 mb-6 border-b border-stone-300/70">
                <div>
                  <h2 className="font-oswald text-lg sm:text-xl font-bold text-[#121417] tracking-wide">
                    {sector.title}
                  </h2>
                  <p className="font-roboto text-xs text-gray-500 mt-0.5">
                    {sector.description}
                  </p>
                </div>
                <span className="font-oswald text-[11px] uppercase tracking-widest text-gray-500 font-bold">
                  {sector.brands.length}{" "}
                  {sector.brands.length === 1 ? "BRAND" : "BRANDS"}
                </span>
              </div>

              {/* Clean White Logo Cards Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {sector.brands.map((brand) => (
                  <div
                    key={brand.id}
                    className="group bg-white rounded-2xl border border-stone-200/90 p-5 flex flex-col items-center justify-between min-h-[140px] shadow-2xs hover:border-[#F5B82E] hover:shadow-md transition-all duration-300"
                  >
                    <div className="relative w-full h-16 flex items-center justify-center">
                      <Image
                        src={brand.src}
                        alt={brand.name}
                        fill
                        sizes="(max-width: 640px) 45vw, (max-width: 1024px) 25vw, 180px"
                        className="object-contain p-1 transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>

                    <div className="w-full pt-3 mt-3 border-t border-stone-100 text-center">
                      <div className="font-oswald text-xs font-bold uppercase tracking-wide text-[#121417]">
                        {brand.name}
                      </div>
                      <div className="font-roboto text-[10px] text-gray-500 line-clamp-1 mt-0.5">
                        {brand.scope}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Marquee Sports & Event Credentials from Company Profile */}
      <section className="py-14 bg-white border-t border-stone-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 mb-6 border-b border-stone-200">
            <div>
              <h2 className="font-oswald text-lg sm:text-xl font-bold text-[#121417] tracking-wide">
                Mega-Events &amp; Tournament Credentials
              </h2>
              <p className="font-roboto text-xs text-gray-500 mt-0.5">
                Official venue look &amp; feel, perimeter branding, and 3M preferred media execution across international &amp; national championships
              </p>
            </div>
            <span className="font-oswald text-[11px] uppercase tracking-widest text-gray-500 font-bold">
              12+ TOURNAMENTS
            </span>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {[
              "Delhi 2010 XIX Commonwealth Games",
              "Hero Honda FIH Hockey World Cup",
              "IPL Twenty20 & RCB Stadium Branding",
              "ICC Champions Trophy India",
              "Airtel Champions League T20",
              "Chennai Open Tennis Championships",
              "Avantha Masters Golf",
              "Johnnie Walker Classic Golf",
              "8th Maruti Suzuki Raid De Himalaya",
              "Kick-Off Goa (Airtel / IMG)",
              "Special Olympics",
              "Maggi Minithon (Nestlé India)",
            ].map((event) => (
              <span
                key={event}
                className="px-4 py-2 rounded-full bg-[#FAF8F3] border border-stone-200 font-oswald text-xs uppercase tracking-wider font-semibold text-[#121417] hover:border-[#F5B82E] hover:bg-[#F5B82E]/15 transition-colors"
              >
                {event}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Band */}
      <section className="py-16 bg-gradient-to-r from-[#F5B82E] via-[#F3B01E] to-[#E5A413] text-black text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <h2 className="font-oswald text-3xl sm:text-4xl uppercase font-extrabold tracking-tight">
            Ready to Join Our Nationwide Client Portfolio?
          </h2>
          <p className="font-roboto text-sm sm:text-base text-black/80 max-w-xl mx-auto">
            From single flagship stores to 500+ pan-India rollouts, our 60,000
            sq.ft plant and regional rigging teams deliver on time.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/#contact-section"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#121417] text-white hover:bg-white hover:text-black font-oswald text-xs uppercase tracking-widest font-bold transition-all shadow-xl"
            >
              <span>Start a Project</span>
              <ArrowRight size={14} />
            </Link>
            <Link
              href="/what-we-do"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-2 border-black text-black hover:bg-black hover:text-white font-oswald text-xs uppercase tracking-widest font-bold transition-all"
            >
              <span>Explore 8 Capabilities</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
