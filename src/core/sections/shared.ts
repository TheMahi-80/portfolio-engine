import type { SectionProps } from "@/core/lib/section-registry";

const FULL_BLEED = new Set(["navbar", "hero", "footer"]);

/**
 * Alternating background for content sections, counted only over the
 * sections actually shown, so hiding one never puts two tinted sections
 * next to each other.
 */
export function sectionTone({ sectionKey, visibleSections }: SectionProps): "default" | "alt" {
  const content = visibleSections.filter((k) => !FULL_BLEED.has(k));
  return content.indexOf(sectionKey) % 2 === 1 ? "alt" : "default";
}

/** Splits config text into paragraphs on blank lines. */
export function paragraphs(text: string | undefined): string[] {
  return (text ?? "")
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}
