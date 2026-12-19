"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import {
  Factory,
  MapPin,
  Truck,
  Clock,
  ShieldCheck,
  ArrowRight,
  Radio,
} from "lucide-react";

export interface ExecutionHub {
  id: string;
  shortName: string;
  type: string;
  city: string;
  area: string;
  role: string;
  stats: string;
  sla: string;
  coverage: string;
  isHQ?: boolean;
  // Coordinates inside 500x560 SVG viewBox
  x: number;
  y: number;
}

const executionHubs: ExecutionHub[] = [
  {
    id: "delhi-ncr",
    shortName: "Delhi NCR (HQ)",
    type: "Central Mega-Plant & Headquarters",
    city: "Delhi NCR — Greater Noida / Faridabad",
    area: "60,000 Sq. Ft. Plant",
    role: "Central CAD engineering, 5m UV roll-to-roll & flatbed printing, multi-axis CNC routing, cleanroom powder coating, and structural steel fabrication.",
    stats: "150+ Engineers & Master Fabricators",
    sla: "Same-Day Dispatch",
    coverage: "Pan-India Command + North India",
    isHQ: true,
    x: 185,
    y: 148,
  },
  {
    id: "mumbai-pune",
    shortName: "Mumbai & Pune",
    type: "Western Regional Deployment Hub",
    city: "Mumbai & Pune Corridor",
    area: "12,000 Sq. Ft. Hub",
    role: "Serving corporate BFSI headquarters, luxury retail flagships, marine-grade coastal signage, and high-rise facade installations.",
    stats: "30+ Certified Height Riggers & Cranes",
    sla: "24-Hr West Mobilization",
    coverage: "Maharashtra, Gujarat & Goa",
    x: 112,
    y: 325,
  },
  {
    id: "bengaluru-south",
    shortName: "Bengaluru / Hyd / Chennai",
    type: "Southern Tech & Aerospace Hub",
    city: "Bengaluru, Hyderabad & Chennai",
    area: "15,000 Sq. Ft. Facility",
    role: "Specializing in hyperscale IT campuses, SEZ wayfinding systems, international airports, and automated retail rollouts.",
    stats: "40+ Structural Technicians & Fleet",
    sla: "24-Hr South Mobilization",
    coverage: "Karnataka, Telangana, TN & Kerala",
    x: 188,
    y: 425,
  },
  {
    id: "kolkata-east",
    shortName: "Kolkata & East",
    type: "Eastern Infrastructure Hub",
    city: "Kolkata & Bhubaneswar",
    area: "8,500 Sq. Ft. Base",
    role: "Supporting eastern port developments, railway station modernization, highway pylon networks, and multi-state retail chains.",
    stats: "20+ Installation Specialists",
    sla: "48-Hr East & NE Mobilization",
    coverage: "West Bengal, Odisha & North-East",
    x: 340,
    y: 265,
  },
];

// Secondary rapid-response spokes for visual density
const spokeCities = [
  { name: "Chandigarh", x: 170, y: 112 },
  { name: "Jaipur", x: 148, y: 182 },
  { name: "Ahmedabad", x: 96, y: 256 },
  { name: "Lucknow", x: 242, y: 178 },
  { name: "Kochi", x: 162, y: 488 },
  { name: "Guwahati", x: 416, y: 190 },
];

