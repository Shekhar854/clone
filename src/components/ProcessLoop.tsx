"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Search,
  PenTool,
  Cpu,
  Calculator,
  Layers,
  Hammer,
  ShieldCheck,
  Activity,
  Sparkles,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

export interface ProcessStep {
  id: number;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  deliverables: string[];
  icon: typeof Search;
  x: number; // percentage in SVG (0 to 100)
  y: number; // percentage in SVG (0 to 100)
  svgX: number; // exact coordinate on 1000x620 grid
  svgY: number;
  controlX: number; // control point for curved clockwise arrow
  controlY: number;
}

export const processSteps: ProcessStep[] = [
  {
    id: 1,
    name: "Define",
    shortName: "Define",
    tagline: "Scope, Site Feasibility & Brand Audit",
    description:
      "Consultative discovery, architectural review, physical site measurements, structural facade audits, and municipal compliance.",
    deliverables: [
      "Site Feasibility Dossier",
      "Wind Load Constraints",
      "Brand Guidelines Alignment",
    ],
    icon: Search,
    x: 23.1,
    y: 25.8,
    svgX: 231,
    svgY: 160,
    controlX: 360,
    controlY: 105,
  },
  {
    id: 2,
    name: "Design",
    shortName: "Design",
    tagline: "Concept Development, Wayfinding & 3D Lighting Renders",
    description:
      "Photorealistic daytime and nighttime 3D lighting renders, wayfinding circulation hierarchy, CAD schematics, and color palettes.",
    deliverables: [
      "Photorealistic 3D Renders",
      "Nighttime Lux Simulations",
      "Architectural CAD Plans",
    ],
    icon: PenTool,
    x: 50.0,
    y: 16.1,
    svgX: 500,
    svgY: 100,
    controlX: 640,
    controlY: 105,
  },
  {
    id: 3,
    name: "Translate",
    shortName: "Translate",
    tagline: "Engineering Translation & Material Integrity",
    description:
      "Translating design concepts into fabrication-ready engineering: metal gauge specs, structural wind shear ratings, and thermal dissipation.",
    deliverables: [
      "Structural Stress Calculations",
      "Metal Gauge Blueprints",
      "Thermal Dissipation Specs",
    ],
    icon: Cpu,
    x: 76.9,
    y: 25.8,
    svgX: 769,
    svgY: 160,
    controlX: 860,
    controlY: 215,
  },
  {
    id: 4,
    name: "Estimate",
    shortName: "Estimate",
    tagline: "Transparent BOQ Costing & Value Engineering",
    description:
      "Comprehensive itemized Bill of Quantities (BOQ), value engineering alternatives, substrate optimization, and rollout cost forecasting.",
    deliverables: [
      "Itemized BOQ Costing",
      "Substrate Cost Comparisons",
      "Multi-City Rollout Budget",
    ],
    icon: Calculator,
    x: 88.0,
    y: 50.0,
    svgX: 880,
    svgY: 310,
    controlX: 860,
    controlY: 405,
  },
  {
    id: 5,
    name: "Prototype",
    shortName: "Prototype",
    tagline: "1:1 Physical Scale Mockups & Photometric Lux Testing",
    description:
      "In-house 1:1 scale physical prototypes, Pantone color calibration, substrate reflectivity tests, and photometric lux meter trials.",
    deliverables: [
      "1:1 Physical Scale Mockup",
      "Lux Meter Photometric Report",
      "Client Sign-Off Sample",
    ],
    icon: Layers,
    x: 76.9,
    y: 74.2,
    svgX: 769,
    svgY: 460,
    controlX: 640,
    controlY: 515,
  },
  {
    id: 6,
    name: "Produce",
    shortName: "Produce",
    tagline: "In-House 5m UV Printing, CNC Routing & Metal Fabrication",
    description:
      "Super-wide 5m UV printing, multi-axis CNC routing, automated channel letter bending, laser cutting, and certified structural welding.",
    deliverables: [
      "5m UV Industrial Output",
      "CNC Precision Components",
      "ISO 9001 Factory Quality",
    ],
    icon: Hammer,
    x: 50.0,
    y: 83.9,
    svgX: 500,
    svgY: 520,
    controlX: 360,
    controlY: 515,
  },
  {
    id: 7,
    name: "Install",
    shortName: "Install",
    tagline: "Certified Nationwide Rigging & High-Altitude Rigging",
    description:
      "Certified nationwide installation crews, high-altitude boom lifts, heavy cranes, traffic control plans, and civil anchorage.",
    deliverables: [
      "Certified High-Altitude Rigging",
      "Structural Anchor Testing",
      "Nationwide Handover Certificate",
    ],
    icon: ShieldCheck,
    x: 23.1,
    y: 74.2,
    svgX: 231,
    svgY: 460,
    controlX: 140,
    controlY: 405,
  },
  {
    id: 8,
    name: "Maintain & Monitor",
    shortName: "Maintain & Monitor",
    tagline: "24/7 Illumination Audits & Asset Care",
    description:
      "Preventative maintenance contracts, 24/7 photometric illumination health checks, scheduled cleaning, and rapid emergency response.",
    deliverables: [
      "24/7 Illumination Audits",
      "Scheduled Cleaning & LED Care",
      "Lifecycle Asset Warranty",
    ],
    icon: Activity,
    x: 12.0,
    y: 50.0,
    svgX: 120,
    svgY: 310,
    controlX: 140,
    controlY: 215,
  },
];

