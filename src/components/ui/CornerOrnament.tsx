import React from "react";

interface CornerOrnamentProps {
  className?: string;
  rotation?: "tl" | "tr" | "bl" | "br";
  size?: "sm" | "md" | "lg";
}

export const CornerOrnament: React.FC<CornerOrnamentProps> = ({
  className = "",
  rotation = "tl",
  size = "md",
}) => {
  let rotationClass = "";
  switch (rotation) {
    case "tr":
      rotationClass = "rotate-90";
      break;
    case "br":
      rotationClass = "rotate-180";
      break;
    case "bl":
      rotationClass = "-rotate-90";
      break;
    case "tl":
    default:
      rotationClass = "rotate-0";
      break;
  }

  let sizePx = "w-8 h-8";
  if (size === "sm") sizePx = "w-5 h-5";
  else if (size === "lg") sizePx = "w-11 h-11";

  return (
    <svg
      viewBox="0 0 40 40"
      className={`${sizePx} ${rotationClass} stroke-current text-hh-yellow fill-none select-none ${className}`}
      aria-hidden="true"
    >
      {/* Outer structural borders */}
      <path d="M 2 38 L 2 2 L 38 2" strokeWidth="2.5" strokeLinecap="square" />
      <path d="M 6 38 L 6 6 L 38 6" strokeWidth="1" strokeOpacity="0.3" />
      
      {/* Geometric symmetrical arcs */}
      <path d="M 2 2 Q 16 16 2 30" strokeWidth="1.5" />
      <path d="M 2 2 Q 16 16 30 2" strokeWidth="1.5" />
      
      {/* Dynamic central pink focal dot */}
      <circle cx="11" cy="11" r="2.5" className="fill-hh-pink stroke-none" />
    </svg>
  );
};
