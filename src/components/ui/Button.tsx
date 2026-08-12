import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "accent" | "hacker";
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  children,
  className = "",
  ...props
}) => {
  const baseStyle = "px-5 py-3 font-mono text-xs md:text-sm font-bold uppercase transition-all duration-150 active:translate-x-[2px] active:translate-y-[2px] disabled:opacity-40 disabled:cursor-not-allowed disabled:active:translate-y-0 disabled:active:translate-x-0 cursor-pointer";
  
  let variantStyle = "";
  
  switch (variant) {
    case "primary":
      // Light background, black text, thick borders, yellow offset shadow on hover
      variantStyle = "bg-hh-cream text-hh-black border-2 border-hh-cream hover:bg-hh-black/20 hover:text-hh-cream hover:shadow-[4px_4px_0px_var(--hh-yellow)] active:shadow-none";
      break;
    case "secondary":
      // Transparent, light border, pink offset shadow on hover
      variantStyle = "bg-transparent text-hh-cream border-2 border-hh-cream hover:text-hh-pink hover:border-hh-pink hover:shadow-[4px_4px_0px_var(--hh-pink)] active:shadow-none";
      break;
    case "accent":
      // Pink fill, black text, white offset shadow on hover
      variantStyle = "bg-hh-pink text-hh-black border-2 border-hh-pink hover:bg-hh-black hover:text-hh-pink hover:shadow-[4px_4px_0px_var(--hh-cream)] active:shadow-none";
      break;
    case "hacker":
      // Gold border & text, pink offset shadow on hover
      variantStyle = "bg-transparent text-hh-yellow border-2 border-hh-yellow hover:bg-hh-yellow hover:text-hh-black hover:shadow-[4px_4px_0px_var(--hh-pink)] active:shadow-none";
      break;
  }

  return (
    <button className={`${baseStyle} ${variantStyle} ${className}`} {...props}>
      {children}
    </button>
  );
};
