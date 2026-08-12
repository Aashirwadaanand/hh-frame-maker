export type Step = "upload" | "customize" | "generating" | "result";

export interface PhotoSettings {
  zoom: number; // e.g. 1.0 to 3.0
  x: number;    // horizontal offset percentage (-100 to 100)
  y: number;    // vertical offset percentage (-100 to 100)
}

export interface BuilderData {
  name: string;
  role: string;
  stack: string[];
  photoSettings: PhotoSettings;
  generatedTitle: string;
}
