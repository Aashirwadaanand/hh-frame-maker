import React from "react";
import { Move, RotateCcw } from "lucide-react";
import type { PhotoSettings } from "../../types/builder";
import { CornerOrnament } from "../ui/CornerOrnament";

interface PhotoAdjusterProps {
  photoUrl: string;
  settings: PhotoSettings;
  onChange: (settings: PhotoSettings) => void;
}

export const PhotoAdjuster: React.FC<PhotoAdjusterProps> = ({
  photoUrl,
  settings,
  onChange,
}) => {
  const handleZoomChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange({ ...settings, zoom: parseFloat(e.target.value) });
  };

  const handleXChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange({ ...settings, x: parseInt(e.target.value) });
  };

  const handleYChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange({ ...settings, y: parseInt(e.target.value) });
  };

  const handleReset = () => {
    onChange({ zoom: 1.0, x: 0, y: 0 });
  };

  return (
    <div className="flex flex-col gap-4 w-full max-w-sm mx-auto bg-hh-black/35 border border-hh-yellow/35 p-5 md:p-6 shadow-xl relative">
      {/* Symmetrical Corner Ornaments */}
      <CornerOrnament rotation="tl" className="absolute -top-1 -left-1 z-10" size="sm" />
      <CornerOrnament rotation="tr" className="absolute -top-1 -right-1 z-10" size="sm" />
      <CornerOrnament rotation="bl" className="absolute -bottom-1 -left-1 z-10" size="sm" />
      <CornerOrnament rotation="br" className="absolute -bottom-1 -right-1 z-10" size="sm" />

      <div className="flex items-center justify-between">
        <span className="font-mono text-xs text-hh-yellow uppercase tracking-widest flex items-center gap-1.5 font-bold">
          <Move className="w-3.5 h-3.5 text-hh-yellow" />
          ADJUST PORTRAIT
        </span>
        <button
          type="button"
          onClick={handleReset}
          className="font-mono text-[10px] text-hh-pink hover:text-hh-pink/85 uppercase tracking-wider flex items-center gap-1 cursor-pointer transition-colors"
        >
          <RotateCcw className="w-3 h-3" />
          RESET
        </button>
      </div>

      {/* Preview Viewport Frame */}
      <div className="relative aspect-square w-full bg-hh-black border-[3px] double border-hh-yellow/50 overflow-hidden flex items-center justify-center select-none">
        
        {/* Goa-style Crop frame overlay */}
        <div className="absolute inset-4 border border-hh-yellow/20 pointer-events-none z-10">
          {/* Subtle crosshairs */}
          <div className="absolute top-1/2 left-0 right-0 border-t border-dashed border-hh-yellow/10" />
          <div className="absolute left-1/2 top-0 bottom-0 border-l border-dashed border-hh-yellow/10" />
        </div>

        {/* Adjusted Image */}
        <div className="w-full h-full relative flex items-center justify-center">
          <img
            src={photoUrl}
            alt="Adjustable portrait"
            className="max-w-none origin-center transition-transform duration-75 select-none pointer-events-none"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(${settings.zoom}) translate(${settings.x}%, ${settings.y}%)`,
            }}
          />
        </div>

        {/* Technical corner indicators */}
        <div className="absolute top-2 left-2 font-mono text-[8px] text-hh-yellow/60">
          [ALIGNMENT_GRID]
        </div>
        <div className="absolute bottom-2 right-2 font-mono text-[8px] text-hh-cream/30">
          Z:{settings.zoom.toFixed(1)}x X:{settings.x}% Y:{settings.y}%
        </div>
      </div>

      {/* Adjusters Container */}
      <div className="p-4 border border-hh-yellow/15 bg-hh-green/20 flex flex-col gap-4">
        {/* Zoom */}
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between font-mono text-[10px] text-hh-cream/70 uppercase">
            <span>ZOOM</span>
            <span className="text-hh-yellow font-bold">{settings.zoom.toFixed(2)}x</span>
          </div>
          <input
            type="range"
            min="1.0"
            max="3.0"
            step="0.05"
            value={settings.zoom}
            onChange={handleZoomChange}
            className="w-full cursor-pointer"
          />
        </div>

        {/* Panning Controls */}
        <div className="grid grid-cols-2 gap-4">
          {/* Pan X */}
          <div className="flex flex-col gap-1">
            <div className="flex items-center justify-between font-mono text-[10px] text-hh-cream/70 uppercase">
              <span>PAN X</span>
              <span className="text-hh-yellow font-bold">{settings.x}%</span>
            </div>
            <input
              type="range"
              min="-100"
              max="100"
              step="1"
              value={settings.x}
              onChange={handleXChange}
              className="w-full cursor-pointer"
            />
          </div>

          {/* Pan Y */}
          <div className="flex flex-col gap-1">
            <div className="flex items-center justify-between font-mono text-[10px] text-hh-cream/70 uppercase">
              <span>PAN Y</span>
              <span className="text-hh-pink font-bold">{settings.y}%</span>
            </div>
            <input
              type="range"
              min="-100"
              max="100"
              step="1"
              value={settings.y}
              onChange={handleYChange}
              className="w-full cursor-pointer pan-y-slider"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
