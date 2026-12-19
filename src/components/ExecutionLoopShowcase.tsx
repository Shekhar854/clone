"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import {
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  RotateCw,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { processSteps, type ProcessStep } from "./ProcessLoop";

interface ExecutionLoopShowcaseProps {
  compact?: boolean;
  onNavigate?: () => void;
}

/**
 * Relevant stage photos for each of the 8 execution stages.
 * Replace any `src` URL with your own `/images/...` path in `public/` anytime.
 */
export const stageImages: Record<
  number,
  { src: string; badge: string; caption: string }
> = {
  1: {
    src: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80",
    badge: "01 • Discovery & Audit",
    caption: "On-site architectural surveys, measurements & brand feasibility audits",
  },
  2: {
    src: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=800&q=80",
    badge: "02 • Concept & 3D Renders",
    caption: "Wayfinding masterplans, CAD blueprints & nighttime lux renders",
  },
  3: {
    src: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80",
    badge: "03 • Structural Translation",
    caption: "Metal gauge engineering, wind-load stress & thermal specs",
  },
  4: {
    src: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80",
    badge: "04 • BOQ & Costing",
    caption: "Transparent itemized BOQ costing & substrate value engineering",
  },
  5: {
    src: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=800&q=80",
    badge: "05 • 1:1 Scale Mockups",
    caption: "Physical prototypes, Pantone calibration & photometric lux trials",
  },
  6: {
    src: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80",
    badge: "06 • Factory Production",
    caption: "5m UV printing, CNC routing & precision metal fabrication",
  },
  7: {
    src: "https://images.unsplash.com/photo-1541888946425-d0fbb186c5f7?auto=format&fit=crop&w=800&q=80",
    badge: "07 • Rigging & Install",
    caption: "Certified nationwide high-altitude rigging & civil anchorage",
  },
  8: {
    src: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80",
    badge: "08 • Maintain & Monitor",
    caption: "24/7 illumination audits, preventative care & asset warranty",
  },
};

