import { useState, useEffect } from "react";
import type { Step, PhotoSettings, BuilderData } from "./types/builder";
import { Header } from "./components/features/Header";
import { PhotoUpload } from "./components/features/PhotoUpload";
import { PhotoAdjuster } from "./components/features/PhotoAdjuster";
import { BuilderForm } from "./components/features/BuilderForm";
import { BuilderCard } from "./components/features/BuilderCard";
import { ResultActions } from "./components/features/ResultActions";
import { getBuilderTitle } from "./lib/builderTitle";
import { renderCardToPng } from "./lib/cardRenderer";
import { Loader2 } from "lucide-react";
import { CornerOrnament } from "./components/ui/CornerOrnament";

function App() {
  const [step, setStep] = useState<Step>("upload");
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  
  // Builder Attributes
  const [name, setName] = useState("");
  const [role, setRole] = useState("Developer");
  const [selectedStack, setSelectedStack] = useState<string[]>([]);
  const [photoSettings, setPhotoSettings] = useState<PhotoSettings>({
    zoom: 1.0,
    x: 0,
    y: 0,
  });

  const [generatedTitle, setGeneratedTitle] = useState("");


  // Auto-generate title as stack or role changes
  useEffect(() => {
    setGeneratedTitle(getBuilderTitle(role, selectedStack));
  }, [role, selectedStack]);

  const handlePhotoSelected = (dataUrl: string) => {
    setPhotoUrl(dataUrl);
    setStep("customize");
  };

  const handleStackToggle = (tag: string) => {
    if (selectedStack.includes(tag)) {
      setSelectedStack(selectedStack.filter((t) => t !== tag));
    } else {
      // Limit to 4 tags max to ensure card aesthetic holds up
      if (selectedStack.length < 4) {
        setSelectedStack([...selectedStack, tag]);
      }
    }
  };

  const handleGenerate = async () => {
    setStep("generating");

    const builderData: BuilderData = {
      name,
      role,
      stack: selectedStack,
      photoSettings,
      generatedTitle,
    };

    try {
      // Simulate/trigger actual rendering work (which uses setTimeout stub currently)
      await renderCardToPng(builderData, photoUrl);
      setStep("result");
    } catch (error) {
      console.error("Rendering failed:", error);
      setStep("customize"); // fallback
    }
  };

  const handleRestart = () => {
    setPhotoUrl(null);
    setName("");
    setRole("Developer");
    setSelectedStack([]);
    setPhotoSettings({ zoom: 1.0, x: 0, y: 0 });
    setStep("upload");
  };

  const handleDownload = async () => {
    if (!photoUrl) return;

    const builderData: BuilderData = {
      name,
      role,
      stack: selectedStack,
      photoSettings,
      generatedTitle,
    };

    try {
      const pngUrl = await renderCardToPng(builderData, photoUrl);
      const link = document.createElement("a");
      link.href = pngUrl;
      link.download = `${name.trim().replace(/\s+/g, "_") || "builder"}_badge.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (e) {
      console.error("Failed to render card:", e);
      alert("Download failed. Please check the console.");
    }
  };

  return (
    <div className="min-h-screen bg-hh-green text-hh-cream flex flex-col font-sans relative overflow-x-hidden p-3 md:p-8">
      {/* Viewport Symmetrical Gold Double Frame */}
      <div className="absolute inset-1.5 md:inset-4 border-2 md:border-4 double border-hh-yellow pointer-events-none z-45" />
      <div className="absolute inset-3 md:inset-6 border border-hh-yellow/10 pointer-events-none z-45" />
      
      {/* Symmetrical corner ornaments at the page frame level */}
      <CornerOrnament rotation="tl" className="absolute top-2.5 left-2.5 md:top-6 md:left-6 z-45" size="lg" />
      <CornerOrnament rotation="tr" className="absolute top-2.5 right-2.5 md:top-6 md:right-6 z-45" size="lg" />
      <CornerOrnament rotation="bl" className="absolute bottom-2.5 left-2.5 md:bottom-6 md:left-6 z-45" size="lg" />
      <CornerOrnament rotation="br" className="absolute bottom-2.5 right-2.5 md:bottom-6 md:right-6 z-45" size="lg" />

      {/* Editorial Grid overlay across landing */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none poster-grid" />
      
      <Header />

      <main className="flex-1 flex flex-col justify-center py-8 px-4 z-10">
        
        {/* Step 1: Upload */}
        {step === "upload" && (
          <div className="w-full max-w-xl mx-auto">
            <PhotoUpload onPhotoSelected={handlePhotoSelected} />
          </div>
        )}

        {/* Step 2: Customize */}
        {step === "customize" && (
          <div className="w-full max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-start px-2">
            <div className="flex flex-col items-center gap-4">
              {photoUrl && (
                <PhotoAdjuster
                  photoUrl={photoUrl}
                  settings={photoSettings}
                  onChange={setPhotoSettings}
                />
              )}
            </div>
            
            <div className="w-full">
              <BuilderForm
                name={name}
                role={role}
                selectedStack={selectedStack}
                onNameChange={setName}
                onRoleChange={setRole}
                onStackToggle={handleStackToggle}
                onBack={() => setStep("upload")}
                onSubmit={handleGenerate}
              />
            </div>
          </div>
        )}

        {/* Step 3: Generating (Real render placeholder) */}
        {step === "generating" && (
          <div className="w-full max-w-md mx-auto flex flex-col items-center justify-center p-12 text-center">
            <Loader2 className="w-10 h-10 text-hh-yellow animate-spin mb-4" />
            <h3 className="font-mono text-xs text-hh-yellow tracking-[0.2em] uppercase mb-1">
              GENERATING COLLECTIBLE
            </h3>
            <p className="font-mono text-[9px] text-hh-cream/40 uppercase">
              Assembling graphic assets & compiling coordinates...
            </p>
          </div>
        )}

        {/* Step 4: Result */}
        {step === "result" && (
          <div className="w-full max-w-md mx-auto flex flex-col items-center gap-6">
            <div className="text-center">
              <h3 className="font-display text-3xl font-bold text-hh-yellow tracking-wider mb-1 uppercase">
                IDENTITY ESTABLISHED
              </h3>
              <p className="font-mono text-[10px] text-hh-cream/50 uppercase tracking-widest">
                Card successfully generated. Download or share to X.
              </p>
            </div>

            <BuilderCard
              data={{
                name,
                role,
                stack: selectedStack,
                photoSettings,
                generatedTitle,
              }}
              photoUrl={photoUrl}
            />

            <ResultActions
              data={{
                name,
                role,
                stack: selectedStack,
                photoSettings,
                generatedTitle,
              }}
              onRestart={handleRestart}
              onDownload={handleDownload}
            />
          </div>
        )}

      </main>

      {/* Footer Info */}
      <footer className="py-4 border-t border-hh-yellow/10 text-center bg-hh-black/25">
        <span className="font-mono text-[8px] tracking-[0.25em] text-hh-cream/30 uppercase">
          HH GOA 2026 // IDENTITY PROTOCOL v1.0
        </span>
      </footer>
    </div>
  );
}

export default App;
