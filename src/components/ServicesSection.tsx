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
import SectionTitle from "./SectionTitle";
import ProcessLoop from "./ProcessLoop";
import { Search, Hammer, ShieldCheck } from "lucide-react";

const serviceColumns = [
  {
    title: "DEFINE & DESIGN",
    icon: <Search size={28} className="text-[#F5B82E]" />,
    description:
      "We employ a consultation approach at the beginning of each project to understand potential challenges, treat brand design personality as top priority, and define clear project goals.",
  },
  {
    title: "TRANSLATE & PRODUCE",
    icon: <Hammer size={28} className="text-[#F5B82E]" />,
    description:
      "We ensure designs are produceable with regard to materials, structural integrity, and cost. Manufactured in-house using state-of-the-art UV, solvent, and screen printing equipment.",
  },
  {
    title: "INSTALL & MONITOR",
    icon: <ShieldCheck size={28} className="text-[#F5B82E]" />,
    description:
      "Our in-house installation teams handle transit, delivery, and setup. We provide ongoing operations and maintenance infrastructure to monitor and protect your brand asset investment.",
  },
];

export default function ServicesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const rawY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const y = useSpring(rawY, { damping: 25, stiffness: 120 });

  return (
    <section
      ref={sectionRef}
      id="section-services"
      className="relative w-full py-28 overflow-hidden bg-[#121417] text-white"
    >
      {/* Background Image with Dark Overlay */}
      <motion.div
        style={{ y: prefersReducedMotion ? "0%" : y }}
        className="absolute inset-0 z-0 h-[125%] -top-[12%]"
      >
        <Image
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=80"
          alt="Services Parallax Background"
          fill
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/85" />
      </motion.div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="HOW WE DO IT — 8-STAGE EXECUTION LOOP"
          theme="dark"
          subtitleReact={
            <span>
              How we do it @ <strong className="font-semibold text-white">Signage Group</strong> — From initial site audit to 24/7 illumination audits & asset care.
            </span>
          }
        />

        {/* Interactive 8-Circle Closed Process Loop */}
        <div className="mt-12 mb-16">
          <ProcessLoop />
        </div>

        {/* 3 Executive Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-14 pt-12 border-t border-white/10">
          {serviceColumns.map((col, index) => (
            <motion.div
              key={col.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="flex flex-col items-center text-center group"
            >
              {/* Dark Square Icon Tile with right-side SVG notch */}
              <div className="relative w-20 h-20 bg-[#16181B] border border-white/10 flex items-center justify-center mb-6 transition-all duration-300 group-hover:border-[#F5B82E] group-hover:bg-[#1a1d21]">
                {col.icon}
                <div className="absolute -right-2.5 top-1/2 -translate-y-1/2 w-0 h-0 border-y-8 border-y-transparent border-l-8 border-l-[#16181B] group-hover:border-l-[#1a1d21]" />
              </div>

              {/* Title */}
              <h3 className="font-oswald font-bold text-xl uppercase tracking-wider text-[#F5B82E] mb-4">
                {col.title}
              </h3>

              {/* Paragraph */}
              <p className="font-roboto text-sm font-light text-gray-300 leading-relaxed max-w-xs">
                {col.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
