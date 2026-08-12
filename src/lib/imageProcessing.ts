import heic2any from "heic2any";

/**
 * Checks if a file is an HEIC or HEIF image based on type or extension
 */
export function isHeicFile(file: File): boolean {
  const type = file.type.toLowerCase();
  const name = file.name.toLowerCase();
  return (
    type === "image/heic" ||
    type === "image/heif" ||
    name.endsWith(".heic") ||
    name.endsWith(".heif")
  );
}

/**
 * Converts a File object (JPG, PNG, HEIC) to a Base64 data URL.
 * Automatically handles HEIC/HEIF conversion client-side.
 */
export async function processAndConvertToDataUrl(
  file: File,
  onProgress?: (converting: boolean) => void
): Promise<string> {
  let targetFile: File | Blob = file;

  if (isHeicFile(file)) {
    if (onProgress) onProgress(true);
    try {
      // Dynamic import or direct call to heic2any
      const conversionResult = await heic2any({
        blob: file,
        toType: "image/png",
      });
      
      const blob = Array.isArray(conversionResult) ? conversionResult[0] : conversionResult;
      // Convert to a File object or keep as Blob
      targetFile = new File([blob], file.name.replace(/\.(heic|heif)$/i, ".png"), {
        type: "image/png",
      });
    } catch (error) {
      console.error("HEIC conversion failed:", error);
      throw new Error("Failed to convert HEIC/HEIF image. Please try a standard JPG/PNG file.");
    } finally {
      if (onProgress) onProgress(false);
    }
  }

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
      } else {
        reject(new Error("Failed to read file as data URL"));
      }
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(targetFile);
  });
}
