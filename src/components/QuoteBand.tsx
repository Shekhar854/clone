"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from "motion/react";
import Image from "next/image";

export default function QuoteBand() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const rawY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const y = useSpring(rawY, { damping: 25, stiffness: 120 });

  return (
    <section
      ref={containerRef}
      className="relative w-full py-32 overflow-hidden bg-[#121417] text-white flex items-center justify-center"
    >
      {/* Parallax Background */}
      <motion.div
        style={{ y: prefersReducedMotion ? "0%" : y }}
        className="absolute inset-0 z-0 h-[130%] -top-[15%]"
      >
        <Image
          src="/projects/glimpse/glimpse_p1_2.jpg"
          alt="Signage Group Grandstand Facade Engineering"
          fill
          sizes="100vw"
          className="object-cover object-center grayscale-[35%] contrast-110"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#121417]/82 via-[#121417]/75 to-[#121417]/85" />
      </motion.div>

      {/* Quote Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
          className="font-oswald font-bold uppercase text-2xl sm:text-4xl md:text-5xl tracking-wide leading-tight mb-6"
        >
          PASSION LEADS TO DESIGN, DESIGN LEADS TO PERFORMANCE, PERFORMANCE LEADS
          TO <span className="text-[#F5B82E]">SUCCESS!</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="font-roboto font-normal text-xs md:text-sm tracking-widest text-gray-300 uppercase"
        >
          THE SIGNAGE GROUP — GIVING LIFE TO IDEAS
        </motion.p>
      </div>
    </section>
  );
}
