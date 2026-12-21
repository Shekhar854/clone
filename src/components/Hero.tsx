"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, Pause, Play, ArrowRight } from "lucide-react";
import { allClientLogos } from "@/data/clientsData";

interface HeroSlide {
  id: number;
  headlineLine1: string;
  headlineLine2: string;
  tagline: string;
  ctaText: string;
  ctaHref: string;
  image: string;
  showLogosIntoButton?: boolean;
}

const heroSlides: HeroSlide[] = [
  {
    id: 1,
    headlineLine1: "Formula 1 Indian GP",
    headlineLine2: "Trackside & Pit Branding",
    tagline:
      "Iconic start-finish gantry, FIA trackside signage & championship branding at Buddh International Circuit.",
    ctaText: "Explore Sports Branding",
    ctaHref: "/what-we-do/sports-events-branding",
    image: "/projects/hero-f1-checkered-flag.jpg",
    showLogosIntoButton: true,
  },
  {
    id: 2,
    headlineLine1: "Global Stadium &",
    headlineLine2: "Sports Branding",
    tagline:
      "Turnkey stadium dressing, perimeter LED boards, pitchside graphics & international tournament look-and-feel.",
    ctaText: "Explore Sports Branding",
    ctaHref: "/what-we-do/sports-events-branding",
    image: "/projects/hero-stadium.jpg",
    showLogosIntoButton: true,
  },
  {
    id: 3,
    headlineLine1: "Sports Arena Look",
    headlineLine2: "& Event Branding",
    tagline:
      "Broad panoramic stadium dressing, floor branding, tier banners & broadcast graphics for international arenas.",
    ctaText: "Explore Events",
    ctaHref: "/what-we-do/sports-events-branding",
    image: "/projects/DSCN0819.JPG",
    showLogosIntoButton: false,
  },
  {
    id: 4,
    headlineLine1: "Traffic & Highway",
    headlineLine2: "Safety Signage",
    tagline:
      "Engineering-grade overhead highway gantries & retro-reflective expressway directional systems.",
    ctaText: "Explore Traffic Systems",
    ctaHref: "/what-we-do/traffic-safety-sign-systems",
    image: "/projects/IMG_20140528_145056.jpg",
    showLogosIntoButton: false,
  },
  {
    id: 5,
    headlineLine1: "Architectural &",
    headlineLine2: "Wayfinding Systems",
    tagline:
      "High-spec outdoor architectural wayfinding totem structures at Buddh International Circuit (F1 Track) & stadiums.",
    ctaText: "Go To Wayfinding",
    ctaHref: "/what-we-do/architectural-signs-wayfinding",
    image: "/projects/IMG-20111103-00076.jpg",
    showLogosIntoButton: true,
  },
  {
    id: 6,
    headlineLine1: "Inspiring Brand",
    headlineLine2: "Experiences",
    tagline:
      "FIH Hockey World Cup, Commonwealth Games & motorsport trackside branding across 28 Indian states.",
    ctaText: "Go To Sports & Events",
    ctaHref: "/what-we-do/sports-events-branding",
    image: "/projects/Sports_Hockey_WC.jpg",
    showLogosIntoButton: true,
  },
];

