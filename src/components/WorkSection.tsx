"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";
import SectionTitle from "./SectionTitle";
import { Search, Plus, Play, ExternalLink, X } from "lucide-react";

type FilterType = "ALL" | "SLIDE UP" | "SEPERATE PAGE" | "LIGHT BOX" | "VIDEO";

interface PortfolioItem {
  id: string;
  title: string;
  category: "SLIDE UP" | "SEPERATE PAGE" | "LIGHT BOX" | "VIDEO";
  subtitle: string;
  image: string;
  description?: string;
  client?: string;
  year?: string;
  videoUrl?: string;
}

const portfolioItems: PortfolioItem[] = [
  {
    id: "1",
    title: "IPL TWENTY20 STADIUM BRANDING",
    category: "SLIDE UP",
    subtitle: "Venue Look & Feel, Player Dugouts, Perimeter Boards",
    image:
      "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=800&q=80",
    description:
      "Complete venue decoration and event look & feel for IPL Twenty20. Included tier decoration, player dugouts, stump wraps, tri-vision branding, and 4's & 6's cheer sticks.",
    client: "BCCI / IPL Committee",
    year: "Sports Event",
  },
  {
    id: "2",
    title: "DELHI 2010 COMMONWEALTH GAMES",
    category: "LIGHT BOX",
    subtitle: "XIX Commonwealth Games Event Signage",
    image:
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "3",
    title: "ICC CHAMPIONS TROPHY BRANDING",
    category: "VIDEO",
    subtitle: "International Cricket Tournament Look & Feel",
    image:
      "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1",
  },
  {
    id: "4",
    title: "VODAFONE & PETROLEUM OOH",
    category: "SEPERATE PAGE",
    subtitle: "High Impact Static & Dynamic Outdoor Media",
    image:
      "https://images.unsplash.com/photo-1542744094-3a317272018a?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "5",
    title: "MARUTI SUZUKI SHOWROOM RETAIL",
    category: "SLIDE UP",
    subtitle: "Pan-India Retail POS & Slat Walls",
    image:
      "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=800&q=80",
    description:
      "Turnkey showroom concept and retail POS installation across institutional & commercial sites. Custom M.S./S.S. slotted channels, false ceilings, and illuminated signage.",
    client: "Maruti Suzuki India",
    year: "Retail & POS",
  },
  {
    id: "6",
    title: "SPECIAL OLYMPICS VENUE SIGNAGE",
    category: "LIGHT BOX",
    subtitle: "Wayfinding & Institutional Venue Branding",
    image:
      "https://images.unsplash.com/photo-1517649763962-0c623266010b?auto=format&fit=crop&w=800&q=80",
  },
];

const filterCategories: FilterType[] = [
  "ALL",
  "SLIDE UP",
  "SEPERATE PAGE",
  "LIGHT BOX",
  "VIDEO",
];

