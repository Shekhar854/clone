"use client";

import { motion } from "motion/react";

interface SectionTitleProps {
  title: string;
  subtitleReact?: React.ReactNode;
  theme?: "light" | "dark"; // 'light' means dark text on light section background; 'dark' means white text on dark section background
}

export default function SectionTitle({
  title,
  subtitleReact,
  theme = "light",
}: SectionTitleProps) {
  const isDark = theme === "dark";

  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: [0.215, 0.61, 0.355, 1] }}
      className="text-center mb-16 flex flex-col items-center"
    >
      {/* Rectangular Box Title */}
      <div
        className={`box-title mb-6 ${
          isDark
            ? "border-white text-white bg-transparent"
            : "border-[#121417] text-[#121417] bg-transparent"
        }`}
      >
        {title}
      </div>

      {/* Subtitle */}
      {subtitleReact && (
        <div
          className={`max-w-2xl text-base md:text-lg font-roboto font-light leading-relaxed ${
            isDark ? "text-gray-300" : "text-gray-600"
          }`}
        >
          {subtitleReact}
        </div>
      )}
    </motion.div>
  );
}
