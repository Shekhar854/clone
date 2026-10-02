"use client";

import { motion } from "motion/react";
import Image from "next/image";
import SectionTitle from "./SectionTitle";
import { TwitterIcon, LinkedinIcon, DribbbleIcon } from "./SocialIcons";

const teamMembers = [
  {
    name: "RAJIV SHARMA",
    roleFirst: "Managing /",
    roleSecond: "Director",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
    socials: [
      { name: "Twitter", icon: <TwitterIcon size={18} /> },
      { name: "LinkedIn", icon: <LinkedinIcon size={18} /> },
      { name: "Dribbble", icon: <DribbbleIcon size={18} /> },
    ],
  },
  {
    name: "ANIL KAPOOR",
    roleFirst: "Head of /",
    roleSecond: "Operations",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80",
    socials: [
      { name: "Twitter", icon: <TwitterIcon size={18} /> },
      { name: "LinkedIn", icon: <LinkedinIcon size={18} /> },
      { name: "Dribbble", icon: <DribbbleIcon size={18} /> },
    ],
  },
  {
    name: "VIKRAM SINGH",
    roleFirst: "Lead /",
    roleSecond: "Event Specialist",
    image:
      "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=800&q=80",
    socials: [
      { name: "Twitter", icon: <TwitterIcon size={18} /> },
      { name: "LinkedIn", icon: <LinkedinIcon size={18} /> },
      { name: "Dribbble", icon: <DribbbleIcon size={18} /> },
    ],
  },
  {
    name: "MEERA GUPTA",
    roleFirst: "Production /",
    roleSecond: "Design Head",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
    socials: [
      { name: "Twitter", icon: <TwitterIcon size={18} /> },
      { name: "LinkedIn", icon: <LinkedinIcon size={18} /> },
      { name: "Dribbble", icon: <DribbbleIcon size={18} /> },
    ],
  },
];

export default function TeamSection() {
  return (
    <section id="section-team" className="py-28 bg-white text-[#121417]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="SIGNAGE GROUP CREW"
          theme="light"
          subtitleReact={
            <span>
              We believe in a diverse team of professionals to bring{" "}
              <strong className="font-semibold text-black">design excellence</strong>,{" "}
              <strong className="font-semibold text-black">engineering precision</strong>, and{" "}
              <strong className="font-semibold text-black">timely execution</strong> to every project.
            </span>
          }
        />

        {/* 4 Square Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative group aspect-square overflow-hidden bg-gray-100 shadow-sm"
            >
              {/* Portrait Image */}
              <Image
                src={member.image}
                alt={member.name}
                fill
                className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />

              {/* Hover Dark Overlay */}
              <div className="absolute inset-0 bg-[#121417]/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-6 text-center text-white">
                <h4 className="font-oswald font-bold text-2xl uppercase tracking-wider mb-1 text-[#F5B82E]">
                  {member.name}
                </h4>

                <p className="font-roboto text-sm text-gray-300 mb-6">
                  {member.roleFirst}{" "}
                  <strong className="font-semibold text-white">
                    {member.roleSecond}
                  </strong>
                </p>

                {/* Social Icons */}
                <div className="flex items-center space-x-3">
                  {member.socials.map((soc, sIdx) => (
                    <a
                      key={sIdx}
                      href="#"
                      className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-[#F5B82E] hover:border-[#F5B82E] hover:text-black transition-colors duration-200"
                      aria-label={`${member.name}'s ${soc.name}`}
                    >
                      {soc.icon}
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
