import React, { useState, useRef } from "react";
import { Upload, Loader2, AlertCircle } from "lucide-react";
import { processAndConvertToDataUrl } from "../../lib/imageProcessing";
import { GoaLandscape } from "../ui/GoaLandscape";
import { CornerOrnament } from "../ui/CornerOrnament";
import { FloralMark } from "../ui/FloralMark";

interface PhotoUploadProps {
  onPhotoSelected: (dataUrl: string) => void;
}

export const PhotoUpload: React.FC<PhotoUploadProps> = ({ onPhotoSelected }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isConverting, setIsConverting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    setError(null);

    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      await processFile(files[0]);
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      await processFile(files[0]);
    }
  };

  const processFile = async (file: File) => {
    setError(null);
    const validExtensions = ["jpg", "jpeg", "png", "heic", "heif"];
    const extension = file.name.split(".").pop()?.toLowerCase() || "";
    const isValidType = file.type.startsWith("image/") || validExtensions.includes(extension);

    if (!isValidType || !validExtensions.includes(extension)) {
      setError("Unsupported file format. Please upload JPG, PNG, HEIC, or HEIF.");
      return;
    }

    if (file.size > 15 * 1024 * 1024) {
      setError("Image file is too large. Max size limit is 15MB.");
      return;
    }

    try {
      const dataUrl = await processAndConvertToDataUrl(file, (converting) => {
        setIsConverting(converting);
      });
      onPhotoSelected(dataUrl);
    } catch (err: any) {
      setError(err.message || "Failed to process photo.");
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="w-full max-w-xl mx-auto px-2 py-4 md:py-6">
      
      {/* Symmetrical Poster Frame wrapper */}
      <div className="relative border-4 double border-hh-yellow bg-hh-black/45 shadow-2xl p-4 md:p-6 select-none">
        
        {/* Geometric Symmetrical Corner Ornaments */}
        <CornerOrnament rotation="tl" className="absolute -top-1.5 -left-1.5" size="lg" />
        <CornerOrnament rotation="tr" className="absolute -top-1.5 -right-1.5" size="lg" />
        <CornerOrnament rotation="bl" className="absolute -bottom-1.5 -left-1.5" size="lg" />
        <CornerOrnament rotation="br" className="absolute -bottom-1.5 -right-1.5" size="lg" />

        {/* Layout border */}
        <div className="absolute inset-1.5 border border-hh-yellow/10 pointer-events-none" />

        <div className="flex flex-col items-center">
          
          {/* Header Typography in Poster Format */}
          <div className="text-center mb-6 w-full border-b border-hh-yellow/20 pb-5">
            <span className="font-serif italic text-xs md:text-sm text-hh-pink font-semibold tracking-wider block mb-1">
              Hacker House Goa // 2026
            </span>
            <h2 className="font-display text-5xl md:text-6xl font-bold tracking-wider leading-none mb-1 text-hh-yellow uppercase">
              BUILD
            </h2>
            <h2 className="font-display text-5xl md:text-6xl font-bold tracking-wider leading-none mb-1 text-hh-cream uppercase">
              YOUR
            </h2>
            <h2 className="font-display text-5xl md:text-6xl font-bold tracking-wider leading-none mb-3 text-hh-yellow uppercase">
              IDENTITY
            </h2>
            <div className="flex items-center justify-center gap-3 mb-3">
              <div className="w-10 h-[1.5px] bg-hh-yellow/40" />
              <FloralMark className="w-5 h-5" />
              <div className="w-10 h-[1.5px] bg-hh-yellow/40" />
            </div>
            <p className="font-mono text-[9px] text-hh-cream/60 uppercase tracking-[0.25em] leading-relaxed">
              28 — 31 OCT 2026 // GOA, INDIA
            </p>
          </div>

          {/* Goa Landscape Illustration Accent */}
          <div className="w-full mb-6 border border-hh-yellow/15 p-2 bg-hh-green/30 relative">
            <GoaLandscape className="w-full h-auto max-h-[140px]" />
            <div className="absolute top-4 left-4 font-mono text-[8px] text-hh-yellow/40 uppercase tracking-widest">
              [PANORAMIC_HORIZON]
            </div>
          </div>

          {/* Upload Area styled as structural poster slot */}
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={isConverting ? undefined : triggerFileInput}
            className={`w-full relative border-[3px] double border-hh-yellow/60 p-6 md:p-8 text-center cursor-pointer transition-all duration-200 aspect-video flex flex-col items-center justify-center bg-hh-black/45 ${
              isDragging
                ? "border-hh-pink bg-hh-pink/5"
                : error
                ? "border-hh-pink/80 bg-hh-pink/5"
                : "border-hh-yellow/30 hover:border-hh-yellow hover:bg-hh-green/20"
            }`}
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/png, image/jpeg, image/jpg, image/heic, image/heif"
              className="hidden"
              disabled={isConverting}
            />

            {/* Inner dotted line */}
            <div className="absolute inset-1.5 border border-dashed border-hh-yellow/20 pointer-events-none" />

            {/* Small pink details */}
            <div className="absolute top-2.5 left-2.5 w-1.5 h-1.5 bg-hh-pink rounded-full animate-pulse" />
            <div className="absolute top-2.5 right-2.5 w-1.5 h-1.5 bg-hh-pink rounded-full animate-pulse" />
            <div className="absolute bottom-2.5 left-2.5 w-1.5 h-1.5 bg-hh-pink rounded-full animate-pulse" />
            <div className="absolute bottom-2.5 right-2.5 w-1.5 h-1.5 bg-hh-pink rounded-full animate-pulse" />

            {isConverting ? (
              <div className="flex flex-col items-center gap-3">
                <Loader2 className="w-6 h-6 text-hh-yellow animate-spin" />
                <span className="font-mono text-[9px] text-hh-yellow tracking-[0.2em] uppercase font-bold">
                  DECODING PHOTO PORTRAIT...
                </span>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-3">
                <div className="p-2 border border-hh-yellow/30 bg-hh-black/40 text-hh-yellow rounded-none">
                  <Upload className="w-5 h-5" />
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-display text-sm font-bold text-hh-cream uppercase tracking-[0.2em]">
                    MOUNT PORTRAIT HERE
                  </span>
                  <span className="font-mono text-[8px] text-hh-cream/40 uppercase tracking-widest">
                    DRAG PHOTO OR CLICK TO BROWSE
                  </span>
                </div>
                <span className="font-mono text-[8px] text-hh-yellow/50 uppercase tracking-wider">
                  PNG, JPG, HEIC OR HEIF
                </span>
              </div>
            )}
          </div>

          {error && (
            <div className="w-full mt-4 p-2.5 border border-hh-pink/40 bg-hh-pink/5 text-hh-pink flex items-start gap-2">
              <AlertCircle className="w-3.5 h-3.5 mt-0.5 shrink-0" />
              <span className="font-mono text-[9px] uppercase leading-normal tracking-wider">
                {error}
              </span>
            </div>
          )}

          {/* Footer badge/reference in the frame */}
          <div className="mt-6 pt-3 border-t border-hh-yellow/10 w-full text-center flex flex-col gap-1">
            <span className="font-mono text-[8px] text-hh-cream/40 tracking-[0.25em] uppercase font-bold">
              LESS NOISE. MORE SIGNAL.
            </span>
            <div className="flex justify-center items-center gap-1.5 mt-1 opacity-60">
              <div className="w-6 h-[1px] bg-hh-yellow/20" />
              <FloralMark size="sm" />
              <div className="w-6 h-[1px] bg-hh-yellow/20" />
            </div>
          </div>

        </div>
      </div>

    </div>
  );
};
