import React from "react";

interface FloralMarkProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

export const FloralMark: React.FC<FloralMarkProps> = ({
  className = "",
  size = "md",
}) => {
  let sizeClass = "w-5 h-5";
  if (size === "sm") sizeClass = "w-3.5 h-3.5";
  else if (size === "lg") sizeClass = "w-7 h-7";

  return (
    <svg
      viewBox="0 0 100 100"
      className={`${sizeClass} fill-current select-none ${className}`}
      aria-hidden="true"
    >
      {/* Left pink petal */}
      <path
        d="M 50,55 C 20,40 10,55 25,75 C 40,95 50,55 50,55 Z"
        className="text-hh-pink"
      />
      {/* Right pink petal */}
      <path
        d="M 50,55 C 80,40 90,55 75,75 C 60,95 50,55 50,55 Z"
        className="text-hh-pink"
      />
      {/* Center top pink petal */}
      <path
        d="M 50,55 C 30,20 50,5 50,5 C 50,5 70,20 50,55 Z"
        className="text-hh-pink"
      />
      {/* Center yellow pistil */}
      <circle cx="50" cy="55" r="10" className="text-hh-yellow" />
    </svg>
  );
};
