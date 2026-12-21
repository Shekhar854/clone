"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";
import SectionTitle from "./SectionTitle";
import { Search, ChevronLeft, ChevronRight, X, MapPin } from "lucide-react";

type FilterType =
  | "ALL"
  | "SPORTS ARENA & EVENTS"
  | "ARCHITECTURAL & WAYFINDING"
  | "TRAFFIC & HIGHWAY SIGNAGE"
  | "VEHICLE & TRANSIT FLEET";

interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<FilterType, "ALL">;
  subtitle: string;
  image: string;
  location: string;
  description: string;
}

const portfolioItems: PortfolioItem[] = [
  {
    id: "arab-games-arena",
    title: "ARAB GAMES INDOOR ARENA",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Broad Panoramic Floor Branding & Venue Graphics",
    image: "/projects/DSCN0819.JPG",
    location: "International Multi-Sport Arena",
    description:
      "Complete indoor arena look & feel including court perimeter wraps, overhead tier branding, and broadcast-ready venue graphics.",
  },
  {
    id: "arab-games-court",
    title: "FULL-COURT ARENA PERIMETER LED",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Perimeter Boards & Tier Banner Dressing",
    image: "/projects/DSCN0826.JPG",
    location: "Arab Games Indoor Stadium",
    description:
      "Full-court broadcast perspective showcasing synchronized perimeter signage, tier banners, and spectator zone dressing.",
  },
  {
    id: "arab-games-entrance",
    title: "BROADCAST ENTRANCE & VENUE LOOK",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Ceremonial Portals & Event Graphics",
    image: "/projects/DSCN0839.JPG",
    location: "Arab Games Main Concourse",
    description:
      "High-visibility broadcast entrance graphics and modular structural framing engineered for rapid multi-venue deployment.",
  },
  {
    id: "tata-prima-t1",
    title: "TATA PRIMA T1 TRUCK RACING",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Motorsport Trackside & Pit Lane Branding",
    image: "/projects/BL11_TATA_1837362f.jpg",
    location: "Buddh International Circuit",
    description:
      "Dynamic high-energy motorsport trackside signage, bridge banners, and championship paddock branding.",
  },
  {
    id: "jk-tyre-racing",
    title: "JK TYRE NATIONAL RACING",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Victory Podium & Trackside Branding",
    image: "/projects/IMG_20131201_065452.jpg",
    location: "National Motorsport Circuit",
    description:
      "Precision-fabricated victory podium backdrop, sponsor branding boards, and pit-lane visual systems.",
  },
  {
    id: "fih-hockey-wc",
    title: "FIH HOCKEY WORLD CUP",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Illuminated Scoreboards, Welcome Portals & Tier Branding",
    image: "/projects/Sports_Hockey_WC.jpg",
    location: "Major Dhyan Chand National Stadium, New Delhi",
    description:
      "Complete stadium look & feel featuring illuminated scoreboards, spectator welcome portals, and tier perimeter branding for Hero Honda, SAIL, and ABN AMRO.",
  },
  {
    id: "cwg-2010-pitch",
    title: "DELHI 2010 XIX COMMONWEALTH GAMES",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Stadium Pitch Perimeter, Airport Green Channel & City Wraps",
    image: "/projects/SDC11952.JPG",
    location: "New Delhi (Stadiums, Airport & Nizamuddin Station)",
    description:
      "Multi-venue execution across Delhi 2010 Commonwealth Games: field-of-play perimeter boards, Delhi Tourism bus wraps, Airport Green Channel floor graphics, and Nizamuddin Railway Station murals.",
  },
  {
    id: "nba-basketball-school",
    title: "NBA BASKETBALL SCHOOL INDIA",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Branded Court & Event Backdrop",
    image: "/projects/NBA-Basketball-IOT-School.jpg",
    location: "India On Track Sports Complex",
    description:
      "Grassroots & school sports program branding for NBA Basketball School India On Track with custom court & backdrop graphics.",
  },
  {
    id: "f1-wayfinding-totems",
    title: "BUDDH INTERNATIONAL CIRCUIT TOTEMS",
    category: "ARCHITECTURAL & WAYFINDING",
    subtitle: "High-Spec Outdoor Architectural Wayfinding Totems",
    image: "/projects/IMG-20111103-00076.jpg",
    location: "Formula 1 Indian GP Track",
    description:
      "Premium outdoor architectural wayfinding totem structures installed at Buddh International Circuit for the Formula 1 Indian Grand Prix.",
  },
  {
    id: "concourse-totems",
    title: "MULTI-LINGUAL STADIUM TOTEMS",
    category: "ARCHITECTURAL & WAYFINDING",
    subtitle: "Interior Concourse Directional Totems (Gate 4 & 5)",
    image: "/projects/DSCN0845.JPG",
    location: "Stadium Concourse Plaza",
    description:
      "Clean multi-lingual architectural directional totems ('You are the Star', Gate 4 & 5) engineered for high-volume pedestrian flow.",
  },
  {
    id: "yamuna-exit-3",
    title: "YAMUNA EXPRESSWAY EXIT-3 GANTRY",
    category: "TRAFFIC & HIGHWAY SIGNAGE",
    subtitle: "Overhead Highway Directional Gantry (Bulandshahr / Jewar)",
    image: "/projects/IMG_20140528_145056.jpg",
    location: "Yamuna Expressway",
    description:
      "Engineering-grade retro-reflective overhead highway gantry directional signage fabricated to IRC & MoRTH standards.",
  },
  {
    id: "yamuna-multi-lane",
    title: "MULTI-LANE EXPRESSWAY GANTRY",
    category: "TRAFFIC & HIGHWAY SIGNAGE",
    subtitle: "Full-Span Structural Highway Gantry",
    image: "/projects/IMG_20140528_145032.jpg",
    location: "Yamuna Expressway Corridor",
    description:
      "Heavy structural steel gantry spanning multi-lane expressway carriageways with microprismatic reflective sheeting.",
  },
  {
    id: "yamuna-distance-board",
    title: "DISTANCE & EXIT GANTRY BOARD",
    category: "TRAFFIC & HIGHWAY SIGNAGE",
    subtitle: "Highway Public Facility Exit Guide Sign",
    image: "/projects/IMG_20140528_145018.jpg",
    location: "Yamuna Expressway",
    description:
      "High-contrast nighttime legibility distance and exit notification gantry boards installed across active highway lanes.",
  },
  {
    id: "jewar-toll-plaza",
    title: "JEWAR TOLL PLAZA BRANDING",
    category: "TRAFFIC & HIGHWAY SIGNAGE",
    subtitle: "Jaypee Infratech Expressway Entry Signage",
    image: "/projects/100_3163.JPG",
    location: "Jewar Toll Plaza",
    description:
      "Turnkey toll plaza canopy branding, lane indicator signs, and expressway entry fascia structures.",
  },
  {
    id: "fop-structural-mounting",
    title: "HIGHWAY BILLBOARD MOUNTING",
    category: "TRAFFIC & HIGHWAY SIGNAGE",
    subtitle: "Heavy Structural Mounting & Crane Rigging",
    image: "/projects/FOP-Mounting-Pics.JPG",
    location: "National Highway Network",
    description:
      "Daylight structural erection and certified crane rigging for large-scale highway billboards and overhead gantry frameworks.",
  },
  {
    id: "ipl-rcb-stadium",
    title: "IPL RCB STADIUM BRANDING",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Full-Tier Stadium Canopy & Perimeter Dressing",
    image: "/projects/ipl-rcb-stadium.jpg",
    location: "M. Chinnaswamy Stadium, Bengaluru",
    description:
      "Massive Royal Challengers Bangalore canopy banners, upper & lower tier wraps, and IPL perimeter signage.",
  },
  {
    id: "ipl-cricket-match",
    title: "IPL TWENTY20 CRICKET VENUE",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Stumps, Tri-Vision Boards, Dugouts & Cheer Sticks",
    image: "/projects/ipl-cricket-stadium.jpg",
    location: "IPL Host Stadiums Across India",
    description:
      "Complete cricket tournament branding including stump wraps, signature bats, tri-vision boards, player dugouts, and perimeter signage.",
  },
  {
    id: "hockey-wc-portal",
    title: "HOCKEY WORLD CUP WELCOME PORTAL",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Hero Honda FIH World Cup Entry Arch & Branding",
    image: "/projects/hockey-wc-portal.jpg",
    location: "Major Dhyan Chand National Stadium",
    description:
      "Custom entrance welcome portal and security corridor branding for the Hero Honda FIH Hockey World Cup.",
  },
  {
    id: "hockey-wc-pitch",
    title: "HOCKEY WORLD CUP PITCH PERIMETER",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Broadcast Camera Platform & Sponsor Perimeter Boards",
    image: "/projects/hockey-wc-pitch.jpg",
    location: "Major Dhyan Chand National Stadium",
    description:
      "Field-of-play perimeter sponsor boards for SAIL, Hero Honda, and Sign-Age India Pvt. Ltd. at the Hockey World Cup.",
  },
  {
    id: "golf-johnnie-walker",
    title: "JOHNNIE WALKER CLASSIC GOLF",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Tee Box Backdrops & Course Branding",
    image: "/projects/golf-johnnie-walker.jpg",
    location: "DLF Golf & Country Club",
    description:
      "Premium tee-box branding, Rolex clock surrounds, and championship course signage for Johnnie Walker Classic.",
  },
  {
    id: "golf-johnnie-walker-leaderboard",
    title: "JOHNNIE WALKER LEADERBOARD",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Custom Fabricated Tournament Scoreboard",
    image: "/projects/golf-johnnie-walker-leaderboard.jpg",
    location: "Championship Golf Course",
    description:
      "Large-format outdoor structural leaderboard engineered for live scoring and broadcast visibility.",
  },
  {
    id: "bilt-golf-skins",
    title: "BILT SKINS GOLF TOURNAMENT",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Course Perimeter Boards & Hospitality Signage",
    image: "/projects/bilt-golf-skins.jpg",
    location: "Golf Course Greens",
    description:
      "Clean weather-resistant course perimeter signage, sponsor boards, and hospitality zone umbrellas.",
  },
  {
    id: "bilt-golf-ball",
    title: "BILT GIANT 3D GOLF SCULPTURE",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "3D Fiberglass Brand Installation",
    image: "/projects/bilt-golf-ball.jpg",
    location: "Bilt Golf Championship",
    description:
      "Custom 3D oversized branded golf ball installation serving as an iconic photo point and sponsor landmark.",
  },
  {
    id: "kick-off-goa-backdrop",
    title: "KICK-OFF GOA MEDIA BACKDROP",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Airtel, IMG & Manchester United Soccer Schools",
    image: "/projects/kick-off-goa-backdrop.jpg",
    location: "Goa Football Stadium",
    description:
      "Press conference step-and-repeat wall, player cutouts, and stadium perimeter branding for Kick-Off Goa.",
  },
  {
    id: "maggi-minithon-arch",
    title: "MAGGI MINITHON FINISH ARCH",
    category: "SPORTS ARENA & EVENTS",
    subtitle: "Inflatable Finish Line Arch & Event Branding",
    image: "/projects/maggi-minithon-arch.jpg",
    location: "Pan-India School Marathon",
    description:
      "Turnkey marathon start/finish inflatable arches, stage backdrops, and promotional event signage for Nestlé India.",
  },
  {
    id: "cwg-airport-green-channel",
    title: "CWG 2010 AIRPORT GREEN CHANNEL",
    category: "ARCHITECTURAL & WAYFINDING",
    subtitle: "Custom Terminal Directional & Floor Graphics",
    image: "/projects/cwg-airport-green-channel.jpg",
    location: "Indira Gandhi International Airport, New Delhi",
    description:
      "Illuminated terminal overhead signage and anti-skid floor mascot graphics welcoming CWG 2010 athletes and delegates.",
  },
  {
    id: "cwg-nizamuddin-station",
    title: "CWG 2010 NIZAMUDDIN STATION",
    category: "ARCHITECTURAL & WAYFINDING",
    subtitle: "Transit Concourse Wall Murals & Facade Dressing",
    image: "/projects/cwg-nizamuddin-station.jpg",
    location: "Hazrat Nizamuddin Railway Station, New Delhi",
    description:
      "Large-scale architectural wall murals and transit concourse branding for Delhi 2010 Commonwealth Games.",
  },
  {
    id: "cwg-bus-wrap",
    title: "CWG 2010 DELHI TOURISM BUS WRAP",
    category: "VEHICLE & TRANSIT FLEET",
    subtitle: "Full-Body Cast Vinyl Transit Fleet Livery",
    image: "/projects/cwg-bus-wrap.jpg",
    location: "Delhi NCR Transit Network",
    description:
      "Vibrant full-body transit bus wrap featuring Delhi Tourism & CWG 2010 'Come Out and Play' mascot graphics.",
  },
];

