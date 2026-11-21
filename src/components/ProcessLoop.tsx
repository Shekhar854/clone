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
  RotateCcw,
  Sparkles,
  ArrowRight,
} from "lucide-react";

export interface ProcessStep {
  id: number;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  icon: typeof Search;
  x: number; // percentage in SVG (0 to 100)
  y: number; // percentage in SVG (0 to 100)
}

export const processSteps: ProcessStep[] = [
  {
    id: 1,
    name: "Define",
    shortName: "Define",
    tagline: "Scope & Site Audit",
    description:
      "Consultative discovery, architectural review, brand personality evaluation, and physical site measurements.",
    icon: Search,
    x: 22,
    y: 18,
  },
  {
    id: 2,
    name: "Design",
    shortName: "Design",
    tagline: "Concept & 3D Visualization",
    description:
      "Photorealistic daytime/nighttime lighting renders, CAD schematics, and wayfinding information architecture.",
    icon: PenTool,
    x: 50,
    y: 18,
  },
  {
    id: 3,
    name: "Translate",
    shortName: "Translate",
    tagline: "Engineering Translation",
    description:
      "Translating creative designs into structurally sound specifications: metal gauges, wind shear ratings, and LED lumens.",
    icon: Cpu,
    x: 78,
    y: 18,
  },
  {
    id: 4,
    name: "Estimate",
    shortName: "Estimate",
    tagline: "Costing & Value Engineering",
    description:
      "Comprehensive transparent bill-of-quantities (BOQ), material optimization, and budget scheduling for national rollouts.",
    icon: Calculator,
    x: 88,
    y: 45,
  },
  {
    id: 5,
    name: "Prototype",
    shortName: "Prototype",
    tagline: "1:1 Physical Mockup",
    description:
      "In-house 1:1 scale physical prototypes, color/substrate verification, and photometric lux trials prior to mass build.",
    icon: Layers,
    x: 78,
    y: 82,
  },
  {
    id: 6,
    name: "Produce",
    shortName: "Produce",
    tagline: "In-House Manufacturing",
    description:
      "Super-wide 5m UV printing, CNC routing, precision laser cutting, thermoforming, and structural steel fabrication.",
    icon: Hammer,
    x: 50,
    y: 82,
  },
  {
    id: 7,
    name: "Install",
    shortName: "Install",
    tagline: "Certified Nationwide Rigging",
    description:
      "Nationwide deployment crews equipped with high-altitude boom lifts, scaffolding, and traffic diversion protocols.",
    icon: ShieldCheck,
    x: 22,
    y: 82,
  },
  {
    id: 8,
    name: "Maintain & Monitor",
    shortName: "Maintain & Monitor",
    tagline: "24/7 Operational Care",
    description:
      "Preventative maintenance schedules, illumination monitoring, electrical safety audits, and rapid repair callouts.",
    icon: Activity,
    x: 12,
    y: 52,
  },
  {
    id: 9,
    name: "Feedback",
    shortName: "Feedback",
    tagline: "Lifecycle Review & Optimization",
    description:
      "Client satisfaction sign-off, structural performance audits, and lifecycle learnings fed directly into future rollouts.",
    icon: RotateCcw,
    x: 12,
    y: 28,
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

  // Auto-advance loop when not hovered to show continuous lifecycle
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

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative w-full rounded-2xl bg-[#14161A] border border-white/10 overflow-hidden select-none transition-all duration-300 ${
        compact ? "p-4 min-h-[360px]" : "p-6 sm:p-8 min-h-[500px]"
      }`}
    >
      {/* Background Subtle Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#F5B82E_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />

      {/* Top Header Label */}
      <div className="relative z-10 flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#F5B82E] animate-ping" />
          <span className="text-[10px] sm:text-xs font-oswald uppercase tracking-widest text-[#F5B82E] font-bold">
            CONTINUOUS 9-STAGE PROCESS LOOP
          </span>
        </div>
        <span className="text-[10px] font-roboto text-gray-400">
          Hover any circle to inspect phase
        </span>
      </div>

      {/* SVG Container for the Circle Loop & Connecting Directed Arrows */}
      <div
        className={`relative w-full mx-auto ${
          compact ? "h-[310px]" : "h-[420px] sm:h-[460px]"
        }`}
      >
        <svg
          viewBox="0 0 1000 620"
          className="w-full h-full overflow-visible"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            {/* Arrowhead marker - Default gray */}
            <marker
              id="arrow-default"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#6B7280" />
            </marker>

            {/* Arrowhead marker - Active Gold */}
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

            {/* Animated Golden Gradient for Connector Lines */}
            <linearGradient id="goldGlow" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F5B82E" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#FFD56B" stopOpacity="1" />
            </linearGradient>
          </defs>

          {/* Directed Connecting Arrows Between Nodes in Exact Clockwise Order */}
          {processSteps.map((step, idx) => {
            const nextStep =
              processSteps[(idx + 1) % processSteps.length];
            const isStepActive =
              activeStepId === step.id || activeStepId === nextStep.id;

            // Coordinates in SVG 1000x620 grid
            const x1 = (step.x / 100) * 1000;
            const y1 = (step.y / 100) * 620;
            const x2 = (nextStep.x / 100) * 1000;
            const y2 = (nextStep.y / 100) * 620;

            // Calculate directional offset so arrows start and end just outside the circle radius (r=42)
            const angle = Math.atan2(y2 - y1, x2 - x1);
            const radius = 46;
            const startX = x1 + Math.cos(angle) * radius;
            const startY = y1 + Math.sin(angle) * radius;
            const endX = x2 - Math.cos(angle) * radius;
            const endY = y2 - Math.sin(angle) * radius;

            return (
              <g key={`arrow-${step.id}`}>
                {/* Background Shadow line */}
                <line
                  x1={startX}
                  y1={startY}
                  x2={endX}
                  y2={endY}
                  stroke="#1E232B"
                  strokeWidth="8"
                  strokeLinecap="round"
                />

                {/* Main Connector Line */}
                <line
                  x1={startX}
                  y1={startY}
                  x2={endX}
                  y2={endY}
                  stroke={isStepActive ? "#F5B82E" : "#374151"}
                  strokeWidth={isStepActive ? "3.5" : "2"}
                  strokeDasharray={
                    step.id === 9 ? "6 4" : isStepActive ? "none" : "none"
                  }
                  markerEnd={
                    isStepActive ? "url(#arrow-active)" : "url(#arrow-default)"
                  }
                  className="transition-all duration-300"
                />

                {/* Animated traveling pulse dot when active */}
                {activeStepId === step.id && (
                  <circle
                    r="4"
                    fill="#F5B82E"
                    className="filter drop-shadow-[0_0_8px_#F5B82E]"
                  >
                    <animateMotion
                      path={`M ${startX} ${startY} L ${endX} ${endY}`}
                      dur="1.2s"
                      repeatCount="indefinite"
                    />
                  </circle>
                )}
              </g>
            );
          })}
        </svg>

        {/* Circular HTML Nodes Positioned Over the SVG */}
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
                    ? "w-14 h-14 sm:w-16 sm:h-16"
                    : "w-16 h-16 sm:w-20 sm:h-20"
                } ${
                  isActive
                    ? "bg-[#F5B82E] text-black scale-110 ring-4 ring-[#F5B82E]/30 shadow-[0_0_30px_rgba(245,184,46,0.5)] font-bold"
                    : "bg-[#1C2026] text-white border-2 border-white/20 hover:border-[#F5B82E] hover:text-[#F5B82E] hover:scale-105"
                }`}
              >
                {/* Step Icon */}
                <Icon
                  size={compact ? 15 : 18}
                  className={`mb-0.5 transition-colors ${
                    isActive ? "text-black" : "text-gray-300 group-hover:text-[#F5B82E]"
                  }`}
                />

                {/* Step Title inside circle */}
                <span
                  className={`font-oswald uppercase tracking-tight text-center leading-none ${
                    compact ? "text-[8px] sm:text-[9px]" : "text-[9px] sm:text-[11px]"
                  } ${isActive ? "text-black font-extrabold" : "text-gray-200"}`}
                >
                  {step.shortName}
                </span>

                {/* Step Number Badge */}
                <span
                  className={`absolute -top-1 -right-1 text-[8px] font-oswald font-extrabold w-4 h-4 rounded-full flex items-center justify-center shadow-sm ${
                    isActive
                      ? "bg-black text-[#F5B82E]"
                      : "bg-[#252A33] text-gray-400 border border-white/10"
                  }`}
                >
                  {step.id}
                </span>
              </div>
            </div>
          );
        })}

        {/* Center Interactive Hub / Information Display */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-48 sm:w-72 md:w-80 text-center pointer-events-none z-10 p-3 sm:p-5 rounded-2xl bg-[#16181D]/90 backdrop-blur-md border border-white/10 shadow-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="space-y-1.5"
            >
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F5B82E]/15 border border-[#F5B82E]/30 text-[10px] font-oswald uppercase tracking-wider text-[#F5B82E] font-bold">
                <Sparkles size={10} />
                <span>Phase 0{activeStep.id} of 09</span>
              </div>

              <h4 className="font-oswald text-lg sm:text-2xl font-bold uppercase tracking-wide text-white leading-tight">
                {activeStep.name}
              </h4>

              <div className="text-[11px] font-oswald uppercase tracking-wider text-[#F5B82E] font-semibold">
                {activeStep.tagline}
              </div>

              <p className="text-[10px] sm:text-xs text-gray-300 font-roboto leading-relaxed line-clamp-3">
                {activeStep.description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Closed Loop Clarification Indicator */}
      <div className="relative z-10 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-roboto text-gray-400">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#F5B82E]" />
          <span>
            <strong>Loop Closes:</strong> Feedback automatically informs next project Define phase
          </span>
        </div>
        <span className="text-[#F5B82E] font-oswald uppercase tracking-wider font-bold">
          Zero-Failure Guarantee
        </span>
      </div>
    </div>
  );
}
