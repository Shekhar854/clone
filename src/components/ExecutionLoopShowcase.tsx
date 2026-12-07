"use client";

import { useState, useEffect } from "react";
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

export default function ExecutionLoopShowcase() {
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
    processSteps.find((s) => s.id === (activeStepId % processSteps.length) + 1) ||
    processSteps[0];

  const ActiveIcon = activeStep.icon;

  // Geometry for a clean 8-node circular orbital ring inside 520x520 viewBox
  const cx = 260;
  const cy = 260;
  const radius = 196;

  const getNodeCoords = (index: number) => {
    // Start at top (-90 deg) and go clockwise in 45-deg increments
    const angleDeg = -90 + index * 45;
    const angleRad = (angleDeg * Math.PI) / 180;
    return {
      x: cx + radius * Math.cos(angleRad),
      y: cy + radius * Math.sin(angleRad),
      angleDeg,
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

  return (
    <div className="space-y-8">
      {/* Main Split-Stage Container */}
      <div className="rounded-3xl bg-[#14171C] border border-white/10 shadow-[0_30px_90px_-20px_rgba(0,0,0,0.75)] overflow-hidden">
        {/* Top Interactive Toolbar */}
        <div className="px-5 sm:px-8 py-4 border-b border-white/10 bg-[#181C22]/80 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span
              className={`w-2.5 h-2.5 rounded-full ${
                isPaused ? "bg-gray-400" : "bg-[#F5B82E] animate-pulse"
              }`}
            />
            <span className="font-oswald text-xs sm:text-sm uppercase tracking-widest text-white font-bold">
              Closed-Loop Execution Architecture
            </span>
            <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-roboto uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#F5B82E]/15 text-[#F5B82E] border border-[#F5B82E]/30">
              <RotateCw size={10} className={!isPaused ? "animate-spin" : ""} style={{ animationDuration: "8s" }} />
              {isPaused ? "Interactive Manual" : "Auto-Cycling"}
            </span>
          </div>

          {/* Playback & Step Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? "Resume auto-cycle" : "Pause auto-cycle"}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-oswald uppercase tracking-wider text-gray-200 transition-colors cursor-pointer"
            >
              {isPaused ? <Play size={12} className="text-[#F5B82E]" /> : <Pause size={12} className="text-[#F5B82E]" />}
              <span>{isPaused ? "Play" : "Pause"}</span>
            </button>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous execution stage"
                className="p-1.5 rounded-full bg-white/5 hover:bg-[#F5B82E] hover:text-black border border-white/10 text-gray-300 transition-colors cursor-pointer"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next execution stage"
                className="p-1.5 rounded-full bg-white/5 hover:bg-[#F5B82E] hover:text-black border border-white/10 text-gray-300 transition-colors cursor-pointer"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Split Grid: Left Orbital Dial + Right Detailed Dossier */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 p-6 sm:p-10 relative">
          {/* Subtle Background Grid */}
          <div className="absolute inset-0 bg-[radial-gradient(#F5B82E_1px,transparent_1px)] [background-size:28px_28px] opacity-[0.06] pointer-events-none" />

          {/* LEFT: Precision Orbital Ring (Zero Overlap) */}
          <div className="lg:col-span-6 relative z-10 flex items-center justify-center">
            <div className="relative w-full max-w-[460px] aspect-square">
              <svg
                viewBox="0 0 520 520"
                className="w-full h-full overflow-visible select-none"
                role="img"
                aria-label="8-Stage Execution Loop Diagram"
              >
                <defs>
                  <filter id="gold-glow" x="-30%" y="-30%" width="160%" height="160%">
                    <feGaussianBlur stdDeviation="5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Outer subtle guide ring */}
                <circle
                  cx={cx}
                  cy={cy}
                  r={radius + 26}
                  fill="none"
                  stroke="rgba(255,255,255,0.04)"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                />

                {/* Base Orbital Track */}
                <circle
                  cx={cx}
                  cy={cy}
                  r={radius}
                  fill="none"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="3"
                />

                {/* Animated Golden Progress Arc */}
                <circle
                  cx={cx}
                  cy={cy}
                  r={radius}
                  fill="none"
                  stroke="#F5B82E"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  transform={`rotate(-90 ${cx} ${cy})`}
                  filter="url(#gold-glow)"
                  style={{ transition: "stroke-dashoffset 0.55s cubic-bezier(0.22, 1, 0.36, 1)" }}
                />

                {/* Inner subtle ring framing the Center Hub */}
                <circle
                  cx={cx}
                  cy={cy}
                  r={104}
                  fill="#181C23"
                  stroke="rgba(245,184,46,0.25)"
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
                    <div className="w-10 h-10 rounded-full bg-[#F5B82E]/15 border border-[#F5B82E]/40 flex items-center justify-center text-[#F5B82E] mb-2">
                      <ActiveIcon size={18} />
                    </div>
                    <span className="font-oswald text-[10px] uppercase tracking-widest text-[#F5B82E] font-bold">
                      Stage 0{activeStep.id} / 08
                    </span>
                    <div className="font-oswald text-base sm:text-lg uppercase font-bold text-white leading-tight mt-0.5">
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
                        ? "bg-[#F5B82E] text-black border-[#FFE08A] scale-110 shadow-[0_0_28px_rgba(245,184,46,0.55)] z-20"
                        : isCompleted
                          ? "bg-[#1F242D] text-white border-[#F5B82E]/50 hover:border-[#F5B82E] z-10"
                          : "bg-[#181B21] text-gray-300 border-white/15 hover:border-[#F5B82E]/70 hover:text-white z-10"
                    }`}
                  >
                    <span
                      className={`text-[9px] font-oswald font-bold px-1.5 py-0.2 rounded-full mb-0.5 ${
                        isActive
                          ? "bg-black text-[#F5B82E]"
                          : "bg-white/10 text-gray-400 group-hover:text-white"
                      }`}
                    >
                      0{step.id}
                    </span>
                    <StepIcon
                      size={15}
                      className={isActive ? "text-black" : "text-[#F5B82E]"}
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
                className="rounded-2xl bg-[#1A1E26] border border-white/10 p-6 sm:p-8 shadow-xl space-y-6"
              >
                {/* Stage Header */}
                <div className="space-y-2 border-b border-white/10 pb-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5B82E]/15 border border-[#F5B82E]/30 text-[#F5B82E] text-[11px] font-oswald uppercase tracking-widest font-bold">
                      <Sparkles size={11} />
                      Stage 0{activeStep.id} of 08
                    </span>
                    <span className="text-xs font-roboto text-gray-400">
                      Turnkey Closed Lifecycle
                    </span>
                  </div>

                  <h2 className="font-oswald text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white pt-1">
                    {activeStep.name}
                  </h2>
                  <p className="font-oswald text-sm sm:text-base uppercase tracking-wide text-[#F5B82E] font-semibold">
                    {activeStep.tagline}
                  </p>
                </div>

                {/* Detailed Scope */}
                <p className="font-roboto text-sm sm:text-base text-gray-300 leading-relaxed">
                  {activeStep.description}
                </p>

                {/* Deliverables */}
                <div className="space-y-3">
                  <div className="font-oswald text-xs uppercase tracking-widest text-gray-400 font-bold">
                    Key Deliverables & Engineering Outputs
                  </div>
                  <div className="grid grid-cols-1 gap-2.5">
                    {activeStep.deliverables.map((item, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#12151B] border border-white/10 text-sm font-roboto text-gray-100"
                      >
                        <CheckCircle2
                          size={16}
                          className="text-[#F5B82E] flex-shrink-0"
                        />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Next Stage Continuity Bar */}
                <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs font-roboto text-gray-400">
                    {activeStep.id === 8 ? (
                      <span>
                        <strong className="text-[#F5B82E]">Loop Closes:</strong>{" "}
                        Feeds insights directly back into{" "}
                        <strong className="text-white">01. Define</strong>
                      </span>
                    ) : (
                      <span>
                        Next in Pipeline:{" "}
                        <strong className="text-white">
                          0{nextStep.id}. {nextStep.name}
                        </strong>
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F5B82E] hover:bg-white text-black font-oswald text-xs uppercase tracking-wider font-bold transition-colors cursor-pointer"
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
                  ? "bg-[#F5B82E] text-black border-[#F5B82E] shadow-lg -translate-y-0.5"
                  : "bg-[#16191F] text-gray-300 border-white/10 hover:border-[#F5B82E]/50 hover:text-white"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span
                  className={`font-oswald text-[10px] font-bold px-1.5 py-0.5 rounded ${
                    isActive
                      ? "bg-black text-[#F5B82E]"
                      : "bg-white/10 text-gray-400"
                  }`}
                >
                  0{step.id}
                </span>
                <Icon
                  size={14}
                  className={isActive ? "text-black" : "text-[#F5B82E]"}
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