const filterCategories: FilterType[] = [
  "ALL",
  "SPORTS ARENA & EVENTS",
  "ARCHITECTURAL & WAYFINDING",
  "TRAFFIC & HIGHWAY SIGNAGE",
  "VEHICLE & TRANSIT FLEET",
];

export default function WorkSection() {
  const [activeFilter, setActiveFilter] = useState<FilterType>("ALL");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = portfolioItems.filter(
    (item) => activeFilter === "ALL" || item.category === activeFilter
  );

  const activeLightboxItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] || null : null;

  const handlePrevLightbox = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex(
      (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
    );
  };

  const handleNextLightbox = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
  };

  return (
    <section id="section-work" className="py-28 bg-white text-[#121417]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="OUR PROJECT GALLERY"
          theme="light"
          subtitleReact={
            <span>
              Explore real stadium arenas, motorsport circuits, concourse wayfinding, and expressway gantries executed by{" "}
              <strong className="font-semibold text-black">The Signage Group</strong>.
            </span>
          }
        />

        {/* Filter Navigation Bar */}
        <div className="flex flex-wrap justify-center items-center gap-2 md:gap-5 mb-12 font-oswald text-xs md:text-sm tracking-wider uppercase font-semibold">
          {filterCategories.map((cat) => {
            const isActive = activeFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveFilter(cat);
                  setLightboxIndex(null);
                }}
                className={`relative px-3.5 py-2 rounded-full transition-colors duration-200 cursor-pointer ${
                  isActive
                    ? "bg-[#121417] text-[#F5B82E]"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-black"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Portfolio Gallery Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ scale: 0.92, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.92, opacity: 0 }}
                transition={{ duration: 0.25 }}
                onClick={() => setLightboxIndex(idx)}
                className="relative group aspect-[4/3] rounded-2xl overflow-hidden bg-gray-100 cursor-pointer shadow-sm border border-gray-200/80"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#121417]/95 via-[#121417]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-5 text-white">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-block px-2.5 py-1 rounded-full bg-[#F5B82E] text-black font-oswald text-[10px] uppercase font-bold tracking-widest">
                      {item.category}
                    </span>
                    <div className="w-8 h-8 rounded-full bg-white/15 backdrop-blur-sm border border-white/30 flex items-center justify-center text-white">
                      <Search size={14} />
                    </div>
                  </div>

                  <div>
                    <h4 className="font-oswald font-bold text-lg uppercase tracking-wider text-[#F5B82E] leading-tight">
                      {item.title}
                    </h4>
                    <p className="font-roboto text-xs text-gray-200 mt-1 line-clamp-2">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Full-Screen Lightbox Modal with Descriptive Caption & Prev/Next */}
      <AnimatePresence>
        {activeLightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            onClick={() => setLightboxIndex(null)}
          >
            <motion.div
              initial={{ scale: 0.94 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.94 }}
              className="relative max-w-5xl w-full bg-[#16191F] rounded-2xl border border-white/15 overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="absolute top-3 right-3 z-20 p-2 bg-black/60 hover:bg-[#F5B82E] text-white hover:text-black rounded-full transition-colors cursor-pointer"
              >
                <X size={22} />
              </button>

              {/* Image Viewport */}
              <div className="relative w-full h-[55vh] sm:h-[65vh] bg-black">
                <Image
                  src={activeLightboxItem.image}
                  alt={activeLightboxItem.title}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />

                {/* Prev / Next Arrows */}
                <button
                  type="button"
                  onClick={handlePrevLightbox}
                  aria-label="Previous project photo"
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 hover:bg-[#F5B82E] text-white hover:text-black border border-white/20 transition-colors cursor-pointer"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  type="button"
                  onClick={handleNextLightbox}
                  aria-label="Next project photo"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 hover:bg-[#F5B82E] text-white hover:text-black border border-white/20 transition-colors cursor-pointer"
                >
                  <ChevronRight size={20} />
                </button>
              </div>

              {/* Descriptive Caption Footer */}
              <div className="p-5 sm:p-6 border-t border-white/10 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#F5B82E] text-black font-oswald text-[10px] uppercase font-bold tracking-widest">
                      {activeLightboxItem.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-roboto text-gray-400">
                      <MapPin size={12} className="text-[#F5B82E]" />
                      {activeLightboxItem.location}
                    </span>
                  </div>
                  <h3 className="font-oswald text-xl sm:text-2xl font-bold uppercase tracking-wide text-white">
                    {activeLightboxItem.title}
                  </h3>
                  <p className="font-roboto text-xs sm:text-sm text-gray-300 mt-1">
                    {activeLightboxItem.description}
                  </p>
                </div>

                <div className="font-oswald text-xs text-gray-400 uppercase tracking-widest flex-shrink-0">
                  {(lightboxIndex ?? 0) + 1} / {filteredItems.length}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
