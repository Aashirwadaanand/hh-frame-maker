import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: "green" | "yellow" | "pink" | "cream" | "default";
}

export const Card: React.FC<CardProps> = ({
  children,
  className = "",
  variant = "default"
}) => {
  let borderStyle = "border-hh-cream/20";
  
  switch (variant) {
    case "green":
      borderStyle = "border-hh-green";
      break;
    case "yellow":
      borderStyle = "border-hh-yellow";
      break;
    case "pink":
      borderStyle = "border-hh-pink";
      break;
    case "cream":
      borderStyle = "border-hh-cream";
      break;
    case "default":
      borderStyle = "border-hh-cream/20";
      break;
  }

  return (
    <div className={`border-2 ${borderStyle} bg-hh-black/80 p-5 md:p-6 relative ${className}`}>
      {/* Decorative corner ticks for technical feel */}
      <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-hh-green/40 -translate-x-[2px] -translate-y-[2px]" />
      <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-hh-green/40 translate-x-[2px] -translate-y-[2px]" />
      <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-hh-green/40 -translate-x-[2px] translate-y-[2px]" />
      <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-hh-green/40 translate-x-[2px] translate-y-[2px]" />
      
      {children}
    </div>
  );
};
