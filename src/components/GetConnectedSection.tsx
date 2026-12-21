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
import {
  TwitterIcon,
  FacebookIcon,
  BehanceIcon,
  InstagramIcon,
} from "./SocialIcons";

const socialPlatforms = [
  {
    name: "Twitter",
    caption: "FOLLOW US ON TWITTER",
    icon: (
      <TwitterIcon
        size={38}
        className="text-white group-hover:text-[#F5B82E] transition-colors"
      />
    ),
    url: "#",
  },
  {
    name: "Facebook",
    caption: "JOIN THE CONVERSATION",
    icon: (
      <FacebookIcon
        size={38}
        className="text-white group-hover:text-[#F5B82E] transition-colors"
      />
    ),
    url: "#",
  },
  {
    name: "Behance",
    caption: "SEE OUR LATEST WORKS",
    icon: (
      <BehanceIcon
        size={38}
        className="text-white group-hover:text-[#F5B82E] transition-colors"
      />
    ),
    url: "#",
  },
  {
    name: "Instagram",
    caption: "LATEST IMAGES",
    icon: (
      <InstagramIcon
        size={38}
        className="text-white group-hover:text-[#F5B82E] transition-colors"
      />
    ),
    url: "#",
  },
];

export default function GetConnectedSection() {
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
      className="relative w-full py-28 overflow-hidden bg-[#121417] text-white"
    >
      {/* Background Image with Dark Overlay */}
      <motion.div
        style={{ y: prefersReducedMotion ? "0%" : y }}
        className="absolute inset-0 z-0 h-[125%] -top-[12%]"
      >
        <Image
          src="/projects/showcase-batch/IMG_6818.JPG"
          alt="Signage Group Interactive Exhibition Showcase"
          fill
          sizes="100vw"
          className="object-cover object-center grayscale-[40%] contrast-110"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#121417]/88 via-[#121417]/82 to-[#121417]/90" />
      </motion.div>

      {/* Main Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="GET CONNECTED"
          theme="dark"
          subtitleReact={
            <span>
              Connect with <strong className="font-semibold text-white">The Signage Group</strong> for your next major event, retail POS, or visual communications project.
            </span>
          }
        />

        {/* 4 Social Blocks */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
          {socialPlatforms.map((plat, index) => (
            <motion.a
              key={plat.name}
              href={plat.url}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col items-center text-center group cursor-pointer"
            >
              {/* Hover Circle behind icon */}
              <div className="relative w-28 h-28 rounded-full flex items-center justify-center mb-6">
                <div className="absolute inset-0 rounded-full bg-white/10 opacity-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300" />
                <div className="relative z-10">{plat.icon}</div>
              </div>

              {/* Yellow Name */}
              <h3 className="font-oswald font-bold text-2xl uppercase tracking-wider text-[#F5B82E] mb-2 group-hover:scale-105 transition-transform duration-300">
                {plat.name}
              </h3>

              {/* Uppercase Caption */}
              <p className="font-roboto text-xs font-semibold text-gray-300 tracking-widest uppercase">
                {plat.caption}
              </p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
