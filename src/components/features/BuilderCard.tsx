import React from "react";
import type { BuilderData } from "../../types/builder";
import { CornerOrnament } from "../ui/CornerOrnament";
import { FloralMark } from "../ui/FloralMark";

interface BuilderCardProps {
  data: BuilderData;
  photoUrl: string | null;
}

export const BuilderCard: React.FC<BuilderCardProps> = ({ data, photoUrl }) => {
  const { name, role, stack, photoSettings, generatedTitle } = data;

  const getBuilderId = (str: string) => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    const idNum = Math.abs(hash % 9000) + 1000;
    return `HHG26-${idNum}`;
  };

  const builderId = getBuilderId(name);

  return (
    <div className="w-full max-w-[280px] min-[360px]:max-w-[320px] min-[400px]:max-w-sm mx-auto aspect-[3/4] bg-hh-green border-4 double border-hh-yellow p-4 flex flex-col justify-between relative overflow-hidden select-none shadow-2xl">
      
      {/* Inner decorative layout border */}
      <div className="absolute inset-1.5 border border-hh-yellow/10 pointer-events-none" />
      
      {/* Symmetrical Corner Ornaments */}
      <CornerOrnament rotation="tl" className="absolute -top-1.5 -left-1.5" size="sm" />
      <CornerOrnament rotation="tr" className="absolute -top-1.5 -right-1.5" size="sm" />
      <CornerOrnament rotation="bl" className="absolute -bottom-1.5 -left-1.5" size="sm" />
      <CornerOrnament rotation="br" className="absolute -bottom-1.5 -right-1.5" size="sm" />

      {/* Card Header (Restrained event context) */}
      <div className="flex items-center justify-between border-b-2 border-hh-yellow/30 pb-2 z-10">
        <div className="flex flex-col text-left">
          <div className="flex items-baseline gap-1.5">
            <span className="font-display text-[10px] font-bold text-hh-yellow tracking-[0.2em] uppercase">
              HH GOA <span className="text-hh-cream">2026</span>
            </span>
            <span className="font-serif italic text-[9px] text-hh-pink font-semibold">
              गोवा
            </span>
          </div>
          <span className="font-mono text-[7px] text-hh-cream/50 tracking-wider">
            28 — 31 OCT 2026
          </span>
        </div>
        <span className="font-mono text-[9px] text-hh-yellow font-bold tracking-widest bg-hh-yellow/5 px-2 py-0.5 border border-hh-yellow/20">
          {builderId}
        </span>
      </div>

      {/* Main Image Frame (The centerpiece) */}
      <div className="relative flex-1 my-3 border-[3px] double border-hh-yellow/60 overflow-hidden bg-hh-black flex items-center justify-center">
        {photoUrl ? (
          <img
            src={photoUrl}
            alt={name}
            className="w-full h-full object-cover pointer-events-none"
            style={{
              transform: `scale(${photoSettings.zoom}) translate(${photoSettings.x}%, ${photoSettings.y}%)`,
              transformOrigin: "center center",
            }}
          />
        ) : (
          <div className="font-mono text-[9px] text-hh-yellow/40 uppercase">
            [NO_PORTRAIT_MOUNTED]
          </div>
        )}

        {/* Framing border accents inside image box */}
        <div className="absolute inset-1.5 border border-hh-yellow/15 pointer-events-none" />
      </div>

      {/* Card Footer (Metadata & Text layers) */}
      <div className="flex flex-col gap-2.5 text-left bg-hh-green z-10">
        
        {/* Name & Title */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-col gap-0.5">
            <h2 className="font-display text-xl min-[360px]:text-2xl tracking-wide leading-none text-hh-yellow uppercase break-words">
              {name || "ANONYMOUS BUILDER"}
            </h2>
            <span className="font-mono text-[9px] min-[360px]:text-[10px] font-bold text-hh-pink tracking-wider leading-none uppercase">
              {generatedTitle}
            </span>
          </div>
          <FloralMark className="w-5 h-5 shrink-0 mt-0.5" />
        </div>

        {/* Role & Tech Stacks bar */}
        <div className="flex items-end justify-between border-t border-hh-yellow/20 pt-2 text-xs gap-3">
          <div className="flex flex-col gap-1 text-left flex-1">
            <span className="font-mono text-[7px] text-hh-cream/30 tracking-wider uppercase leading-none">
              TECH STACKS
            </span>
            <div className="flex flex-wrap gap-1">
              {stack.slice(0, 3).map((tech, idx) => (
                <span
                  key={idx}
                  className="font-mono text-[8px] px-1.5 py-0.5 border border-hh-yellow/10 bg-hh-black/20 text-hh-cream/70"
                >
                  {tech}
                </span>
              ))}
              {stack.length === 0 && (
                <span className="font-mono text-[8px] text-hh-cream/30">—</span>
              )}
            </div>
          </div>
          
          <div className="flex flex-col text-right items-end gap-1 shrink-0">
            <span className="font-mono text-[7px] text-hh-cream/30 tracking-wider uppercase leading-none">
              DISCIPLINE
            </span>
            <span className="font-mono text-[9px] font-bold text-hh-cream uppercase bg-hh-yellow/10 border border-hh-yellow/20 px-1.5 py-0.5">
              {role || "BUILDER"}
            </span>
          </div>
        </div>

        {/* Miniature Goa landscape strip spanning bottom of vertical card */}
        <div className="w-full mt-0.5">
          <svg viewBox="0 0 100 16" className="w-full h-5 text-hh-yellow fill-current opacity-70">
            <line x1="0" y1="13" x2="100" y2="13" stroke="currentColor" strokeWidth="0.5" />
            
            {/* Goan Houses */}
            <rect x="42" y="8" width="7" height="5" stroke="currentColor" strokeWidth="0.4" fill="none" />
            <polygon points="40.5,8 45.5,4 50.5,8" stroke="currentColor" strokeWidth="0.4" fill="none" />
            
            <rect x="50" y="9" width="5" height="4" stroke="currentColor" strokeWidth="0.4" fill="none" />
            <polygon points="49,9 52.5,6 56,9" stroke="currentColor" strokeWidth="0.4" fill="none" />

            {/* Small Palm Tree left */}
            <g transform="translate(25, 13)">
              <path d="M 0 0 Q -2 -7 -3 -11" stroke="currentColor" strokeWidth="0.5" />
              <path d="M -3 -11 Q -7 -10 -9 -12" stroke="var(--hh-pink)" strokeWidth="0.3" />
              <path d="M -3 -11 Q -6 -13 -7 -16" stroke="var(--hh-pink)" strokeWidth="0.3" />
              <path d="M -3 -11 Q 0 -12 3 -14" stroke="var(--hh-pink)" strokeWidth="0.3" />
              <path d="M -3 -11 Q 2 -10 4 -7" stroke="var(--hh-pink)" strokeWidth="0.3" />
            </g>

            {/* Small Palm Tree right */}
            <g transform="translate(75, 13)">
              <path d="M 0 0 Q 2 -7 3 -11" stroke="currentColor" strokeWidth="0.5" />
              <path d="M 3 -11 Q -1 -10 -3 -7" stroke="currentColor" strokeWidth="0.3" />
              <path d="M 3 -11 Q 0 -12 -3 -14" stroke="currentColor" strokeWidth="0.3" />
              <path d="M 3 -11 Q 5 -13 6 -16" stroke="currentColor" strokeWidth="0.3" />
              <path d="M 3 -11 Q 7 -10 9 -12" stroke="currentColor" strokeWidth="0.3" />
            </g>
          </svg>
        </div>

      </div>

    </div>
  );
};
