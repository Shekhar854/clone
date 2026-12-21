"use client";

import { useRef, useState, useEffect } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useInView,
  animate,
  useReducedMotion,
} from "motion/react";
import Image from "next/image";
import Link from "next/link";
import SectionTitle from "./SectionTitle";
import { Clock, Globe, Award } from "lucide-react";

interface CounterItemProps {
  targetNumber: number;
  format: (val: number) => string;
  label: string;
  icon: React.ReactNode;
}

function CounterItem({ targetNumber, format, label, icon }: CounterItemProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [displayValue, setDisplayValue] = useState(format(0));

  useEffect(() => {
    if (isInView) {
      const controls = animate(0, targetNumber, {
        duration: 2.0,
        ease: "easeOut",
        onUpdate(value) {
          setDisplayValue(format(value));
        },
      });
      return () => controls.stop();
    }
  }, [isInView, targetNumber, format]);

  return (
    <div ref={ref} className="flex flex-col items-center text-center p-4">
      {/* Icon */}
      <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white mb-4">
        {icon}
      </div>

      {/* Counter number */}
      <div className="font-oswald font-extrabold text-4xl sm:text-5xl lg:text-6xl text-[#F5B82E] tracking-tight mb-2">
        {displayValue}
      </div>

      {/* Label */}
      <div className="font-oswald text-xs sm:text-sm tracking-widest text-white uppercase">
        {label}
      </div>
    </div>
  );
}

export default function AchievementsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const rawY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const y = useSpring(rawY, { damping: 25, stiffness: 120 });

  const handleScrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById("contact-section");
    if (el) {
      const offset = 70;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-28 overflow-hidden bg-[#121417] text-white"
    >
      {/* Background with Parallax Overlay */}
      <motion.div
        style={{ y: prefersReducedMotion ? "0%" : y }}
        className="absolute inset-0 z-0 h-[125%] -top-[12%]"
      >
        <Image
          src="/projects/DSCN0819.JPG"
          alt="Signage Group International Arena Achievements"
          fill
          sizes="100vw"
          className="object-cover object-center grayscale-[30%] contrast-110"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#121417]/85 via-[#121417]/78 to-[#121417]/88" />
      </motion.div>

      {/* Main Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4">
        <SectionTitle title="OUR ACHIEVEMENTS" theme="dark" />

        {/* 3 Counters Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 my-12">
          {/* 45+ Y */}
          <CounterItem
            targetNumber={25}
            format={(val) => `${Math.floor(val)}+ Y`}
            label="YEARS OF INDUSTRY EXCELLENCE"
            icon={<Clock size={22} />}
          />

          {/* 60.000+ */}
          <CounterItem
            targetNumber={60000}
            format={(val) => `${Math.floor(val).toLocaleString("de-DE")}+`}
            label="PRODUCTS & MEDIA SUPPLIES"
            icon={<Globe size={22} />}
          />

          {/* 500+ */}
          <CounterItem
            targetNumber={500}
            format={(val) => `${Math.floor(val)}+`}
            label="MAJOR EVENTS & BRANDINGS"
            icon={<Award size={22} />}
          />
        </div>

        {/* DROP US A LINE link with top and bottom rules */}
        <div className="mt-16 text-center max-w-xl mx-auto">
          <div className="h-[1px] bg-white/20 w-full mb-6" />
          <Link
            href="#contact-section"
            onClick={handleScrollToContact}
            className="inline-block font-oswald text-sm md:text-base tracking-[0.25em] uppercase text-white hover:text-[#F5B82E] transition-colors duration-200 font-bold py-1"
          >
            DISCUSS YOUR PROJECT SCOPE
          </Link>
          <div className="h-[1px] bg-white/20 w-full mt-6" />
        </div>
      </div>
    </section>
  );
}
