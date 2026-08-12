import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  className = "",
  id,
  ...props
}) => {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <label htmlFor={id} className="font-mono text-[10px] md:text-xs text-hh-cream/60 uppercase tracking-widest">
          {label}
        </label>
      )}
      <input
        id={id}
        className={`bg-hh-black/50 border-2 border-hh-cream/20 px-4 py-3 text-hh-cream font-sans text-sm placeholder-hh-cream/30 focus:border-hh-green focus:bg-hh-black transition-all ${
          error ? "border-hh-pink focus:border-hh-pink" : ""
        } ${className}`}
        {...props}
      />
      {error && (
        <span className="font-mono text-[10px] text-hh-pink mt-0.5 uppercase">
          {error}
        </span>
      )}
    </div>
  );
};
