"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";
import SectionTitle from "./SectionTitle";
import { ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    id: 1,
    quote:
      "The Signage Group delivered the entire stadium venue decoration and event signage for IPL on a razor-thin timeline. Flawless execution and zero delays under high pressure!",
    name: "EVENT DIRECTOR",
    city: "BCCI / IPL COMMITTEE",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: 2,
    quote:
      "For over 20 years, Maruti Suzuki has relied on Signage Group for our showroom slat walls, illuminated pylons, and POS retail branding across India.",
    name: "RETAIL OPERATIONS HEAD",
    city: "MARUTI SUZUKI INDIA",
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: 3,
    quote:
      "Their in-house 3M graphics production, UV printing capacity, and professional installation teams make Signage Group our top partner for OOH campaigns.",
    name: "BRAND MANAGER",
    city: "VODAFONE INDIA",
    avatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: 4,
    quote:
      "Signage Group's expertise during the Commonwealth Games 2010 was unmatched. They truly know how to give life to ideas for international mega-events.",
    name: "INFRASTRUCTURE CHIEF",
    city: "COMMONWEALTH GAMES 2010",
    avatar:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80",
  },
];

const clientLogos = [
  "NESTLÉ",
  "MARUTI SUZUKI",
  "HERO HONDA",
  "SAMSUNG",
  "VODAFONE",
  "VIRGIN ATLANTIC",
  "BHARAT PETROLEUM",
  "CITI BANK",
  "ICICI BANK",
  "IDBI BANK",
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

        {/* Dark Strip of Client Logos from PDF */}
        <div className="mt-20 bg-[#121417] py-10 px-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 items-center justify-items-center">
          {clientLogos.map((logo, idx) => (
            <div
              key={idx}
              className="font-oswald font-bold text-sm md:text-base tracking-widest text-gray-400 hover:text-[#F5B82E] transition-colors cursor-default select-none uppercase text-center"
            >
              {logo}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