interface ProcessLoopProps {
  compact?: boolean;
  onStepSelect?: (step: ProcessStep) => void;
}

export default function ProcessLoop({
  compact = false,
  onStepSelect,
}: ProcessLoopProps) {
  const [activeStepId, setActiveStepId] = useState<number>(1);
  const [isHovered, setIsHovered] = useState<boolean>(false);

  // Auto-advance loop when not hovered to show continuous 8-circle lifecycle
  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setActiveStepId((prev) => (prev >= processSteps.length ? 1 : prev + 1));
    }, 2800);
    return () => clearInterval(interval);
  }, [isHovered]);

  const activeStep =
    processSteps.find((s) => s.id === activeStepId) || processSteps[0];

  const handleStepHover = (step: ProcessStep) => {
    setActiveStepId(step.id);
    if (onStepSelect) {
      onStepSelect(step);
    }
  };

  // Precomputed curved paths between adjacent nodes (Circle i -> Circle i+1)
  // Arrow from Circle 8 (Maintain & Monitor) curves up to Circle 1 (Define), completing the closed loop.
  const arrowPaths = [
    { from: 1, to: 2, path: "M 271.5 142.7 Q 360 105 448.0 101.9" },
    { from: 2, to: 3, path: "M 544.0 101.6 Q 640 105 721.2 139.6" },
    { from: 3, to: 4, path: "M 806.7 182.8 Q 860 215 869.3 259.1" },
    { from: 4, to: 5, path: "M 870.9 353.1 Q 860 405 813.5 433.1" },
    { from: 5, to: 6, path: "M 728.5 477.3 Q 640 515 552.0 518.1" },
    { from: 6, to: 7, path: "M 456.0 518.4 Q 360 515 278.8 480.4" },
    { from: 7, to: 8, path: "M 193.3 437.2 Q 140 405 130.7 360.9" },
    { from: 8, to: 1, path: "M 129.1 266.9 Q 140 215 186.5 186.9" }, // completes closed loop back to 1
  ];

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative w-full rounded-2xl bg-[#14161A] border border-white/10 overflow-hidden select-none transition-all duration-300 shadow-xl ${
        compact ? "p-3 sm:p-4 h-[380px] flex flex-col justify-between" : "p-6 sm:p-8 min-h-[520px]"
      }`}
    >
      {/* Background Subtle Tech Matrix Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#F5B82E_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />

      {/* Top Header Label */}
      <div className={`relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 ${compact ? "mb-1 pb-2" : "mb-3 pb-3"}`}>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#F5B82E] animate-ping" />
          <span className="text-[11px] sm:text-xs font-oswald uppercase tracking-widest text-[#F5B82E] font-bold">
            CONTINUOUS 8-STAGE EXECUTION LOOP
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/10 text-gray-300 font-roboto font-medium hidden sm:inline-block">
            Closed Lifecycle
          </span>
        </div>
        <div className="flex items-center gap-2 text-[10px] sm:text-xs font-roboto text-gray-400">
          <span className="hidden md:inline">Hover any circle:</span>
          <span className="text-[#F5B82E] font-semibold">
            {activeStep.id}. {activeStep.name}
          </span>
        </div>
      </div>

      {/* SVG Container for the 8 Circles & Curved Connecting Arrows */}
      <div
        className={`relative w-full mx-auto ${
          compact ? "flex-1 min-h-0 py-0.5" : "h-[420px] sm:h-[480px]"
        }`}
      >
        <svg
          viewBox="0 0 1000 620"
          className="w-full h-full overflow-visible"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            {/* Arrowhead marker - Default subtle dark gray */}
            <marker
              id="arrow-default"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#4B5563" />
            </marker>

            {/* Arrowhead marker - Active Golden Yellow */}
            <marker
              id="arrow-active"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#F5B82E" />
            </marker>

            {/* Golden Gradient for Active Glowing Flow */}
            <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F5B82E" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#FFD56B" stopOpacity="1" />
            </linearGradient>

            {/* Subtle Guide Ellipse Dash Pattern */}
            <radialGradient id="centerGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#F5B82E" stopOpacity="0.08" />
              <stop offset="100%" stopColor="transparent" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Ambient Center Glow */}
          <ellipse
            cx="500"
            cy="310"
            rx="320"
            ry="180"
            fill="url(#centerGlow)"
          />

          {/* Faint Outer Orbit Reference Ring */}
          <ellipse
            cx="500"
            cy="310"
            rx="380"
            ry="210"
            fill="none"
            stroke="#1F242D"
            strokeWidth="1.5"
            strokeDasharray="4 8"
          />

          {/* 8 Directed Curved Arrows Connecting Circles in Clockwise Order */}
          {arrowPaths.map((item) => {
            const isStepActive = activeStepId === item.from;
            const isTargetActive = activeStepId === item.to;
            const isHighlighted = isStepActive || isTargetActive;

            return (
              <g key={`curved-arrow-${item.from}-${item.to}`}>
                {/* Darker background shadow curve */}
                <path
                  d={item.path}
                  fill="none"
                  stroke="#181B22"
                  strokeWidth="8"
                  strokeLinecap="round"
                />

                {/* Main Curved Arrow Arc */}
                <path
                  d={item.path}
                  fill="none"
                  stroke={isHighlighted ? "#F5B82E" : "#374151"}
                  strokeWidth={isHighlighted ? "3.5" : "2"}
                  markerEnd={
                    isHighlighted ? "url(#arrow-active)" : "url(#arrow-default)"
                  }
                  className="transition-all duration-300"
                />

                {/* Animated Clockwise Traveling Light Pulse when Active */}
                {isStepActive && (
                  <circle
                    r="4.5"
                    fill="#F5B82E"
                    className="filter drop-shadow-[0_0_8px_#F5B82E]"
                  >
                    <animateMotion
                      path={item.path}
                      dur="1.4s"
                      repeatCount="indefinite"
                    />
                  </circle>
                )}
              </g>
            );
          })}
        </svg>

        {/* 8 Circular Interactive HTML Nodes Positioned Over SVG */}
        {processSteps.map((step) => {
          const isActive = activeStepId === step.id;
          const Icon = step.icon;

          return (
            <div
              key={step.id}
              style={{
                left: `${step.x}%`,
                top: `${step.y}%`,
              }}
              onMouseEnter={() => handleStepHover(step)}
              onClick={() => handleStepHover(step)}
              className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer group z-20"
            >
              {/* Circular Node Button */}
              <div
                className={`relative rounded-full flex flex-col items-center justify-center transition-all duration-300 shadow-xl ${
                  compact
                    ? "w-12 h-12 sm:w-14 sm:h-14"
                    : "w-16 h-16 sm:w-20 sm:h-20"
                } ${
                  isActive
                    ? "bg-[#F5B82E] text-black scale-110 ring-4 ring-[#F5B82E]/35 shadow-[0_0_35px_rgba(245,184,46,0.6)] font-bold"
                    : "bg-[#1C2026] text-white border-2 border-white/20 hover:border-[#F5B82E] hover:text-[#F5B82E] hover:scale-105"
                }`}
              >
                {/* Step Icon */}
                <Icon
                  size={compact ? 13 : 19}
                  className={`mb-0.5 transition-colors ${
                    isActive ? "text-black" : "text-gray-300 group-hover:text-[#F5B82E]"
                  }`}
                />

                {/* Step Name inside circle */}
                <span
                  className={`font-oswald uppercase tracking-tight text-center leading-none px-1 ${
                    compact ? "text-[7.5px] sm:text-[8.5px]" : "text-[9px] sm:text-[11px]"
                  } ${isActive ? "text-black font-extrabold" : "text-gray-200"}`}
                >
                  {step.shortName}
                </span>

                {/* Step Number Badge */}
                <span
                  className={`absolute -top-1 -right-1 text-[7.5px] sm:text-[8.5px] font-oswald font-extrabold w-4 h-4 rounded-full flex items-center justify-center shadow-md ${
                    isActive
                      ? "bg-black text-[#F5B82E] border border-black"
                      : "bg-[#252A33] text-gray-400 border border-white/10"
                  }`}
                >
                  0{step.id}
                </span>
              </div>
            </div>
          );
        })}

        {/* Center Interactive Hub / Information Display */}
        <div className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none z-10 rounded-2xl bg-[#16181D]/95 backdrop-blur-md border border-white/10 shadow-2xl ${
          compact ? "w-52 sm:w-64 p-2 sm:p-2.5" : "w-56 sm:w-80 md:w-96 p-3.5 sm:p-5"
        }`}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className={compact ? "space-y-1" : "space-y-1.5"}
            >
              {/* Badge */}
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F5B82E]/15 border border-[#F5B82E]/30 text-[10px] font-oswald uppercase tracking-wider text-[#F5B82E] font-bold">
                <Sparkles size={10} />
                <span>Circle 0{activeStep.id} of 08</span>
              </div>

              {/* Step Title */}
              <h4 className={`font-oswald font-bold uppercase tracking-wide text-white leading-tight ${
                compact ? "text-base sm:text-lg" : "text-xl sm:text-2xl"
              }`}>
                {activeStep.name}
              </h4>

              {/* Tagline / Subtitle */}
              <div className={`font-oswald uppercase tracking-wider text-[#F5B82E] font-semibold leading-snug ${
                compact ? "text-[9.5px] sm:text-[10.5px]" : "text-[10px] sm:text-xs"
              }`}>
                ({activeStep.tagline})
              </div>

              {/* Description */}
              <p className={`text-gray-300 font-roboto leading-relaxed ${
                compact ? "text-[9.5px] sm:text-[10.5px] line-clamp-2" : "text-[10px] sm:text-xs line-clamp-2 sm:line-clamp-3"
              }`}>
                {activeStep.description}
              </p>

              {/* Key Deliverables */}
              <div className={`pt-1 justify-center gap-1.5 text-[8.5px] text-gray-400 font-roboto flex-wrap ${
                compact ? "hidden md:flex" : "hidden sm:flex"
              }`}>
                {activeStep.deliverables.map((del, dIdx) => (
                  <span
                    key={dIdx}
                    className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-gray-300"
                  >
                    <CheckCircle2 size={8} className="text-[#F5B82E]" />
                    <span>{del}</span>
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Closed Loop Clarification Indicator */}
      <div className={`relative z-10 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 font-roboto text-gray-400 ${
        compact ? "pt-1.5 text-[10px]" : "pt-3 text-[11px]"
      }`}>
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#F5B82E]" />
          <span>
            <strong>Loop Closes:</strong> Circle 8 (Maintain & Monitor) feeds directly back into Circle 1 (Define).
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-[#F5B82E] font-oswald uppercase tracking-wider font-bold">
          <span>8-Stage Closed Loop Guarantee</span>
          <ArrowRight size={11} />
        </div>
      </div>
    </div>
  );
}
