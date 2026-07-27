import React from "react";

interface VerariLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  showText?: boolean;
  showSubtitle?: boolean;
  variant?: "light" | "dark";
  onClick?: () => void;
}

export const VerariLogo: React.FC<VerariLogoProps> = ({
  className = "",
  size = "md",
  showText = true,
  showSubtitle = true,
  variant = "dark",
  onClick,
}) => {
  // Dimensions based on size with responsive fallbacks
  const iconDimensions = {
    sm: "w-7 h-7 sm:w-8 sm:h-8",
    md: "w-8 h-8 sm:w-10 sm:h-10",
    lg: "w-12 h-12 sm:w-14 sm:h-14",
    xl: "w-16 h-16 sm:w-20 sm:h-20",
  }[size];

  const textSizes = {
    sm: "text-xs sm:text-base",
    md: "text-base sm:text-xl",
    lg: "text-lg sm:text-2xl",
    xl: "text-2xl sm:text-4xl",
  }[size];

  return (
    <div
      onClick={onClick}
      className={`inline-flex items-center gap-2 select-none ${onClick ? "cursor-pointer" : ""} ${className}`}
    >
      {/* VERARI Iconic "V" SVG */}
      <div className={`relative shrink-0 ${iconDimensions} flex items-center justify-center`}>
        <svg
          viewBox="0 0 200 200"
          className="w-full h-full drop-shadow-md"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Blue Gradient for Left Wing */}
            <linearGradient id="v-blue-grad" x1="20" y1="30" x2="110" y2="170" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0284C7" />
              <stop offset="50%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#00D2FF" />
            </linearGradient>

            {/* Green Gradient for Right Wing */}
            <linearGradient id="v-green-grad" x1="90" y1="160" x2="170" y2="40" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#059669" />
              <stop offset="40%" stopColor="#10B981" />
              <stop offset="100%" stopColor="#84CC16" />
            </linearGradient>

            {/* Subtle Inner Shadow/Highlight Gradient */}
            <linearGradient id="v-overlay-blue" x1="30" y1="40" x2="90" y2="130" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#1E3A8A" stopOpacity="0.3" />
            </linearGradient>
          </defs>

          {/* Left Wing (Blue Ribbon V-stroke) */}
          <path
            d="M 32 50 C 30 46, 45 42, 68 42 C 90 42, 95 65, 102 95 L 115 142 C 117 150, 110 156, 102 154 L 80 150 C 72 148, 68 140, 64 128 L 38 68 C 34 58, 32 52, 32 50 Z"
            fill="url(#v-blue-grad)"
          />
          <path
            d="M 32 50 C 38 48, 68 42, 78 48 L 105 130 C 100 148, 85 148, 75 140 L 38 68 Z"
            fill="url(#v-overlay-blue)"
          />

          {/* Right Wing (Green Ribbon V-stroke) */}
          <path
            d="M 98 148 C 106 156, 118 152, 122 142 L 165 52 C 168 45, 160 40, 150 42 C 138 44, 130 54, 124 68 L 102 118 Z"
            fill="url(#v-green-grad)"
          />

          {/* Digital Pixel Matrix Blocks at Top Right of Green Ribbon */}
          {/* Main top pixels */}
          <rect x="156" y="24" width="10" height="10" rx="1.5" fill="#84CC16" />
          <rect x="142" y="32" width="10" height="10" rx="1.5" fill="#84CC16" />
          <rect x="156" y="38" width="10" height="10" rx="1.5" fill="#10B981" />
          <rect x="170" y="38" width="10" height="10" rx="1.5" fill="#84CC16" />
          <rect x="142" y="46" width="10" height="10" rx="1.5" fill="#059669" />
          <rect x="156" y="52" width="10" height="10" rx="1.5" fill="#10B981" />
          <rect x="170" y="52" width="8" height="8" rx="1" fill="#84CC16" />
          <rect x="156" y="66" width="6" height="6" rx="1" fill="#047857" />
        </svg>
      </div>

      {/* Brand Typography */}
      {showText && (
        <div className="flex flex-col justify-center">
          <div className="flex items-center gap-1 leading-none">
            <span
              className={`font-black tracking-tight ${textSizes} ${
                variant === "dark" ? "text-white" : "text-slate-900"
              }`}
              style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
            >
              VERARI
            </span>
            <span className={`font-black tracking-tight ${textSizes} text-cyan-500`}>
              AutoSmart
            </span>
          </div>

          {showSubtitle && (
            <span className="text-[9px] sm:text-[10px] text-slate-400 font-mono tracking-wide mt-0.5 hidden xs:block">
              www.verari.com.br
            </span>
          )}
        </div>
      )}
    </div>
  );
};
