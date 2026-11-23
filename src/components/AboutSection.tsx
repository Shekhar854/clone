"use client";

import { motion } from "motion/react";
import SectionTitle from "./SectionTitle";

const services = [
  {
    title: "WAYFINDING & HI-LEVEL SIGNS",
    description:
      "Signs for all of your project needs including directional Wayfinding, Architectural & Hi-Level Signs.",
    icon: (
      <svg
        className="w-10 h-10 stroke-[#121417] fill-none stroke-[1.5]"
        viewBox="0 0 48 48"
      >
        <path d="M8 12 H28 L36 20 L28 28 H8 Z" />
        <line x1="8" y1="12" x2="8" y2="40" />
      </svg>
    ),
  },
  {
    title: "SPORTS & EVENT BRANDING",
    description:
      "End to end solution for venue Look & Feel, Event Wayfinding signage, dugout wraps, and tier decoration.",
    icon: (
      <svg
        className="w-10 h-10 stroke-[#121417] fill-none stroke-[1.5]"
        viewBox="0 0 48 48"
      >
        <circle cx="24" cy="24" r="16" />
        <path d="M12 24 C12 16, 36 16, 36 24 C36 32, 12 32, 12 24" />
        <line x1="24" y1="8" x2="24" y2="40" />
      </svg>
    ),
  },
  {
    title: "RETAIL & POS SOLUTIONS",
    description:
      "Stand out from competition and catch more eyeballs resulting in increased sales with our retail solutions.",
    icon: (
      <svg
        className="w-10 h-10 stroke-[#121417] fill-none stroke-[1.5]"
        viewBox="0 0 48 48"
      >
        <rect x="8" y="14" width="32" height="26" rx="2" />
        <path d="M16 14 V10 C16 6, 32 6, 32 10 V14" />
        <line x1="18" y1="24" x2="30" y2="24" />
      </svg>
    ),
  },
  {
    title: "OOH OUTDOOR MEDIA",
    description:
      "High impact static and dynamic custom OOH projects, unipoles, hoardings, and bus shelters to make you stand out.",
    icon: (
      <svg
        className="w-10 h-10 stroke-[#121417] fill-none stroke-[1.5]"
        viewBox="0 0 48 48"
      >
        <rect x="6" y="8" width="36" height="22" rx="1" />
        <line x1="24" y1="30" x2="24" y2="42" />
        <line x1="16" y1="42" x2="32" y2="42" />
      </svg>
    ),
  },
  {
    title: "FLEET GRAPHICS & WRAPS",
    description:
      "Transform any vehicle into a creative statement with our team's proven expertise, tools, media and wrap environment.",
    icon: (
      <svg
        className="w-10 h-10 stroke-[#121417] fill-none stroke-[1.5]"
        viewBox="0 0 48 48"
      >
        <rect x="6" y="18" width="28" height="14" rx="2" />
        <path d="M34 22 L42 22 L42 32 H34 Z" />
        <circle cx="14" cy="34" r="4" />
        <circle cx="34" cy="34" r="4" />
      </svg>
    ),
  },
  {
    title: "LARGE FORMAT PRINTING",
    description:
      "Inkjet, Latex, UV, Eco Solvent, Solvent, Sublimation, Screen prints on media in roll form or flat surfaces.",
    icon: (
      <svg
        className="w-10 h-10 stroke-[#121417] fill-none stroke-[1.5]"
        viewBox="0 0 48 48"
      >
        <rect x="10" y="8" width="28" height="12" rx="1" />
        <rect x="6" y="20" width="36" height="14" rx="1" />
        <path d="M12 34 V42 H36 V34" />
      </svg>
    ),
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export default function AboutSection() {
  return (
    <section id="section-about" className="py-28 bg-white text-[#121417]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="ABOUT SIGNAGE GROUP"
          theme="light"
          subtitleReact={
            <span>
              Signage Group is one of the largest sign and visual communication suppliers in India.
              <br />
              <strong className="font-semibold text-black">We manufacture ideas!</strong>
            </span>
          }
        />

        {/* 3x2 Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-14 mt-16"
        >
          {services.map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="flex items-start space-x-5 group"
            >
              <div className="flex-shrink-0 pt-1 transition-transform duration-300 group-hover:scale-110">
                {item.icon}
              </div>
              <div>
                <h3 className="font-oswald font-bold text-lg tracking-wider uppercase mb-2 text-[#121417] group-hover:text-[#F5B82E] transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm font-roboto font-normal text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}







