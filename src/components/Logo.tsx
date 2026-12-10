import React from "react";

interface LogoProps {
  variant?: "dark" | "light";
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({
  variant = "dark",
  className = "",
}) => {
  const isLight = variant === "light";

  return (
    <div className={`inline-flex flex-col select-none ${className}`}>
      <span
        className={`font-serif text-3xl sm:text-4xl font-bold tracking-[0.18em] leading-none ${
          isLight ? "text-white" : "text-navy-900"
        }`}
      >
        TATI
      </span>
      <span
        className={`mt-1.5 text-[9px] sm:text-[10px] font-semibold tracking-[0.26em] uppercase ${
          isLight ? "text-ivory-100/90" : "text-navy-900"
        }`}
      >
        GROWTH CONSULTANTS
      </span>
      <div className="w-full h-[1.5px] bg-gradient-to-r from-gold-400 via-gold-300 to-gold-500 my-1.5" />
      <span
        className={`text-[7.5px] sm:text-[8.5px] font-bold tracking-[0.28em] uppercase ${
          isLight ? "text-gold-300" : "text-gold-600"
        }`}
      >
        STRATEGY. INNOVATION. IMPACT.
      </span>
    </div>
  );
};