export default function ExecutionLoopShowcase({
  compact = false,
  onNavigate,
}: ExecutionLoopShowcaseProps) {
  const [activeStepId, setActiveStepId] = useState<number>(1);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveStepId((prev) => (prev >= processSteps.length ? 1 : prev + 1));
    }, 3200);
    return () => clearInterval(timer);
  }, [isPaused]);

  const activeStep: ProcessStep =
    processSteps.find((s) => s.id === activeStepId) || processSteps[0];
  const nextStep: ProcessStep =
    processSteps.find(
      (s) => s.id === (activeStepId % processSteps.length) + 1
    ) || processSteps[0];

  const ActiveIcon = activeStep.icon;
  const activePhoto = stageImages[activeStep.id] || stageImages[1];

  // Geometry for a clean 8-node circular orbital ring inside 520x520 viewBox
  const cx = 260;
  const cy = 260;
  const radius = 194;

  const getNodeCoords = (index: number) => {
    const angleDeg = -90 + index * 45;
    const angleRad = (angleDeg * Math.PI) / 180;
    return {
      x: cx + radius * Math.cos(angleRad),
      y: cy + radius * Math.sin(angleRad),
    };
  };

  const circumference = 2 * Math.PI * radius;
  const progressFraction = activeStepId / processSteps.length;
  const strokeDashoffset = circumference * (1 - progressFraction);

  const handlePrev = () => {
    setIsPaused(true);
    setActiveStepId((prev) => (prev <= 1 ? processSteps.length : prev - 1));
  };

  const handleNext = () => {
    setIsPaused(true);
    setActiveStepId((prev) => (prev >= processSteps.length ? 1 : prev + 1));
  };

  if (compact) {
    return (
      <div className="w-full h-[380px] flex items-stretch gap-4 xl:gap-6 bg-white text-[#121417]">
        {/* Box 1 (Left): Relevant Stage Photo Card (Changes per hovered/active stage) */}
        <Link
          href="/how-we-do"
          onClick={onNavigate}
          className="relative w-52 xl:w-64 h-[380px] rounded-2xl overflow-hidden group cursor-pointer flex-shrink-0 shadow-md bg-gray-900 block"
        >
          <Image
            key={activePhoto.src}
            src={activePhoto.src}
            alt={activeStep.name}
            fill
            sizes="(max-width: 1280px) 208px, 256px"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-black/15" />

          {/* Top Stage Badge */}
          <div className="absolute top-3.5 left-3.5">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#121417]/80 backdrop-blur-md text-[10px] font-oswald uppercase tracking-wider text-[#F5B82E] font-bold border border-white/15">
              {activePhoto.badge}
            </span>
          </div>

          {/* Bottom Stage Info */}
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <span className="text-[10px] font-oswald uppercase tracking-widest text-[#F5B82E] font-semibold block">
              Stage 0{activeStep.id} of 08
            </span>
            <h3 className="font-oswald text-xl font-bold uppercase tracking-wide text-white leading-tight mt-0.5">
              {activeStep.name}
            </h3>
            <p className="text-[11px] text-gray-200 font-roboto line-clamp-2 mt-1 leading-snug">
              {activePhoto.caption}
            </p>
          </div>
        </Link>

        {/* Box 2 (Center): Compact Precision Orbital Dial on Pure White BG */}
        <div className="w-[300px] xl:w-[325px] h-[380px] flex-shrink-0 flex items-center justify-center bg-[#F8F7F3] rounded-2xl border border-stone-200/80 p-2 relative overflow-hidden">
          <div className="relative w-[285px] h-[285px] xl:w-[305px] xl:h-[305px]">
            <svg
              viewBox="0 0 520 520"
              className="w-full h-full overflow-visible select-none"
              role="img"
              aria-label="8-Stage Execution Loop Diagram"
            >
              <circle
                cx={cx}
                cy={cy}
                r={radius + 24}
                fill="none"
                stroke="#E7E5E4"
                strokeWidth="1"
                strokeDasharray="4 6"
              />
              <circle
                cx={cx}
                cy={cy}
                r={radius}
                fill="none"
                stroke="#E5E7EB"
                strokeWidth="4"
              />
              <circle
                cx={cx}
                cy={cy}
                r={radius}
                fill="none"
                stroke="#F5B82E"
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                transform={`rotate(-90 ${cx} ${cy})`}
                style={{
                  transition: "stroke-dashoffset 0.5s cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              />
              <circle
                cx={cx}
                cy={cy}
                r={100}
                fill="#FFFFFF"
                stroke="#E5E7EB"
                strokeWidth="1.5"
              />
            </svg>

            {/* Center Hub */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep.id}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.2 }}
                  className="w-[36%] aspect-square rounded-full flex flex-col items-center justify-center text-center px-2"
                >
                  <div className="w-8 h-8 rounded-full bg-[#F5B82E]/15 border border-[#F5B82E]/40 flex items-center justify-center text-[#D99A16] mb-1">
                    <ActiveIcon size={15} />
                  </div>
                  <span className="font-oswald text-[9px] uppercase tracking-widest text-[#D99A16] font-bold">
                    0{activeStep.id} / 08
                  </span>
                  <div className="font-oswald text-xs sm:text-sm uppercase font-bold text-[#121417] leading-tight">
                    {activeStep.id === 8 ? "Monitor" : activeStep.shortName}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* 8 Orbital Nodes */}
            {processSteps.map((step, idx) => {
              const { x, y } = getNodeCoords(idx);
              const leftPct = (x / 520) * 100;
              const topPct = (y / 520) * 100;
              const StepIcon = step.icon;
              const isActive = step.id === activeStepId;
              const isCompleted = step.id < activeStepId;

              return (
                <button
                  key={step.id}
                  type="button"
                  onMouseEnter={() => {
                    setIsPaused(true);
                    setActiveStepId(step.id);
                  }}
                  onClick={() => {
                    setIsPaused(true);
                    setActiveStepId(step.id);
                  }}
                  style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                  aria-label={`Stage ${step.id}: ${step.name}`}
                  className={`group absolute -translate-x-1/2 -translate-y-1/2 w-[56px] h-[56px] xl:w-[60px] xl:h-[60px] rounded-full flex flex-col items-center justify-center p-1 transition-all duration-200 cursor-pointer border ${
                    isActive
                      ? "bg-[#F5B82E] text-black border-[#D99A16] scale-110 shadow-md z-20"
                      : isCompleted
                        ? "bg-white text-[#121417] border-[#F5B82E] shadow-sm z-10"
                        : "bg-white text-gray-700 border-gray-200 hover:border-[#F5B82E] hover:text-black shadow-sm z-10"
                  }`}
                >
                  <StepIcon
                    size={12}
                    className={isActive ? "text-black" : "text-[#D99A16]"}
                  />
                  <span className="font-oswald text-[8px] uppercase font-bold tracking-wide leading-tight mt-0.5 text-center line-clamp-1">
                    {step.id === 8 ? "Monitor" : step.shortName}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Clean White & Stone Stage Dossier */}
        <div className="flex-1 h-[380px] flex flex-col justify-between bg-[#FBFBFA] rounded-2xl p-5 xl:p-6 border border-gray-200/80">
          <div>
            {/* Top Bar with Controls */}
            <div className="flex items-center justify-between gap-2 pb-2.5 mb-3 border-b border-gray-200/70">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-[#F5B82E]/15 text-[#B47B09] font-oswald text-[10px] uppercase tracking-widest font-bold">
                  Stage 0{activeStep.id} of 08
                </span>
                <span className="text-[11px] text-gray-500 font-roboto hidden sm:inline">
                  Hover or click any stage
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setIsPaused((p) => !p)}
                  aria-label={isPaused ? "Play auto-cycle" : "Pause auto-cycle"}
                  className="p-1.5 rounded-full bg-white border border-gray-200 hover:border-[#F5B82E] text-gray-700 transition-colors cursor-pointer"
                >
                  {isPaused ? <Play size={11} /> : <Pause size={11} />}
                </button>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous stage"
                  className="p-1.5 rounded-full bg-white border border-gray-200 hover:border-[#F5B82E] text-gray-700 transition-colors cursor-pointer"
                >
                  <ChevronLeft size={12} />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next stage"
                  className="p-1.5 rounded-full bg-white border border-gray-200 hover:border-[#F5B82E] text-gray-700 transition-colors cursor-pointer"
                >
                  <ChevronRight size={12} />
                </button>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
              >
                <h4 className="font-oswald text-lg xl:text-xl uppercase font-bold text-[#121417] tracking-wide leading-tight">
                  {activeStep.name}{" "}
                  <span className="text-[#D99A16] font-semibold">
                    — {activeStep.tagline}
                  </span>
                </h4>

                <p className="text-xs text-gray-600 font-roboto leading-relaxed mt-2 mb-3.5 line-clamp-2">
                  {activeStep.description}
                </p>

                <div className="text-[10px] font-oswald uppercase tracking-wider text-gray-400 font-bold mb-2">
                  KEY DELIVERABLES & SPECIFICATIONS
                </div>

                <div className="grid grid-cols-1 gap-1.5">
                  {activeStep.deliverables.map((deliv, dIdx) => (
                    <div
                      key={dIdx}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-white border border-gray-200/80 text-xs text-gray-800 font-roboto shadow-[0_1px_2px_rgba(0,0,0,0.02)]"
                    >
                      <CheckCircle2
                        size={14}
                        className="text-[#D99A16] flex-shrink-0"
                      />
                      <span className="font-medium">{deliv}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom CTA */}
          <div className="pt-3 border-t border-gray-200/70 flex items-center justify-between gap-3">
            <span className="text-[11px] text-gray-500 font-roboto">
              {activeStep.id === 8
                ? "Loop closes back to 01. Define"
                : `Next: 0${nextStep.id}. ${nextStep.name}`}
            </span>
            <Link
              href="/how-we-do"
              onClick={onNavigate}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#121417] text-white hover:bg-[#F5B82E] hover:text-black font-oswald text-xs uppercase tracking-wider font-bold transition-all duration-200 shadow-sm"
            >
              <span>Open Full Execution Page</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Main Split-Stage Container on Pure White Background */}
      <div className="rounded-3xl bg-white border border-gray-200 shadow-[0_20px_60px_-15px_rgba(18,20,23,0.1)] overflow-hidden">
        {/* Top Interactive Toolbar */}
        <div className="px-5 sm:px-8 py-4 border-b border-gray-100 bg-[#FBFBFA] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span
              className={`w-2.5 h-2.5 rounded-full ${
                isPaused ? "bg-gray-400" : "bg-[#F5B82E] animate-pulse"
              }`}
            />
            <span className="font-oswald text-xs sm:text-sm uppercase tracking-widest text-[#121417] font-bold">
              Closed-Loop Execution Architecture
            </span>
            <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-roboto uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#F5B82E]/15 text-[#B47B09] border border-[#F5B82E]/30 font-semibold">
              <RotateCw
                size={10}
                className={!isPaused ? "animate-spin" : ""}
                style={{ animationDuration: "8s" }}
              />
              {isPaused ? "Interactive Manual" : "Auto-Cycling"}
            </span>
          </div>

          {/* Playback & Step Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? "Resume auto-cycle" : "Pause auto-cycle"}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white hover:bg-gray-50 border border-gray-200 text-xs font-oswald uppercase tracking-wider text-[#121417] font-semibold transition-colors cursor-pointer shadow-xs"
            >
              {isPaused ? (
                <Play size={12} className="text-[#D99A16]" />
              ) : (
                <Pause size={12} className="text-[#D99A16]" />
              )}
              <span>{isPaused ? "Play" : "Pause"}</span>
            </button>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous execution stage"
                className="p-1.5 rounded-full bg-white hover:bg-[#F5B82E] hover:text-black border border-gray-200 text-gray-700 transition-colors cursor-pointer"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next execution stage"
                className="p-1.5 rounded-full bg-white hover:bg-[#F5B82E] hover:text-black border border-gray-200 text-gray-700 transition-colors cursor-pointer"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Split Grid: Left Orbital Dial + Right Detailed Dossier */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 p-6 sm:p-10 relative bg-white">
          {/* Subtle Architectural Dot Pattern */}
          <div className="absolute inset-0 bg-[radial-gradient(#D1D5DB_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none" />

          {/* LEFT: Precision Orbital Ring (Zero Overlap) */}
          <div className="lg:col-span-6 relative z-10 flex items-center justify-center">
            <div className="relative w-full max-w-[460px] aspect-square">
              <svg
                viewBox="0 0 520 520"
                className="w-full h-full overflow-visible select-none"
                role="img"
                aria-label="8-Stage Execution Loop Diagram"
              >
                {/* Outer subtle guide ring */}
                <circle
                  cx={cx}
                  cy={cy}
                  r={radius + 26}
                  fill="none"
                  stroke="#E5E7EB"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                />

                {/* Base Orbital Track */}
                <circle
                  cx={cx}
                  cy={cy}
                  r={radius}
                  fill="none"
                  stroke="#E5E7EB"
                  strokeWidth="4"
                />

                {/* Animated Golden Progress Arc */}
                <circle
                  cx={cx}
                  cy={cy}
                  r={radius}
                  fill="none"
                  stroke="#F5B82E"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  transform={`rotate(-90 ${cx} ${cy})`}
                  style={{
                    transition:
                      "stroke-dashoffset 0.55s cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                />

                {/* Inner subtle ring framing the Center Hub */}
                <circle
                  cx={cx}
                  cy={cy}
                  r={104}
                  fill="#F8F7F3"
                  stroke="#F5B82E"
                  strokeOpacity="0.4"
                  strokeWidth="1.5"
                />
              </svg>

              {/* Center Hub (Compact & Clean — Never Touches Outer Nodes) */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStep.id}
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.25 }}
                    className="w-[38%] aspect-square rounded-full flex flex-col items-center justify-center text-center px-3"
                  >
                    <div className="w-10 h-10 rounded-full bg-white border border-[#F5B82E]/50 flex items-center justify-center text-[#D99A16] mb-2 shadow-xs">
                      <ActiveIcon size={18} />
                    </div>
                    <span className="font-oswald text-[10px] uppercase tracking-widest text-[#B47B09] font-bold">
                      Stage 0{activeStep.id} / 08
                    </span>
                    <div className="font-oswald text-base sm:text-lg uppercase font-bold text-[#121417] leading-tight mt-0.5">
                      {activeStep.shortName}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* 8 Orbital Nodes */}
              {processSteps.map((step, idx) => {
                const { x, y } = getNodeCoords(idx);
                const leftPct = (x / 520) * 100;
                const topPct = (y / 520) * 100;
                const StepIcon = step.icon;
                const isActive = step.id === activeStepId;
                const isCompleted = step.id < activeStepId;

                return (
                  <button
                    key={step.id}
                    type="button"
                    onMouseEnter={() => {
                      setIsPaused(true);
                      setActiveStepId(step.id);
                    }}
                    onClick={() => {
                      setIsPaused(true);
                      setActiveStepId(step.id);
                    }}
                    style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                    aria-label={`Stage ${step.id}: ${step.name}`}
                    className={`group absolute -translate-x-1/2 -translate-y-1/2 w-[70px] h-[70px] sm:w-[82px] sm:h-[82px] rounded-full flex flex-col items-center justify-center p-1.5 transition-all duration-300 cursor-pointer border ${
                      isActive
                        ? "bg-[#F5B82E] text-black border-[#D99A16] scale-110 shadow-[0_10px_25px_rgba(245,184,46,0.45)] z-20"
                        : isCompleted
                          ? "bg-white text-[#121417] border-[#F5B82E] shadow-md z-10"
                          : "bg-white text-gray-700 border-gray-200 hover:border-[#F5B82E] hover:text-black shadow-sm z-10"
                    }`}
                  >
                    <span
                      className={`text-[9px] font-oswald font-bold px-1.5 py-0.2 rounded-full mb-0.5 ${
                        isActive
                          ? "bg-[#121417] text-[#F5B82E]"
                          : "bg-gray-100 text-gray-600 group-hover:bg-[#121417] group-hover:text-white"
                      }`}
                    >
                      0{step.id}
                    </span>
                    <StepIcon
                      size={15}
                      className={isActive ? "text-black" : "text-[#D99A16]"}
                    />
                    <span className="font-oswald text-[9px] sm:text-[10px] uppercase font-bold tracking-wide leading-tight mt-0.5 text-center line-clamp-1">
                      {step.id === 8 ? "Monitor" : step.shortName}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT: Spacious Stage Engineering Dossier */}
          <div className="lg:col-span-6 relative z-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep.id}
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -14 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="rounded-2xl bg-[#F8F7F3] border border-stone-200/90 p-6 sm:p-8 shadow-sm space-y-6"
              >
                {/* Stage Header */}
                <div className="space-y-2 border-b border-stone-200 pb-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5B82E]/20 border border-[#F5B82E]/40 text-[#9A6704] text-[11px] font-oswald uppercase tracking-widest font-bold">
                      <Sparkles size={11} />
                      Stage 0{activeStep.id} of 08
                    </span>
                    <span className="text-xs font-roboto text-gray-500 font-medium">
                      Turnkey Closed Lifecycle
                    </span>
                  </div>

                  <h2 className="font-oswald text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#121417] pt-1">
                    {activeStep.name}
                  </h2>
                  <p className="font-oswald text-sm sm:text-base uppercase tracking-wide text-[#C2850C] font-semibold">
                    {activeStep.tagline}
                  </p>
                </div>

                {/* Detailed Scope */}
                <p className="font-roboto text-sm sm:text-base text-gray-700 leading-relaxed">
                  {activeStep.description}
                </p>

                {/* Deliverables */}
                <div className="space-y-3">
                  <div className="font-oswald text-xs uppercase tracking-widest text-gray-500 font-bold">
                    Key Deliverables & Engineering Outputs
                  </div>
                  <div className="grid grid-cols-1 gap-2.5">
                    {activeStep.deliverables.map((item, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white border border-gray-200/80 text-sm font-roboto text-[#121417] shadow-2xs"
                      >
                        <CheckCircle2
                          size={16}
                          className="text-[#D99A16] flex-shrink-0"
                        />
                        <span className="font-medium">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Next Stage Continuity Bar */}
                <div className="pt-4 border-t border-stone-200 flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs font-roboto text-gray-600">
                    {activeStep.id === 8 ? (
                      <span>
                        <strong className="text-[#B47B09]">Loop Closes:</strong>{" "}
                        Feeds insights directly back into{" "}
                        <strong className="text-[#121417]">01. Define</strong>
                      </span>
                    ) : (
                      <span>
                        Next in Pipeline:{" "}
                        <strong className="text-[#121417]">
                          0{nextStep.id}. {nextStep.name}
                        </strong>
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#121417] hover:bg-[#F5B82E] text-white hover:text-black font-oswald text-xs uppercase tracking-wider font-bold transition-colors cursor-pointer shadow-sm"
                  >
                    <span>Next: {nextStep.shortName}</span>
                    <ArrowRight size={13} />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Bottom 8-Stage Quick-Jump Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
        {processSteps.map((step) => {
          const isActive = step.id === activeStepId;
          const Icon = step.icon;
          return (
            <button
              key={step.id}
              type="button"
              onClick={() => {
                setIsPaused(true);
                setActiveStepId(step.id);
              }}
              className={`text-left p-3.5 rounded-2xl border transition-all duration-200 cursor-pointer ${
                isActive
                  ? "bg-[#F5B82E] text-black border-[#D99A16] shadow-md -translate-y-0.5"
                  : "bg-white text-gray-700 border-gray-200 hover:border-[#F5B82E] hover:text-black shadow-2xs"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span
                  className={`font-oswald text-[10px] font-bold px-1.5 py-0.5 rounded ${
                    isActive
                      ? "bg-[#121417] text-[#F5B82E]"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  0{step.id}
                </span>
                <Icon
                  size={14}
                  className={isActive ? "text-black" : "text-[#D99A16]"}
                />
              </div>
              <div className="font-oswald text-xs uppercase font-bold tracking-wide truncate">
                {step.name}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
