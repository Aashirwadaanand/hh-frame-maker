import React from "react";
import { FloralMark } from "./FloralMark";

interface DecorativeDividerProps {
  className?: string;
}

export const DecorativeDivider: React.FC<DecorativeDividerProps> = ({
  className = "my-4",
}) => {
  return (
    <div className={`w-full flex items-center justify-center gap-3 ${className}`}>
      <div className={`flex-1 h-[1.5px] border-t border-dashed border-hh-yellow/20`} />
      <FloralMark size="sm" />
      <div className={`flex-1 h-[1.5px] border-t border-dashed border-hh-yellow/20`} />
    </div>
  );
};
