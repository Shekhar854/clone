import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProcessLoop from "@/components/ProcessLoop";
import { whatWeDoCategories } from "@/data/whatWeDoData";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  ShieldCheck,
  Layers,
  Sparkles,
  Phone,
  Mail,
  Award,
} from "lucide-react";

export async function generateStaticParams() {
  return whatWeDoCategories.map((cat) => ({
    slug: cat.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = whatWeDoCategories.find((c) => c.slug === slug);

  if (!category) {
    return {
      title: "Category Not Found | The Signage Group",
    };
  }

  return {
    title: `${category.title} | The Signage Group`,
    description: category.shortDescription,
  };
}

export default async function WhatWeDoCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = whatWeDoCategories.find((c) => c.slug === slug);

  if (!category) {
    notFound();
  }

  // Find other categories for the bottom recommendation carousel / list
  const otherCategories = whatWeDoCategories.filter((c) => c.slug !== slug);

  return (
    <div className="min-h-screen bg-[#121417] text-white flex flex-col justify-between selection:bg-[#F5B82E] selection:text-black">
      {/* Global Fixed Header with MindMarket Mega Dropdown */}
      <Header />

      <main className="flex-1 pt-24">
        {/* Breadcrumb Navigation */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center gap-2 text-xs font-roboto text-gray-400">
            <Link href="/" className="hover:text-[#F5B82E] transition-colors">
              Home
            </Link>
            <ChevronRight size={13} className="text-gray-600" />
            <Link
              href="/what-we-do"
              className="hover:text-[#F5B82E] transition-colors"
            >
              What We Do
            </Link>
            <ChevronRight size={13} className="text-gray-600" />
            <span className="text-[#F5B82E] font-medium truncate">
              {category.shortTitle}
            </span>
          </nav>
        </div>

        {/* Hero Section */}
        <section className="relative w-full py-16 sm:py-24 overflow-hidden border-b border-white/10">
          {/* Background Image with Dark Vignette */}
          <div className="absolute inset-0 z-0">
            <Image
              src={category.image}
              alt={category.title}
              fill
              priority
              className="object-cover opacity-25 filter brightness-75 scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#121417] via-[#121417]/80 to-[#121417]/40" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5B82E]/15 border border-[#F5B82E]/30 text-[#F5B82E] text-xs font-oswald uppercase tracking-widest font-bold mb-6">
                <Sparkles size={13} />
                <span>{category.badge}</span>
                <span className="text-white/40">•</span>
                <span>Category 0{category.sNo}</span>
              </div>

              {/* Main Title */}
              <h1 className="font-oswald text-4xl sm:text-5xl lg:text-6xl uppercase font-bold tracking-tight text-white leading-tight mb-6">
                {category.title}
              </h1>

              {/* Short Lead Description */}
              <p className="text-base sm:text-lg text-gray-300 font-roboto leading-relaxed mb-8 font-light">
                {category.shortDescription}
              </p>

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/#contact-section"
                  className="px-7 py-3.5 rounded-full bg-[#F5B82E] text-black font-oswald text-xs uppercase tracking-widest font-bold hover:bg-white transition-all duration-300 shadow-lg flex items-center gap-2 group"
                >
                  <span>Request a Technical Consultation</span>
                  <ArrowRight
                    size={14}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </Link>

                <a
                  href="#overview"
                  className="px-6 py-3.5 rounded-full border border-white/20 text-white font-oswald text-xs uppercase tracking-widest font-bold hover:bg-white/10 transition-colors"
                >
                  Explore Capabilities
                </a>
              </div>
            </div>

            {/* Key Statistics Bar */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 pt-8 border-t border-white/10">
              {category.keyStats.map((stat, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-white/5 border border-white/5 backdrop-blur-sm"
                >
                  <div className="font-oswald text-2xl sm:text-3xl font-extrabold text-[#F5B82E] tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-xs text-gray-400 font-roboto uppercase tracking-wider mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Detailed Overview Section (With Client's Official Text from Excel) */}
        <section id="overview" className="py-20 bg-[#16181C]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Left Column: Official Overview Text */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 text-xs font-oswald uppercase tracking-widest text-[#F5B82E] font-bold">
                  <Layers size={14} />
                  <span>Executive Overview</span>
                </div>

                <h2 className="font-oswald text-3xl sm:text-4xl uppercase font-bold text-white tracking-wide leading-snug">
                  Precision Engineering & Brand Delivery
                </h2>

                <div className="prose prose-invert max-w-none text-gray-300 font-roboto text-sm sm:text-base leading-relaxed space-y-4">
                  {category.fullText.split("\n\n").map((para, pIdx) => (
                    <p key={pIdx} className="leading-relaxed">
                      {para}
                    </p>
                  ))}
                </div>

                {category.additionalText && (
                  <div className="p-6 rounded-2xl bg-[#F5B82E]/10 border border-[#F5B82E]/30 mt-6">
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        size={20}
                        className="text-[#F5B82E] flex-shrink-0 mt-0.5"
                      />
                      <p className="text-sm font-roboto text-gray-200 leading-relaxed">
                        {category.additionalText}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Right Column: Featured Image Card & Quick Contact Callout */}
              <div className="lg:col-span-5 space-y-6">
                <div className="relative h-80 sm:h-96 rounded-2xl overflow-hidden shadow-2xl border border-white/10 group">
                  <Image
                    src={category.image}
                    alt={category.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <span className="text-[10px] font-oswald uppercase tracking-widest text-[#F5B82E] font-bold block mb-1">
                      SignAge Group Advantage
                    </span>
                    <h3 className="font-oswald text-xl font-bold uppercase text-white">
                      {category.shortTitle}
                    </h3>
                  </div>
                </div>

                {/* Direct Consultation Box */}
                <div className="p-6 rounded-2xl bg-[#1C1F24] border border-white/10 space-y-4">
                  <div className="flex items-center gap-2 text-xs font-oswald uppercase tracking-widest text-[#F5B82E] font-bold">
                    <Award size={14} />
                    <span>Single Point Project Manager</span>
                  </div>
                  <p className="text-xs text-gray-300 font-roboto leading-relaxed">
                    Have an upcoming project or national rollout? Our technical
                    directors provide site visits, structural calculations, and
                    turnkey quotes within 48 hours.
                  </p>
                  <div className="pt-2 flex flex-col sm:flex-row gap-3">
                    <a
                      href="tel:+911126811234"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-white/10 hover:bg-[#F5B82E] hover:text-black text-xs font-oswald uppercase tracking-wider font-bold transition-colors"
                    >
                      <Phone size={13} />
                      <span>+91 (0) 11 2681 1234</span>
                    </a>
                    <Link
                      href="/#contact-section"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#F5B82E] text-black text-xs font-oswald uppercase tracking-wider font-bold hover:bg-white transition-colors"
                    >
                      <Mail size={13} />
                      <span>Get a Quote</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Subcategories & Solution Spectrum */}
        <section className="py-24 bg-[#121417]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-xs font-oswald uppercase tracking-widest text-[#F5B82E] font-bold">
                Tailored Solutions
              </span>
              <h2 className="font-oswald text-3xl sm:text-4xl lg:text-5xl uppercase font-bold text-white tracking-wide mt-2">
                Subcategories & Capabilities
              </h2>
              <p className="text-sm text-gray-400 font-roboto mt-4 leading-relaxed">
                Discover the specific product lines, signage formats, and
                specialized engineering applications delivered under this division.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {category.subcategories.map((sub, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-[#181B20] border border-white/10 hover:border-[#F5B82E]/50 transition-all duration-300 group hover:-translate-y-1 shadow-lg flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[10px] font-oswald uppercase tracking-widest font-bold px-2.5 py-1 rounded bg-white/5 text-gray-300 border border-white/10 group-hover:border-[#F5B82E]/30 group-hover:text-[#F5B82E] transition-colors">
                        {sub.tag || `Item 0${idx + 1}`}
                      </span>
                      <span className="w-2 h-2 rounded-full bg-gray-600 group-hover:bg-[#F5B82E] transition-colors" />
                    </div>

                    <h3 className="font-oswald text-lg font-bold uppercase text-white tracking-wide mb-2 group-hover:text-[#F5B82E] transition-colors">
                      {sub.title}
                    </h3>

                    <p className="text-xs text-gray-400 font-roboto leading-relaxed">
                      {sub.description}
                    </p>
                  </div>

                  <div className="pt-4 mt-6 border-t border-white/5 flex items-center justify-between text-xs font-oswald uppercase tracking-wider text-gray-400 group-hover:text-white transition-colors">
                    <span>Engineered In-House</span>
                    <ArrowRight
                      size={13}
                      className="text-[#F5B82E] group-hover:translate-x-1 transition-transform"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Real-World Gallery Showcase */}
        {category.galleryImages && category.galleryImages.length > 0 && (
          <section className="py-20 bg-[#16181C] border-t border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12">
                <div>
                  <span className="text-xs font-oswald uppercase tracking-widest text-[#F5B82E] font-bold">
                    Visual Craftsmanship
                  </span>
                  <h2 className="font-oswald text-3xl sm:text-4xl uppercase font-bold text-white tracking-wide mt-1">
                    Real-World Installations
                  </h2>
                </div>
                <p className="text-xs text-gray-400 font-roboto mt-2 sm:mt-0 max-w-sm">
                  A glimpse into our executed stadium dressings, corporate
                  campuses, and retail buildouts.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {category.galleryImages.map((img, idx) => (
                  <div
                    key={idx}
                    className="relative h-64 rounded-2xl overflow-hidden group shadow-lg border border-white/10"
                  >
                    <Image
                      src={img.url}
                      alt={img.caption}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3">
                      <p className="text-xs font-roboto text-gray-200 line-clamp-2 leading-snug">
                        {img.caption}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Technical Specifications & Compliance */}
        <section className="py-20 bg-[#121417]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-5 space-y-4">
                <span className="text-xs font-oswald uppercase tracking-widest text-[#F5B82E] font-bold">
                  Quality & Standards
                </span>
                <h2 className="font-oswald text-3xl sm:text-4xl uppercase font-bold text-white tracking-wide">
                  Technical Specifications & Compliance
                </h2>
                <p className="text-xs sm:text-sm text-gray-400 font-roboto leading-relaxed">
                  Every product delivered by The Signage Group is backed by
                  certified engineering drawings, material test certificates, and
                  strict safety compliance norms.
                </p>

                <div className="pt-4 space-y-3">
                  <div className="flex items-center gap-3 text-xs text-gray-300 font-roboto">
                    <ShieldCheck size={16} className="text-[#F5B82E]" />
                    <span>ISO 9001:2015 Certified Manufacturing Facility</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-gray-300 font-roboto">
                    <ShieldCheck size={16} className="text-[#F5B82E]" />
                    <span>Wind Load & Structural Deflection Calculations</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-gray-300 font-roboto">
                    <ShieldCheck size={16} className="text-[#F5B82E]" />
                    <span>Eco-Friendly Inks & Recyclable Substrates</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-2xl bg-[#181B20] border border-white/10 overflow-hidden shadow-xl">
                  <div className="px-6 py-4 bg-white/5 border-b border-white/10 font-oswald text-xs uppercase tracking-wider font-bold text-white">
                    Engineering Parameters
                  </div>
                  <div className="divide-y divide-white/5">
                    {category.specifications.map((spec, sIdx) => (
                      <div
                        key={sIdx}
                        className="px-6 py-4 grid grid-cols-1 sm:grid-cols-3 gap-2"
                      >
                        <span className="text-xs font-oswald uppercase tracking-wider text-[#F5B82E] font-semibold">
                          {spec.label}
                        </span>
                        <span className="sm:col-span-2 text-xs font-roboto text-gray-300 leading-relaxed">
                          {spec.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 9-Stage Process Lifecycle Loop */}
        <section className="py-20 bg-[#16181C] border-t border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-xs font-oswald uppercase tracking-widest text-[#F5B82E] font-bold">
                End-to-End Methodology
              </span>
              <h2 className="font-oswald text-3xl sm:text-4xl uppercase font-bold text-white tracking-wide mt-2">
                How We Deliver {category.shortTitle}
              </h2>
              <p className="text-xs sm:text-sm text-gray-400 font-roboto mt-3 leading-relaxed">
                Executed through our continuous closed-loop cycle from Define to Feedback.
              </p>
            </div>

            <ProcessLoop />
          </div>
        </section>

        {/* Marquee Clients & Tournament Proven Track Record */}
        {category.clientsAndEvents && category.clientsAndEvents.length > 0 && (
          <section className="py-16 bg-[#16181C] border-t border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <span className="text-xs font-oswald uppercase tracking-widest text-[#F5B82E] font-bold">
                Proven Track Record
              </span>
              <h2 className="font-oswald text-2xl sm:text-3xl uppercase font-bold text-white tracking-wide mt-1 mb-8">
                Trusted by National & International Giants
              </h2>

              <div className="flex flex-wrap justify-center items-center gap-3 sm:gap-4 max-w-4xl mx-auto">
                {category.clientsAndEvents.map((client, cIdx) => (
                  <span
                    key={cIdx}
                    className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-oswald uppercase tracking-wider text-gray-300 hover:border-[#F5B82E] hover:text-[#F5B82E] transition-colors"
                  >
                    {client}
                  </span>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Other Categories Carousel / Grid */}
        <section className="py-20 bg-[#121417] border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="text-xs font-oswald uppercase tracking-widest text-[#F5B82E] font-bold">
                  Explore More
                </span>
                <h3 className="font-oswald text-2xl sm:text-3xl uppercase font-bold text-white tracking-wide">
                  Other Specialized Divisions
                </h3>
              </div>
              <Link
                href="/what-we-do"
                className="hidden sm:inline-flex items-center gap-1.5 text-xs font-oswald uppercase tracking-wider text-[#F5B82E] hover:underline font-bold"
              >
                <span>View All 7 Categories</span>
                <ArrowRight size={13} />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherCategories.slice(0, 3).map((other) => (
                <Link
                  key={other.slug}
                  href={`/what-we-do/${other.slug}`}
                  className="p-6 rounded-2xl bg-[#181B20] border border-white/10 hover:border-[#F5B82E] transition-all duration-300 group hover:-translate-y-1 block shadow-lg"
                >
                  <div className="text-[10px] font-oswald uppercase tracking-widest text-[#F5B82E] font-bold mb-2">
                    Category 0{other.sNo}
                  </div>
                  <h4 className="font-oswald text-xl font-bold uppercase text-white group-hover:text-[#F5B82E] transition-colors mb-2">
                    {other.title}
                  </h4>
                  <p className="text-xs text-gray-400 font-roboto line-clamp-2 leading-relaxed mb-4">
                    {other.shortDescription}
                  </p>
                  <span className="inline-flex items-center gap-1 text-xs font-oswald uppercase tracking-wider text-white group-hover:text-[#F5B82E] font-bold">
                    <span>Learn More</span>
                    <ArrowRight size={12} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Global Bottom CTA Callout */}
        <section className="py-20 bg-gradient-to-r from-[#F5B82E] via-[#F3B01E] to-[#E5A413] text-black">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
            <h2 className="font-oswald text-3xl sm:text-4xl lg:text-5xl uppercase font-extrabold tracking-tight">
              Ready to Give Life to Your Ideas?
            </h2>
            <p className="font-roboto text-sm sm:text-base text-black/85 max-w-2xl mx-auto leading-relaxed">
              Partner with The Signage Group for your next architectural, sports
              stadium, or national retail store rollout. Our engineers are ready to
              collaborate.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-4">
              <Link
                href="/#contact-section"
                className="px-8 py-4 rounded-full bg-[#121417] text-white hover:bg-white hover:text-black font-oswald text-xs uppercase tracking-widest font-bold transition-colors shadow-2xl flex items-center gap-2"
              >
                <span>Request Project Proposal</span>
                <ArrowRight size={14} />
              </Link>
              <a
                href="tel:+911126811234"
                className="px-8 py-4 rounded-full border-2 border-black/30 hover:border-black font-oswald text-xs uppercase tracking-widest font-bold transition-colors"
              >
                Call Hotline: +91 (0) 11 2681 1234
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
