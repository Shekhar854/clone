import React from "react";

interface LogoProps {
  variant?: "dark" | "light";
  className?: string;
}

export default function SignageGroupLogo({ variant = "light", className = "" }: LogoProps) {
  const isLight = variant === "light";
  const textColor = isLight ? "text-white" : "text-[#121417]";
  const emblemSColor = isLight ? "#FFFFFF" : "#121417";
  const emblemGColor = "#F5B82E";

  return (
    <div className={`inline-flex items-center gap-2 sm:gap-3 font-oswald font-bold uppercase tracking-wider ${className}`}>
      {/* SG Emblem Icon */}
      <svg className="w-8 h-7 sm:w-10 sm:h-8 flex-shrink-0" viewBox="0 0 120 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M35 15 H10 C5 15 5 35 25 40 C45 45 45 65 35 65 H10"
          stroke={emblemSColor}
          strokeWidth="14"
          strokeLinecap="square"
          strokeLinejoin="miter"
          fill="none"
        />
        <path
          d="M100 25 C100 15 80 15 65 15 C45 15 45 65 65 65 C85 65 100 65 100 40 H75"
          stroke={emblemGColor}
          strokeWidth="14"
          strokeLinecap="square"
          strokeLinejoin="miter"
          fill="none"
        />
      </svg>

      {/* Typography */}
      <div className={`flex flex-col leading-none font-oswald ${textColor}`}>
        <span className="text-base sm:text-xl font-extrabold tracking-wider">SIGNAGE</span>
        <span className="text-[10px] sm:text-xs font-semibold tracking-[0.25em] text-[#F5B82E]">GROUP</span>
      </div>
    </div>
  );
}
