"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import { ChevronDown, Volume2, VolumeX } from "lucide-react";

const rotatingHeadlines = [
  { text: "GIVING LIFE TO ", yellow: "IDEAS" },
  { text: "LEADER IN ", yellow: "VISUAL MEDIA" },
  { text: "CREATING EVENT ", yellow: "IMAGE" },
];

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % rotatingHeadlines.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
    }
    setIsMuted(!isMuted);
  };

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
      {/* Background Infinite Loop Video with Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          src="/video.mp4"
          autoPlay
          loop
          muted={isMuted}
          playsInline
          className="w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-black/35 bg-gradient-to-b from-black/50 via-black/30 to-[#121417]/90" />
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

      {/* Audio Toggle Button */}
      <button
        onClick={toggleMute}
        className="absolute bottom-6 right-4 sm:bottom-8 sm:right-8 z-20 p-2.5 sm:p-3 bg-black/60 backdrop-blur-md border border-white/20 rounded-full text-white hover:text-[#F5B82E] hover:border-[#F5B82E] transition-colors"
        aria-label={isMuted ? "Unmute audio" : "Mute audio"}
        title={isMuted ? "Unmute audio" : "Mute audio"}
      >
        {isMuted ? <VolumeX size={18} className="sm:w-5 sm:h-5" /> : <Volume2 size={18} className="sm:w-5 sm:h-5" />}
      </button>

      {/* Bouncing Scroll Down Chevron */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-6 sm:bottom-8 z-10 text-white/70 hover:text-[#F5B82E] transition-colors cursor-pointer"
      >
        <Link href="#section-about" onClick={handleScrollDown}>
          <ChevronDown size={26} className="sm:w-7 sm:h-7" />
        </Link>
      </motion.div>
    </section>
  );
}
