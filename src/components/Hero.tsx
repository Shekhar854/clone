"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown } from "lucide-react";

const rotatingHeadlines = [
  { text: "GIVING LIFE TO ", yellow: "IDEAS" },
  { text: "LEADER IN ", yellow: "VISUAL MEDIA" },
  { text: "CREATING EVENT ", yellow: "IMAGE" },
];

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % rotatingHeadlines.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  const handleScrollDown = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const targetElement = document.getElementById("section-about");
    if (targetElement) {
      const headerOffset = 70;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="hero"
      className="relative w-full h-screen min-h-[600px] flex items-center justify-center overflow-hidden bg-[#121417] text-white px-4"
    >
      {/* Background Architectural Hero Visual with Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=85"
          alt="The Signage Group Architectural Signage & Visual Communication"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center scale-105"
        />
        <div className="absolute inset-0 bg-black/55 bg-gradient-to-b from-black/70 via-black/45 to-[#121417]/95" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center pt-12 sm:pt-16">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex flex-col items-center mb-4 sm:mb-6"
        >
          <span className="font-oswald uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[10px] sm:text-xs md:text-sm font-semibold text-gray-200 text-center">
            THE SIGNAGE GROUP — 25+ YEARS EXCELLENCE
          </span>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "45px" }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="h-[3px] bg-[#F5B82E] mt-2"
          />
        </motion.div>

        {/* Rotating Headline */}
        <div className="h-20 sm:h-28 md:h-32 flex items-center justify-center my-2 max-w-full px-2">
          <AnimatePresence mode="wait">
            <motion.h1
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.45, ease: "easeInOut" }}
              className="font-oswald font-extrabold uppercase text-3xl sm:text-5xl md:text-7xl lg:text-8xl tracking-tight text-white leading-none text-center"
            >
              {rotatingHeadlines[index].text}
              <span className="text-[#F5B82E] block sm:inline mt-1 sm:mt-0">
                {rotatingHeadlines[index].yellow}
              </span>
            </motion.h1>
          </AnimatePresence>
        </div>

        {/* Description Paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="max-w-2xl text-xs sm:text-sm md:text-base text-gray-300 font-roboto font-light leading-relaxed my-4 sm:my-6 px-2"
        >
          For over 25 years, leading international & domestic brands trust{" "}
          <strong className="font-semibold text-white">The Signage Group</strong> to
          deliver high-standard products,{" "}
          <strong className="font-semibold text-white">visual communications</strong>,
          and <strong className="font-semibold text-white">event signage</strong>.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-2 sm:mt-4"
        >
          <Link
            href="#section-about"
            onClick={handleScrollDown}
            className="inline-block px-6 sm:px-8 py-3 sm:py-3.5 border-2 border-white text-white font-oswald text-xs uppercase tracking-widest font-bold hover:border-[#F5B82E] hover:bg-[#F5B82E] hover:text-black transition-all duration-300 transform hover:-translate-y-0.5"
          >
            OUR SERVICES
          </Link>
        </motion.div>
      </div>

      {/* Bouncing Scroll Down Chevron */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-6 sm:bottom-8 z-10 text-white/80 hover:text-[#F5B82E] transition-colors cursor-pointer"
      >
        <Link
          href="#section-about"
          onClick={handleScrollDown}
          aria-label="Scroll to About section"
        >
          <ChevronDown size={26} className="sm:w-7 sm:h-7" />
        </Link>
      </motion.div>
    </section>
  );
}
