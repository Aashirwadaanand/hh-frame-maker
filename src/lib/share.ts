import type { BuilderData } from "../types/builder";


/**
 * Stub share utility for HH Goa 2026.
 * In a future phase, this will handle sharing the generated card or its link
 * directly to X (Twitter) with a pre-filled caption and appropriate hashtags.
 */
export function getTwitterShareUrl(data: BuilderData): string {
  const text = `Just generated my HH Goa 2026 Builder Identity Card!\n\nName: ${data.name}\nRole: ${data.role}\nTitle: ${data.generatedTitle}\n\nJoin the Hacker House. #FrameInGoa`;
  return `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
}