export default function WorkSection() {
  const [activeFilter, setActiveFilter] = useState<FilterType>("ALL");
  const [activeSlideUpItem, setActiveSlideUpItem] = useState<PortfolioItem | null>(null);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [videoModalUrl, setVideoModalUrl] = useState<string | null>(null);

  const filteredItems = portfolioItems.filter(
    (item) => activeFilter === "ALL" || item.category === activeFilter
  );

  const handleItemClick = (item: PortfolioItem) => {
    if (item.category === "SLIDE UP") {
      setActiveSlideUpItem(activeSlideUpItem?.id === item.id ? null : item);
    } else if (item.category === "LIGHT BOX") {
      setLightboxImage(item.image);
    } else if (item.category === "VIDEO") {
      setVideoModalUrl(item.videoUrl || "https://www.youtube.com/embed/dQw4w9WgXcQ");
    } else if (item.category === "SEPERATE PAGE") {
      window.open("http://www.signagegroup.com", "_blank");
    }
  };

  return (
    <section id="section-work" className="py-28 bg-white text-[#121417]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="OUR FEATURED PROJECTS"
          theme="light"
          subtitleReact={
            <span>
              Explore selected event signages, stadium brandings, and retail installations executed by <strong className="font-semibold text-black">The Signage Group</strong>.
            </span>
          }
        />

        {/* Filter Navigation Bar */}
        <div className="flex flex-wrap justify-center items-center gap-2 md:gap-6 mb-12 font-oswald text-xs md:text-sm tracking-wider uppercase font-semibold">
          {filterCategories.map((cat) => {
            const isActive = activeFilter === cat;
            return (
              <button
                key={cat}
                onClick={() => {
                  setActiveFilter(cat);
                  setActiveSlideUpItem(null);
                }}
                className={`relative px-3 py-1.5 transition-colors duration-200 ${
                  isActive ? "text-[#F5B82E]" : "text-gray-600 hover:text-black"
                }`}
              >
                {cat}
                {isActive && (
                  <motion.div
                    layoutId="activeFilterIndicator"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#F5B82E]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Inline Slide Up Detail Panel */}
        <AnimatePresence>
          {activeSlideUpItem && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="overflow-hidden mb-12 bg-[#121417] text-white p-6 sm:p-10 rounded-none shadow-xl border-l-4 border-[#F5B82E]"
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <span className="font-oswald text-xs tracking-widest text-[#F5B82E] uppercase">
                    FEATURED CASE STUDY
                  </span>
                  <h3 className="font-oswald font-bold text-2xl md:text-3xl uppercase tracking-wide mt-1">
                    {activeSlideUpItem.title}
                  </h3>
                </div>
                <button
                  onClick={() => setActiveSlideUpItem(null)}
                  className="p-2 text-gray-400 hover:text-[#F5B82E] transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="relative h-64 md:h-80 w-full">
                  <Image
                    src={activeSlideUpItem.image}
                    alt={activeSlideUpItem.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col justify-between space-y-4 font-roboto">
                  <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                    {activeSlideUpItem.description}
                  </p>
                  <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-4 text-xs">
                    <div>
                      <span className="text-gray-400 block uppercase font-oswald">CLIENT</span>
                      <span className="text-white font-medium">{activeSlideUpItem.client || "Signage Group Partner"}</span>
                    </div>
                    <div>
                      <span className="text-gray-400 block uppercase font-oswald">SCOPE</span>
                      <span className="text-white font-medium">{activeSlideUpItem.year || "Turnkey Solution"}</span>
                    </div>
                  </div>
                  <div>
                    <button
                      onClick={() => setActiveSlideUpItem(null)}
                      className="inline-block px-6 py-2.5 bg-[#F5B82E] text-black font-oswald text-xs uppercase font-bold tracking-wider hover:bg-white transition-colors"
                    >
                      CLOSE DETAILS
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Portfolio Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.35 }}
                onClick={() => handleItemClick(item)}
                className="relative group aspect-[4/3] overflow-hidden bg-gray-100 cursor-pointer"
              >
                {/* Image */}
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-[#121417]/85 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-6 text-white">
                  <div className="text-right">
                    <span className="inline-block px-2.5 py-1 bg-[#F5B82E] text-black font-oswald text-[10px] uppercase font-bold tracking-widest">
                      {item.category}
                    </span>
                  </div>

                  <div>
                    <h4 className="font-oswald font-bold text-xl uppercase tracking-wider mb-1 text-[#F5B82E]">
                      {item.title}
                    </h4>
                    <p className="font-roboto text-xs text-gray-300">
                      {item.subtitle}
                    </p>
                  </div>

                  {/* Icon Action Badge */}
                  <div className="flex items-center space-x-2">
                    <div className="w-9 h-9 rounded-full border border-white/30 flex items-center justify-center text-white group-hover:border-[#F5B82E] group-hover:text-[#F5B82E] transition-colors">
                      {item.category === "SLIDE UP" && <Plus size={18} />}
                      {item.category === "LIGHT BOX" && <Search size={18} />}
                      {item.category === "VIDEO" && <Play size={18} />}
                      {item.category === "SEPERATE PAGE" && <ExternalLink size={18} />}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setLightboxImage(null)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative max-w-4xl max-h-[90vh] w-full h-full flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={lightboxImage}
                alt="Lightbox View"
                fill
                className="object-contain"
              />
              <button
                onClick={() => setLightboxImage(null)}
                className="absolute top-4 right-4 p-2 bg-black/50 text-white rounded-full hover:text-[#F5B82E]"
              >
                <X size={28} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Video Modal */}
      <AnimatePresence>
        {videoModalUrl && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setVideoModalUrl(null)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative max-w-3xl w-full aspect-video bg-black"
              onClick={(e) => e.stopPropagation()}
            >
              <iframe
                src={videoModalUrl}
                className="w-full h-full"
                allow="autoplay; encrypted-media"
                allowFullScreen
              />
              <button
                onClick={() => setVideoModalUrl(null)}
                className="absolute -top-10 right-0 text-white hover:text-[#F5B82E]"
              >
                <X size={28} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
