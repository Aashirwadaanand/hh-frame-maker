import React from "react";

interface GoaLandscapeProps {
  className?: string;
}

export const GoaLandscape: React.FC<GoaLandscapeProps> = ({ className = "" }) => {
  return (
    <svg
      viewBox="0 0 400 160"
      width="100%"
      height="100%"
      className={`w-full h-auto select-none ${className}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Background fill to blend with main canvas */}
      <rect width="400" height="160" fill="transparent" />

      {/* Sun */}
      <circle cx="200" cy="115" r="40" className="fill-hh-yellow" />
      
      {/* Sun rays */}
      <line x1="200" y1="65" x2="200" y2="50" className="stroke-hh-yellow" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="160" y1="80" x2="148" y2="68" className="stroke-hh-yellow" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="240" y1="80" x2="252" y2="68" className="stroke-hh-yellow" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="130" y1="105" x2="115" y2="100" className="stroke-hh-yellow" strokeWidth="2" strokeLinecap="round" />
      <line x1="270" y1="105" x2="285" y2="100" className="stroke-hh-yellow" strokeWidth="2" strokeLinecap="round" />

      {/* Mountains / Hills in background */}
      <path
        d="M -10 120 Q 80 80 170 120 Q 250 85 330 120 Q 370 100 410 120"
        className="stroke-hh-yellow/40"
        strokeWidth="2"
        fill="none"
      />

      {/* Ocean waves / Horizon line */}
      <path
        d="M -10 120 Q 90 115 190 120 T 410 120 L 410 165 L -10 165 Z"
        className="fill-hh-black stroke-hh-yellow/50"
        strokeWidth="1.5"
      />
      <path
        d="M -10 135 Q 90 130 190 135 T 410 135 L 410 165 L -10 165 Z"
        className="fill-hh-green/60"
      />
      <path
        d="M -10 148 Q 90 144 190 148 T 410 148 L 410 165 L -10 165 Z"
        className="fill-hh-black"
      />

      {/* Palm Tree Left (Pink leaves inspired by Reference 2 & 3 palette) */}
      <g transform="translate(50, 130)">
        {/* Curved trunk */}
        <path d="M 0 0 Q -12 -35 -15 -70" fill="none" className="stroke-hh-cream" strokeWidth="3.5" strokeLinecap="round" />
        {/* Palm fronds */}
        <path d="M -15 -70 Q -38 -62 -50 -75" fill="none" className="stroke-hh-pink" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M -15 -70 Q -32 -88 -42 -105" fill="none" className="stroke-hh-pink" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M -15 -70 Q -8 -82 10 -85" fill="none" className="stroke-hh-pink" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M -15 -70 Q 8 -65 20 -50" fill="none" className="stroke-hh-pink" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M -15 -70 Q -22 -55 -32 -40" fill="none" className="stroke-hh-pink" strokeWidth="2.5" strokeLinecap="round" />
      </g>

      {/* Palm Tree Right (Golden leaves) */}
      <g transform="translate(340, 135)">
        {/* Trunk */}
        <path d="M 0 0 Q 10 -30 12 -65" fill="none" className="stroke-hh-cream" strokeWidth="3.5" strokeLinecap="round" />
        {/* Fronds */}
        <path d="M 12 -65 Q 32 -57 42 -70" fill="none" className="stroke-hh-yellow" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M 12 -65 Q 24 -82 32 -98" fill="none" className="stroke-hh-yellow" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M 12 -65 Q 5 -75 -12 -80" fill="none" className="stroke-hh-yellow" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M 12 -65 Q -8 -60 -18 -45" fill="none" className="stroke-hh-yellow" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M 12 -65 Q 15 -52 22 -38" fill="none" className="stroke-hh-yellow" strokeWidth="2.5" strokeLinecap="round" />
      </g>
    </svg>
  );
};
