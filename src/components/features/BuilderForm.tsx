import React from "react";
import { Input } from "../ui/Input";
import { Button } from "../ui/Button";
import { CornerOrnament } from "../ui/CornerOrnament";

interface BuilderFormProps {
  name: string;
  role: string;
  selectedStack: string[];
  onNameChange: (name: string) => void;
  onRoleChange: (role: string) => void;
  onStackToggle: (tag: string) => void;
  onSubmit: () => void;
  onBack: () => void;
}

const PRESET_ROLES = [
  "Developer",
  "Designer",
  "Product",
  "Founder",
  "AI Builder",
  "Other"
];

const PRESET_STACKS = [
  "Rust", "Go", "C++", "Solidity",
  "React", "TypeScript", "Next.js", "Svelte",
  "Python", "PyTorch", "LLM", "OpenAI",
  "Figma", "Tailwind"
];

export const BuilderForm: React.FC<BuilderFormProps> = ({
  name,
  role,
  selectedStack,
  onNameChange,
  onRoleChange,
  onStackToggle,
  onSubmit,
  onBack,
}) => {
  const isFormValid = name.trim().length > 0 && role.length > 0 && selectedStack.length > 0;

  return (
    <div className="flex flex-col gap-6 w-full max-w-sm mx-auto p-1 bg-hh-black/35 border border-hh-yellow/35 p-5 md:p-6 shadow-xl relative">
      {/* Symmetrical Corner Ornaments */}
      <CornerOrnament rotation="tl" className="absolute -top-1 -left-1 z-10" size="sm" />
      <CornerOrnament rotation="tr" className="absolute -top-1 -right-1 z-10" size="sm" />
      <CornerOrnament rotation="bl" className="absolute -bottom-1 -left-1 z-10" size="sm" />
      <CornerOrnament rotation="br" className="absolute -bottom-1 -right-1 z-10" size="sm" />

      <div>
        <h3 className="font-display text-xl font-bold text-hh-yellow uppercase tracking-wider mb-1">
          BUILDER ATTRIBUTES
        </h3>
        <p className="font-mono text-[9px] text-hh-cream/50 uppercase tracking-widest leading-relaxed">
          Configure credentials for your event identity artifact.
        </p>
      </div>

      {/* Name Input */}
      <Input
        label="BUILDER NAME"
        id="builder-name"
        type="text"
        placeholder="Enter name or alias"
        value={name}
        onChange={(e) => onNameChange(e.target.value)}
        maxLength={30}
        className="focus:border-hh-yellow!"
      />

      {/* Role Picker */}
      <div className="flex flex-col gap-2">
        <span className="font-mono text-[10px] md:text-xs text-hh-cream/60 uppercase tracking-widest">
          PRIMARY ROLE
        </span>
        <div className="grid grid-cols-3 gap-2">
          {PRESET_ROLES.map((r) => {
            const isSelected = role === r;
            return (
              <button
                key={r}
                type="button"
                onClick={() => onRoleChange(r)}
                className={`px-2.5 py-2 font-mono text-[10px] md:text-xs font-bold uppercase transition-all border-2 cursor-pointer ${
                  isSelected
                    ? "bg-hh-yellow text-hh-black border-hh-yellow"
                    : "bg-hh-green text-hh-cream/80 border-hh-yellow/20 hover:border-hh-yellow/60"
                }`}
              >
                {r}
              </button>
            );
          })}
        </div>
      </div>

      {/* Stack Picker */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] md:text-xs text-hh-cream/60 uppercase tracking-widest">
            TECH STACK
          </span>
          <span className="font-mono text-[9px] text-hh-yellow/60 font-bold">
            SELECT 1 TO 4
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          {PRESET_STACKS.map((tag) => {
            const isSelected = selectedStack.includes(tag);
            return (
              <button
                key={tag}
                type="button"
                onClick={() => onStackToggle(tag)}
                className={`px-2.5 py-1.5 font-mono text-[9px] md:text-[10px] uppercase border cursor-pointer transition-all ${
                  isSelected
                    ? "bg-hh-yellow text-hh-black border-hh-yellow font-bold"
                    : "bg-hh-green text-hh-cream/60 border-hh-yellow/10 hover:border-hh-yellow/40"
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex gap-3 mt-4">
        <Button
          variant="secondary"
          onClick={onBack}
          className="flex-1"
        >
          BACK
        </Button>
        <Button
          variant={isFormValid ? "accent" : "primary"}
          onClick={onSubmit}
          disabled={!isFormValid}
          className="flex-1"
        >
          GENERATE
        </Button>
      </div>
    </div>
  );
};
