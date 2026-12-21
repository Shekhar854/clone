"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import SectionTitle from "./SectionTitle";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { allClientLogos } from "@/data/clientsData";

const testimonials = [
  {
    id: 1,
    quote:
      "Sign-Age India Pvt. Ltd. worked as signage supplier for us during the Hockey World Cup and delivered quality products on time. Sign-Age stands as our preferred supplier for ICC World Cup.",
    name: "J. NARAIN",
    city: "ADVISOR - SPORTS, HERO HONDA MOTORS LTD.",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: 2,
    quote:
      "Sign-Age (India) Pvt. Ltd. has been working with Maruti Suzuki India since 1998 for our promotional events. Their work meets exact specifications with consistent flexibility and courteous service.",
    name: "SUNILA DHAR",
    city: "ASST. GENERAL MANAGER, MARUTI SUZUKI INDIA LTD.",
    avatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: 3,
    quote:
      "Sign-Age has been working with Nestlé India Ltd. since 2000 for all promotional events undertaken by us. The quality of products and services rendered by the company is highly commendable.",
    name: "MANASVI RASGOTRA",
    city: "MARKETING MANAGER, NESTLÉ INDIA LIMITED",
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: 4,
    quote:
      "We worked with Sign-Age across Chennai Open Tennis, Scorpio Speedster, Johnnie Walker Classic Golf, Bilt Skins Golf, and Avantha Masters Golf. Sincere efforts that helped make these tournaments a success.",
    name: "BIKRAM SINGH",
    city: "VP EVENT MANAGEMENT, IMG (INTERNATIONAL MERCHANDISING CORP.)",
    avatar:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80",
  },
];

// Repeat 4 times (even number) for a seamless translateX(-50%) infinite loop
const repeatedMarqueeLogos = [
  ...allClientLogos,
  ...allClientLogos,
  ...allClientLogos,
  ...allClientLogos,
];

export default function ClientsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const nextTestimonial = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setDirection(-1);
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 100 : -100,
      opacity: 0,
    }),
  };

  return (
    <section id="section-clients" className="py-28 bg-white text-[#121417]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="OUR CLIENTS"
          theme="light"
          subtitleReact={
            <span>
              Trusted by over <strong className="font-semibold text-black">25.000</strong> leading international & domestic brands.
            </span>
          }
        />

        {/* Testimonial Slider Box */}
        <div className="relative max-w-4xl mx-auto mt-12 bg-gray-50 p-8 sm:p-12 shadow-sm border-t-4 border-[#F5B82E]">
          <div className="relative min-h-[180px] flex items-center">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: "easeInOut" }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={(e, { offset }) => {
                  if (offset.x < -50) nextTestimonial();
                  else if (offset.x > 50) prevTestimonial();
                }}
                className="w-full flex flex-col md:flex-row items-center md:items-start gap-8"
              >
                {/* Avatar Left */}
                <div className="flex-shrink-0">
                  <div className="relative w-24 h-24 md:w-28 md:h-28 rounded-full overflow-hidden border-4 border-white shadow-md">
                    <Image
                      src={testimonials[currentIndex].avatar}
                      alt={testimonials[currentIndex].name}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>

                {/* Quote & Author Info Right */}
                <div className="flex-1 text-center md:text-left">
                  <p className="font-roboto italic text-gray-700 text-base sm:text-lg leading-relaxed mb-6">
                    &ldquo;{testimonials[currentIndex].quote}&rdquo;
                  </p>
                  <h4 className="font-oswald font-bold text-xl uppercase tracking-wider text-[#121417]">
                    {testimonials[currentIndex].name}
                  </h4>
                  <p className="font-roboto text-xs font-semibold uppercase text-[#F5B82E] tracking-widest mt-0.5">
                    {testimonials[currentIndex].city}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Prev / Next Chevron Controls */}
          <div className="flex justify-center md:justify-end items-center gap-2 mt-6">
            <button
              onClick={prevTestimonial}
              className="p-2 border border-gray-300 rounded-full text-gray-600 hover:bg-[#F5B82E] hover:border-[#F5B82E] hover:text-black transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={nextTestimonial}
              className="p-2 border border-gray-300 rounded-full text-gray-600 hover:bg-[#F5B82E] hover:border-[#F5B82E] hover:text-black transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Infinite Continuous Client Logo Loop */}
        <div className="mt-16 bg-white rounded-2xl border border-gray-200/80 shadow-xs py-7 px-4 sm:px-8 overflow-hidden group">
          <div className="flex items-center justify-between mb-5 pb-3 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#F5B82E] animate-pulse" />
              <span className="font-oswald text-xs uppercase tracking-widest text-[#121417] font-bold">
                Trusted Client Network
              </span>
            </div>
            <span className="text-[11px] font-roboto text-gray-400 hidden sm:inline">
              Hover to pause &amp; view in full color
            </span>
          </div>

          <div className="relative overflow-hidden">
            {/* Soft Left/Right Fade Overlays */}
            <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-12 sm:w-20 bg-gradient-to-r from-white via-white/80 to-transparent z-10" />
            <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-12 sm:w-20 bg-gradient-to-l from-white via-white/80 to-transparent z-10" />

            <div className="animate-header-marquee flex items-center">
              {repeatedMarqueeLogos.map((logo, idx) => (
                <div
                  key={`${logo.id}-${idx}`}
                  className="flex-shrink-0 px-7 sm:px-10 flex items-center justify-center"
                >
                  <Image
                    src={logo.src}
                    alt={logo.name}
                    width={130}
                    height={40}
                    className="h-8 sm:h-9 w-auto object-contain grayscale contrast-125 opacity-65 hover:grayscale-0 hover:opacity-100 hover:contrast-100 transition-all duration-300"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Dedicated All Client Logos Box on Home Page */}
        <div className="mt-8 bg-[#FAF8F3] rounded-3xl border border-stone-200/90 p-6 sm:p-8 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-6 border-b border-stone-200">
            <div>
              <span className="font-oswald text-[11px] uppercase tracking-widest text-[#D99A16] font-bold block">
                Our Valued Partners
              </span>
              <h3 className="font-oswald text-xl sm:text-2xl uppercase font-bold text-[#121417] tracking-wide">
                Flagship Brands We Serve Across India
              </h3>
            </div>

            <Link
              href="/clients"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#121417] text-white hover:bg-[#F5B82E] hover:text-black font-oswald text-xs uppercase tracking-wider font-bold transition-all duration-300 shadow-sm"
            >
              <span>View All Clients by Sector</span>
              <ArrowRight size={13} />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3.5">
            {allClientLogos.map((brand) => (
              <div
                key={brand.id}
                className="group bg-white rounded-2xl border border-stone-200/90 p-3.5 flex flex-col items-center justify-center h-24 hover:border-[#F5B82E] hover:shadow-md transition-all duration-300"
              >
                <div className="relative w-full h-11">
                  <Image
                    src={brand.src}
                    alt={brand.name}
                    fill
                    sizes="(max-width: 640px) 45vw, (max-width: 1024px) 22vw, 15vw"
                    className="object-contain p-1 transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <span className="font-oswald text-[10px] uppercase tracking-wider text-gray-500 font-semibold mt-1.5 group-hover:text-[#121417] transition-colors truncate max-w-full">
                  {brand.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
