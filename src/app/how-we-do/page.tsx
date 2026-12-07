import Link from "next/link";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ExecutionLoopShowcase from "@/components/ExecutionLoopShowcase";
import {
  ArrowRight,
  ChevronRight,
  Sparkles,
  Factory,
  Compass,
  ShieldCheck,
} from "lucide-react";

export const metadata: Metadata = {
  title: "How We Do — 8-Stage Execution Loop | The Signage Group",
  description:
    "Explore The Signage Group's redesigned 8-stage closed-loop execution methodology: Define, Design, Translate, Estimate, Prototype, Produce, Install, and Maintain & Monitor.",
};

const pillars = [
  {
    icon: Compass,
    title: "Consultation & Engineering",
    desc: "Every project starts with physical site audits, structural wind-load calculations, and 3D photometric simulations before fabrication begins.",
  },
  {
    icon: Factory,
    title: "60,000 Sq.Ft Mega-Plant",
    desc: "In-house 5m industrial UV printing, multi-axis CNC routing, automated channel letter bending, and ISO-9001 quality testing.",
  },
  {
    icon: ShieldCheck,
    title: "Nationwide Rigging & 24/7 Care",
    desc: "Certified high-altitude installation crews across India backed by preventative maintenance and continuous illumination monitoring.",
  },
];

export default function HowWeDoPage() {
  return (
    <div className="min-h-screen bg-white text-[#121417] flex flex-col justify-between selection:bg-[#F5B82E] selection:text-black">
      <Header />

      <main className="flex-1 pt-24">
        {/* Top Dark Header Band for Contrast under Transparent Fixed Nav */}
        <section className="bg-[#121417] text-white py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="flex items-center gap-2 text-xs font-roboto text-gray-400 mb-6">
              <Link href="/" className="hover:text-[#F5B82E] transition-colors">
                Home
              </Link>
              <ChevronRight size={13} className="text-gray-600" />
              <span className="text-[#F5B82E] font-medium">How We Do</span>
            </nav>

            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5B82E]/15 border border-[#F5B82E]/30 text-[#F5B82E] text-xs font-oswald uppercase tracking-widest font-bold mb-5">
                <Sparkles size={13} />
                <span>Turnkey Delivery Architecture</span>
              </div>
              <h1 className="font-oswald text-4xl sm:text-5xl lg:text-6xl uppercase font-extrabold tracking-tight text-white mb-4">
                How We Do It —{" "}
                <span className="text-[#F5B82E]">8-Stage Execution Loop</span>
              </h1>
              <p className="text-sm sm:text-base text-gray-300 font-roboto leading-relaxed max-w-2xl mx-auto font-light">
                A precision closed-loop engineering workflow taking brands from
                initial site feasibility to fabrication, nationwide rigging, and
                24/7 lifecycle illumination care.
              </p>
            </div>
          </div>
        </section>

        {/* Redesigned Execution Loop Showcase on Clean White BG */}
        <section className="py-14 sm:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ExecutionLoopShowcase />
          </div>
        </section>

        {/* 3 Core Execution Pillars */}
        <section className="py-16 bg-[#F8F7F3] border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="p-7 rounded-2xl bg-white border border-gray-200/80 hover:border-[#F5B82E] transition-colors shadow-xs"
                  >
                    <div className="w-11 h-11 rounded-xl bg-[#F5B82E]/15 border border-[#F5B82E]/30 flex items-center justify-center text-[#D99A16] mb-4">
                      <Icon size={20} />
                    </div>
                    <h3 className="font-oswald text-xl uppercase font-bold text-[#121417] mb-2">
                      {pillar.title}
                    </h3>
                    <p className="font-roboto text-sm text-gray-600 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA Band */}
        <section className="py-16 bg-gradient-to-r from-[#F5B82E] via-[#F3B01E] to-[#E5A413] text-black text-center">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
            <h2 className="font-oswald text-3xl sm:text-4xl uppercase font-extrabold tracking-tight">
              Ready to Launch Your Turnkey Rollout?
            </h2>
            <p className="font-roboto text-sm sm:text-base text-black/80 max-w-xl mx-auto">
              Partner with our engineering and nationwide installation teams for
              zero-defect brand execution.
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
                <span>Explore All 8 Capabilities</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
