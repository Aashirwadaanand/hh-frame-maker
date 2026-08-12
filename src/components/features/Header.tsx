import React from "react";

export const Header: React.FC = () => {
  return (
    <header className="w-full py-4 bg-hh-black/20 border-b border-hh-yellow/20 px-6">
      <div className="max-w-5xl mx-auto flex items-center justify-between">
        
        {/* Left Side: Brand Logo and Date */}
        <div className="flex flex-col text-left">
          <div className="flex items-baseline gap-2">
            <h1 className="font-display text-base md:text-lg font-bold tracking-[0.2em] text-hh-yellow uppercase">
              HH GOA <span className="text-hh-cream">2026</span>
            </h1>
            <span className="font-serif italic text-xs text-hh-pink font-semibold">
              गोवा
            </span>
          </div>
          <span className="font-mono text-[9px] text-hh-cream/50 tracking-widest mt-0.5 uppercase">
            GOA, INDIA // 28 — 31 OCT 2026
          </span>
        </div>
        
        {/* Right Side: Identity Builder Badge */}
        <div>
          <span className="font-mono text-[9px] md:text-[10px] px-3 py-1 border border-hh-yellow/35 text-hh-yellow bg-hh-yellow/5 tracking-[0.2em] uppercase font-bold">
            IDENTITY BUILDER
          </span>
        </div>

      </div>
    </header>
  );
};