// Duplicate logos for seamless flow into the CTA button
const flowingLogos = [...allClientLogos, ...allClientLogos];

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const goToSlide = useCallback((nextIdx: number) => {
    setIsTransitioning(true);
    setTimeout(() => {
      setActiveIndex(nextIdx);
      setTimeout(() => {
        setIsTransitioning(false);
      }, 280);
    }, 260);
  }, []);

  const handleNext = useCallback(() => {
    const nextIdx = (activeIndex + 1) % heroSlides.length;
    goToSlide(nextIdx);
  }, [activeIndex, goToSlide]);

  const handlePrev = useCallback(() => {
    const prevIdx = (activeIndex - 1 + heroSlides.length) % heroSlides.length;
    goToSlide(prevIdx);
  }, [activeIndex, goToSlide]);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      handleNext();
    }, 5200);
    return () => clearInterval(timer);
  }, [isPaused, handleNext]);

  const currentSlide = heroSlides[activeIndex];

  return (
    <section
      id="hero"
      className="relative w-full h-screen min-h-[640px] flex items-center overflow-hidden bg-[#0A0B0E] text-white"
    >
      {/* Background Image with Inset-Card -> Fullscreen Expand Animation */}
      <div className="absolute inset-0 z-0 flex items-center justify-end pointer-events-none">
        <motion.div
          animate={
            isTransitioning
              ? {
                  scale: 0.72,
                  x: "10%",
                  borderRadius: "24px",
                  opacity: 0.82,
                }
              : {
                  scale: 1,
                  x: "0%",
                  borderRadius: "0px",
                  opacity: 1,
                }
          }
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full h-full overflow-hidden shadow-2xl origin-right"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide.id}
              initial={{ opacity: 0.4, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.3 }}
              transition={{ duration: 0.65, ease: "easeOut" }}
              className="relative w-full h-full"
            >
              <Image
                src={currentSlide.image}
                alt={`${currentSlide.headlineLine1} ${currentSlide.headlineLine2}`}
                fill
                priority
                fetchPriority="high"
                sizes="100vw"
                className="object-cover object-center"
              />
            </motion.div>
          </AnimatePresence>

          {/* Left-to-Right Cinematic Readability Gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0B0E]/92 via-[#0A0B0E]/55 to-black/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0B0E]/85 via-transparent to-[#0A0B0E]/60" />
        </motion.div>
      </div>

      {/* Main Content Container (Left-Aligned Editorial Layout) */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-16">
        <div className="max-w-2xl">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2.5 mb-4">
            <span className="w-2 h-2 rounded-full bg-[#F5B82E]" />
            <span className="font-oswald uppercase tracking-[0.22em] text-[11px] sm:text-xs font-semibold text-gray-300">
              THE SIGNAGE GROUP — 45+ YEARS EXCELLENCE
            </span>
          </div>

          {/* Synced Animated Headline */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`text-${currentSlide.id}`}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <h1 className="font-oswald font-extrabold text-4xl sm:text-6xl md:text-7xl tracking-tight text-white leading-[1.03]">
                {currentSlide.headlineLine1}
                <br />
                <span className="text-[#F5B82E]">{currentSlide.headlineLine2}</span>
              </h1>

              <p className="mt-4 sm:mt-5 text-sm sm:text-base md:text-lg text-gray-200 font-roboto font-light leading-relaxed max-w-xl">
                {currentSlide.tagline}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* CTA Pill Button + Client Logos Gliding Into Button */}
          <div className="mt-7 sm:mt-8 flex items-center flex-wrap sm:flex-nowrap gap-0">
            {/* Glowing Accent Pill CTA */}
            <Link
              href={currentSlide.ctaHref}
              className="relative z-20 inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#F5B82E] to-[#D99A16] hover:from-white hover:to-white text-black font-oswald text-xs sm:text-sm uppercase tracking-widest font-bold shadow-[0_0_28px_rgba(245,184,46,0.45)] transition-all duration-300 flex-shrink-0 group"
            >
              <span>{currentSlide.ctaText}</span>
              <ArrowRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

            {/* Client Logos Flowing Smoothly Into the Right Edge of the CTA Button */}
            {currentSlide.showLogosIntoButton && (
              <div className="relative -ml-4 pl-6 pr-2 py-1.5 w-64 sm:w-80 md:w-96 overflow-hidden z-10">
                {/* Left fade right where logos enter the CTA button, right fade at edge */}
                <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-10 bg-gradient-to-r from-[#0A0B0E]/90 to-transparent z-10" />
                <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-[#0A0B0E]/80 to-transparent z-10" />

                <div className="animate-hero-logos-flow flex items-center">
                  {flowingLogos.map((logo, idx) => (
                    <div
                      key={`${logo.id}-${idx}`}
                      className="flex-shrink-0 px-3 flex items-center justify-center"
                    >
                      <div className="bg-white/95 rounded-lg px-2 py-1 shadow-sm">
                        <Image
                          src={logo.src}
                          alt={logo.name}
                          width={76}
                          height={24}
                          className="h-5 w-auto object-contain"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom-Left Circular Slide Controls (<  >  Pause/Play) */}
      <div className="absolute bottom-7 left-5 sm:left-8 lg:left-10 z-20 flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => {
            setIsPaused(true);
            handlePrev();
          }}
          aria-label="Previous slide"
          className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#F5B82E] hover:text-black backdrop-blur-md border border-white/20 flex items-center justify-center text-white transition-all cursor-pointer"
        >
          <ChevronLeft size={16} />
        </button>

        <button
          type="button"
          onClick={() => {
            setIsPaused(true);
            handleNext();
          }}
          aria-label="Next slide"
          className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#F5B82E] hover:text-black backdrop-blur-md border border-white/20 flex items-center justify-center text-white transition-all cursor-pointer"
        >
          <ChevronRight size={16} />
        </button>

        <button
          type="button"
          onClick={() => setIsPaused((p) => !p)}
          aria-label={isPaused ? "Play slideshow" : "Pause slideshow"}
          className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#F5B82E] hover:text-black backdrop-blur-md border border-white/20 flex items-center justify-center text-white transition-all cursor-pointer"
        >
          {isPaused ? <Play size={14} /> : <Pause size={14} />}
        </button>
      </div>

      {/* Right-Edge Slide Progress Bars */}
      <div className="hidden sm:flex flex-col items-end gap-2.5 absolute right-6 lg:right-8 top-1/2 -translate-y-1/2 z-20">
        {heroSlides.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => {
                setIsPaused(true);
                goToSlide(idx);
              }}
              aria-label={`Go to slide ${idx + 1}: ${slide.headlineLine1} ${slide.headlineLine2}`}
              className={`h-[3px] rounded-full transition-all duration-300 cursor-pointer ${
                isActive
                  ? "w-7 bg-[#F5B82E] shadow-[0_0_10px_rgba(245,184,46,0.8)]"
                  : "w-3.5 bg-white/40 hover:bg-white/80"
              }`}
            />
          );
        })}
      </div>
    </section>
  );
}
