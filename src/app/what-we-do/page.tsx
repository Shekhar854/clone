import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProcessLoop from "@/components/ProcessLoop";
import { whatWeDoCategories } from "@/data/whatWeDoData";
import { ArrowRight, ChevronRight, Sparkles, Layers } from "lucide-react";

export const metadata: Metadata = {
  title: "What We Do | The Signage Group",
  description:
    "Explore our complete range of visual communication capabilities: Architectural Signs, Traffic & Safety Systems, Sports & Event Branding, Retail Store Build Outs, and Large Format Printing.",
};

export default function WhatWeDoOverviewPage() {
  return (
    <div className="min-h-screen bg-[#121417] text-white flex flex-col justify-between selection:bg-[#F5B82E] selection:text-black">
      <Header />

      <main className="flex-1 pt-24">
        {/* Breadcrumb Navigation */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center gap-2 text-xs font-roboto text-gray-400">
            <Link href="/" className="hover:text-[#F5B82E] transition-colors">
              Home
            </Link>
            <ChevronRight size={13} className="text-gray-600" />
            <span className="text-[#F5B82E] font-medium">What We Do</span>
          </nav>
        </div>

        {/* Hero Banner */}
        <section className="py-16 sm:py-24 border-b border-white/10 text-center">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5B82E]/15 border border-[#F5B82E]/30 text-[#F5B82E] text-xs font-oswald uppercase tracking-widest font-bold mb-6">
              <Sparkles size={13} />
              <span>Turnkey Capabilities</span>
            </div>
            <h1 className="font-oswald text-4xl sm:text-6xl uppercase font-extrabold tracking-tight text-white mb-6">
              What We Do
            </h1>
            <p className="text-base sm:text-lg text-gray-300 font-roboto leading-relaxed max-w-2xl mx-auto font-light">
              For over 25 years, The Signage Group has delivered turnkey visual
              communication across {whatWeDoCategories.length} specialized industry domains. Explore our
              product lines, engineering processes, and landmark case studies.
            </p>
          </div>
        </section>

        {/* Interactive 8-Stage Process Loop Section */}
        <section id="process-loop" className="py-20 bg-[#121417]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-xs font-oswald uppercase tracking-widest text-[#F5B82E] font-bold">
                Closed-Loop Engineering
              </span>
              <h2 className="font-oswald text-3xl sm:text-5xl uppercase font-bold text-white tracking-wide mt-2">
                Our 8-Stage Turnkey Process Loop
              </h2>
              <p className="text-sm text-gray-400 font-roboto mt-4 leading-relaxed">
                From initial site audit to 24/7 illumination audits & asset care, our continuous closed lifecycle guarantees flawless brand execution and structural longevity.
              </p>
            </div>

            <ProcessLoop />
          </div>
        </section>

        {/* 7 Categories Grid */}
        <section className="py-20 bg-[#16181C]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {whatWeDoCategories.map((category) => (
                <Link
                  key={category.slug}
                  href={`/what-we-do/${category.slug}`}
                  className="rounded-3xl bg-[#181B20] border border-white/10 overflow-hidden group hover:border-[#F5B82E] transition-all duration-300 shadow-xl flex flex-col justify-between hover:-translate-y-1.5"
                >
                  <div>
                    {/* Visual Photo Card Top */}
                    <div className="relative h-56 w-full overflow-hidden">
                      <Image
                        src={category.image}
                        alt={category.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover group-hover:scale-108 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#181B20] via-[#181B20]/40 to-transparent" />
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-[10px] font-oswald uppercase tracking-widest text-[#F5B82E] border border-white/10 font-bold">
                          Category 0{category.sNo}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 sm:p-7">
                      <div className="text-[10px] font-oswald uppercase tracking-widest text-[#F5B82E] font-bold mb-1">
                        {category.badge}
                      </div>
                      <h2 className="font-oswald text-2xl font-bold uppercase text-white group-hover:text-[#F5B82E] transition-colors leading-snug mb-3">
                        {category.title}
                      </h2>
                      <p className="text-xs text-gray-400 font-roboto leading-relaxed mb-6 line-clamp-3">
                        {category.shortDescription}
                      </p>

                      {/* Subcategories pill preview */}
                      <div className="flex flex-wrap gap-1.5 mb-2">
                        {category.subcategories.slice(0, 4).map((sub, sIdx) => (
                          <span
                            key={sIdx}
                            className="text-[10px] font-roboto px-2 py-0.5 rounded bg-white/5 text-gray-300 border border-white/5"
                          >
                            {sub.title}
                          </span>
                        ))}
                        {category.subcategories.length > 4 && (
                          <span className="text-[10px] font-roboto px-2 py-0.5 rounded bg-[#F5B82E]/10 text-[#F5B82E]">
                            +{category.subcategories.length - 4} more
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Card Bottom CTA */}
                  <div className="px-6 sm:px-7 py-4 border-t border-white/5 bg-white/[0.02] flex items-center justify-between text-xs font-oswald uppercase tracking-wider text-gray-300 group-hover:text-white transition-colors">
                    <span>Explore Full Division</span>
                    <span className="w-8 h-8 rounded-full bg-white/5 text-white flex items-center justify-center group-hover:bg-[#F5B82E] group-hover:text-black transition-all">
                      <ArrowRight size={13} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="py-20 bg-gradient-to-r from-[#F5B82E] via-[#F3B01E] to-[#E5A413] text-black text-center">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <h2 className="font-oswald text-3xl sm:text-4xl lg:text-5xl uppercase font-extrabold tracking-tight">
              Have a Project Specification in Mind?
            </h2>
            <p className="font-roboto text-sm sm:text-base text-black/80 max-w-xl mx-auto leading-relaxed">
              Connect directly with our senior project directors and CAD
              engineering team for tender responses or bespoke fabrication queries.
            </p>
            <div className="pt-2">
              <Link
                href="/#contact-section"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#121417] text-white hover:bg-white hover:text-black font-oswald text-xs uppercase tracking-widest font-bold transition-all shadow-xl"
              >
                <span>Speak to Our Engineering Team</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