export default function PanIndiaMap() {
  const [activeHubId, setActiveHubId] = useState<string>("delhi-ncr");

  const activeHub =
    executionHubs.find((h) => h.id === activeHubId) || executionHubs[0];
  const hq = executionHubs[0];

  return (
    <div className="rounded-3xl bg-[#16191F] border border-white/10 shadow-2xl overflow-hidden mb-12">
      {/* Top Bar */}
      <div className="px-6 sm:px-8 py-4 border-b border-white/10 bg-[#1B1F27] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#F5B82E] animate-pulse" />
          <span className="font-oswald text-xs sm:text-sm uppercase tracking-widest text-white font-bold">
            Interactive Pan-India Execution Network
          </span>
          <span className="hidden sm:inline-block text-[10px] font-roboto px-2.5 py-0.5 rounded-full bg-white/10 text-gray-300">
            1 Mega-Plant + 3 Regional Hubs • 28 States Coverage
          </span>
        </div>

        <span className="text-[11px] font-roboto text-[#F5B82E] flex items-center gap-1.5">
          <Radio size={12} />
          <span>Click or hover any hub pin</span>
        </span>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* LEFT: Interactive India SVG Map */}
        <div className="lg:col-span-7 relative p-6 sm:p-8 bg-[#12151A] border-b lg:border-b-0 lg:border-r border-white/10 flex items-center justify-center overflow-hidden min-h-[430px]">
          {/* Subtle Engineering Dot Matrix */}
          <div className="absolute inset-0 bg-[radial-gradient(#F5B82E_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.07] pointer-events-none" />

          <div className="relative w-full max-w-[460px] aspect-[500/560]">
            <svg
              viewBox="0 0 500 560"
              className="w-full h-full overflow-visible select-none"
              role="img"
              aria-label="Pan-India Execution Map showing Delhi NCR 60,000 sq.ft plant and regional installation hubs"
            >
              <defs>
                <radialGradient id="hq-radar" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#F5B82E" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#F5B82E" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Stylized India Outline Silhouette */}
              <path
                d="M172 34 L208 42 L226 68 L215 92 L242 114 L262 135 L298 158 L338 176 L365 170 L398 162 L442 156 L456 178 L434 206 L446 228 L424 252 L404 234 L380 242 L364 268 L345 292 L316 322 L286 355 L254 388 L228 428 L208 474 L184 522 L162 496 L146 448 L128 396 L112 342 L94 298 L64 274 L48 248 L72 222 L92 204 L98 174 L120 144 L142 112 L152 72 Z"
                fill="#1B2029"
                stroke="rgba(245,184,46,0.28)"
                strokeWidth="2"
                strokeLinejoin="round"
              />

              {/* Subtle Latitude/Longitude Reference Lines */}
              <line x1="30" y1="148" x2="470" y2="148" stroke="rgba(255,255,255,0.04)" strokeDasharray="4 4" />
              <line x1="185" y1="20" x2="185" y2="540" stroke="rgba(255,255,255,0.04)" strokeDasharray="4 4" />

              {/* Logistics Corridors from Central 60,000 sq.ft Plant (Delhi NCR) to Regional Hubs */}
              {executionHubs
                .filter((h) => !h.isHQ)
                .map((hub) => {
                  const isSelected = hub.id === activeHubId || activeHub.isHQ;
                  const midX = (hq.x + hub.x) / 2 + (hub.x > hq.x ? 18 : -18);
                  const midY = (hq.y + hub.y) / 2 - 14;
                  const d = `M ${hq.x} ${hq.y} Q ${midX} ${midY} ${hub.x} ${hub.y}`;

                  return (
                    <path
                      key={`corridor-${hub.id}`}
                      d={d}
                      fill="none"
                      stroke={isSelected ? "#F5B82E" : "rgba(255,255,255,0.18)"}
                      strokeWidth={isSelected ? "2.5" : "1.5"}
                      strokeDasharray={isSelected ? "6 4" : "3 5"}
                      className="transition-all duration-300"
                    />
                  );
                })}

              {/* Secondary Spoke City Dots */}
              {spokeCities.map((city) => (
                <g key={city.name}>
                  <circle
                    cx={city.x}
                    cy={city.y}
                    r={3.5}
                    fill="#6B7280"
                    stroke="#12151A"
                    strokeWidth="1.5"
                  />
                  <text
                    x={city.x + 7}
                    y={city.y + 3}
                    fill="#6B7280"
                    fontSize="9"
                    fontFamily="var(--font-roboto), sans-serif"
                  >
                    {city.name}
                  </text>
                </g>
              ))}

              {/* HQ Radar Halo */}
              <circle cx={hq.x} cy={hq.y} r={34} fill="url(#hq-radar)" />
            </svg>

            {/* Interactive Hub Buttons Overlaid on Map Coordinates */}
            {executionHubs.map((hub) => {
              const leftPct = (hub.x / 500) * 100;
              const topPct = (hub.y / 560) * 100;
              const isSelected = hub.id === activeHubId;

              return (
                <button
                  key={hub.id}
                  type="button"
                  onMouseEnter={() => setActiveHubId(hub.id)}
                  onClick={() => setActiveHubId(hub.id)}
                  style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                  aria-label={`Select ${hub.shortName}`}
                  className="group absolute -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer focus:outline-none"
                >
                  {/* Ping ring for HQ or active hub */}
                  {(hub.isHQ || isSelected) && (
                    <span className="absolute inset-0 -m-1.5 rounded-full bg-[#F5B82E]/40 animate-ping" />
                  )}

                  {/* Pin Circle */}
                  <div
                    className={`relative flex items-center justify-center rounded-full border-2 transition-all duration-200 shadow-lg ${
                      hub.isHQ ? "w-9 h-9" : "w-7 h-7"
                    } ${
                      isSelected
                        ? "bg-[#F5B82E] text-black border-white scale-115"
                        : "bg-[#1B1F27] text-[#F5B82E] border-[#F5B82E]/70 hover:bg-[#F5B82E] hover:text-black"
                    }`}
                  >
                    {hub.isHQ ? <Factory size={16} /> : <MapPin size={13} />}
                  </div>

                  {/* Floating City Label */}
                  <span
                    className={`mt-1.5 inline-block px-2 py-0.5 rounded-md text-[10px] font-oswald uppercase tracking-wider font-bold whitespace-nowrap shadow-md border transition-colors ${
                      isSelected
                        ? "bg-[#F5B82E] text-black border-[#F5B82E]"
                        : "bg-[#181C23]/95 text-gray-200 border-white/15 group-hover:border-[#F5B82E]"
                    }`}
                  >
                    {hub.shortName}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* RIGHT: Hub Selector & Live Dossier Panel */}
        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-[#16191F] space-y-6">
          <div className="space-y-5">
            {/* Hub Tabs */}
            <div className="grid grid-cols-2 gap-2">
              {executionHubs.map((hub) => {
                const isSelected = hub.id === activeHubId;
                return (
                  <button
                    key={hub.id}
                    type="button"
                    onClick={() => setActiveHubId(hub.id)}
                    className={`text-left px-3 py-2.5 rounded-xl border transition-all cursor-pointer ${
                      isSelected
                        ? "bg-[#F5B82E] text-black border-[#F5B82E] shadow-md"
                        : "bg-[#12151A] text-gray-300 border-white/10 hover:border-[#F5B82E]/50 hover:text-white"
                    }`}
                  >
                    <div
                      className={`font-oswald text-[9px] uppercase tracking-widest font-bold ${
                        isSelected ? "text-black/75" : "text-[#F5B82E]"
                      }`}
                    >
                      {hub.isHQ ? "Central Plant" : "Regional Hub"}
                    </div>
                    <div className="font-oswald text-xs uppercase font-bold truncate mt-0.5">
                      {hub.shortName}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Hub Details */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeHub.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="rounded-2xl bg-[#12151A] border border-white/10 p-5 sm:p-6 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F5B82E]/15 border border-[#F5B82E]/30 text-[#F5B82E] font-oswald text-[10px] uppercase tracking-widest font-bold">
                    {activeHub.isHQ ? (
                      <Factory size={11} />
                    ) : (
                      <MapPin size={11} />
                    )}
                    {activeHub.type}
                  </span>
                  <span className="px-2.5 py-0.5 rounded bg-white/5 text-gray-300 font-oswald text-[11px] uppercase font-semibold border border-white/10">
                    {activeHub.area}
                  </span>
                </div>

                <div>
                  <h3 className="font-oswald text-2xl font-bold uppercase text-white tracking-wide">
                    {activeHub.city}
                  </h3>
                  <p className="font-roboto text-xs sm:text-sm text-gray-300 leading-relaxed mt-2">
                    {activeHub.role}
                  </p>
                </div>

                {/* Key Operational Metrics */}
                <div className="grid grid-cols-1 gap-2.5 pt-2 border-t border-white/10 text-xs font-roboto">
                  <div className="flex items-center gap-2.5 text-gray-200">
                    <Truck size={14} className="text-[#F5B82E] flex-shrink-0" />
                    <span>{activeHub.stats}</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-gray-200">
                    <Clock size={14} className="text-[#F5B82E] flex-shrink-0" />
                    <span>
                      Mobilization SLA:{" "}
                      <strong className="text-white">{activeHub.sla}</strong>
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5 text-gray-200">
                    <ShieldCheck
                      size={14}
                      className="text-[#F5B82E] flex-shrink-0"
                    />
                    <span>Coverage: {activeHub.coverage}</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom CTA */}
          <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
            <span className="text-xs font-roboto text-gray-400">
              Need pan-India rollout support?
            </span>
            <Link
              href="/#contact-section"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F5B82E] hover:bg-white text-black font-oswald text-xs uppercase tracking-wider font-bold transition-colors shadow-md"
            >
              <span>Schedule Site Audit</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
