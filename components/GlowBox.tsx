import React from "react";

export interface TGlowBox {
  color: string;
  icon: React.ReactNode;
  title: string;
}

export const GlowBox = ({ color, icon, title }: TGlowBox) => {
  return (
    <div className="group relative flex flex-col items-center justify-center">
      {/* Tooltip Title */}
      {title && (
        <div className="absolute bottom-full mb-3 opacity-0 translate-y-1.5 scale-95 group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100 transition-all duration-200 ease-out px-3 py-1.5 text-[0.8rem] font-semibold whitespace-nowrap bg-white text-black rounded-full shadow-lg pointer-events-none select-none z-20">
          {title}
        </div>
      )}

      {/* Subtle Ambient Outer Glow */}
      <div
        className="absolute inset-0 rounded-lg blur-sm opacity-10 group-hover:opacity-45 transition-opacity duration-300 pointer-events-none"
        style={{ backgroundColor: color }}
      />

      {/* The Glow Box */}
      <div
        style={{ "--clr": color } as React.CSSProperties}
        className="relative h-16 w-16 flex items-center justify-center rounded-lg overflow-hidden bg-[#0a0a0a] border border-[#222328] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]
                   shadow-[inset_0px_0px_5px_0px_var(--clr),0_0_12px_rgba(0,0,0,0.6)]
                   hover:shadow-[inset_0px_0px_12px_0px_var(--clr),0_0_24px_var(--clr)]
                   hover:border-[color:var(--clr)]/70
                   hover:-translate-y-1.5 hover:scale-105 cursor-pointer"
      >
        {/* Diagonal Sheen Sweep on Hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/15 to-transparent -skew-x-12"
        />

        {/* Bottom Glow */}
        <div
          className="absolute -bottom-1/2 h-3/4 w-3/4 rounded-full blur-lg transition-all duration-300 opacity-15 group-hover:-bottom-1/3 group-hover:opacity-55"
          style={{ backgroundColor: "var(--clr)" }}
        />

        {/* Center Glow */}
        <div
          className="absolute h-1/2 w-1/2 rounded-full blur-md opacity-45 group-hover:opacity-65 transition-opacity duration-300"
          style={{ backgroundColor: "var(--clr)" }}
        />

        {/* Icon */}
        <div className="relative z-10 flex items-center justify-center text-white transition-transform duration-300 group-hover:scale-110 [&>svg]:w-8 [&>svg]:h-8 group-hover:drop-shadow-[0_0_6px_var(--clr)]">
          {icon}
        </div>
      </div>
    </div>
  );
};
