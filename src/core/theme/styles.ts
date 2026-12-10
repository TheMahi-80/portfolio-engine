/**
 * Style presets. A style is a set of design tokens (radius, shadows, spacing,
 * heading font and weight, surfaces, footer) plus a `data-style` attribute
 * on <html> that components target with the `classic:` / `modern:` /
 * `minimal:` Tailwind variants for structural differences.
 *
 * Combined with the layout variants, two doctors on the same engine should
 * look clearly different. Light theme only in v1; every color is a token so
 * a dark theme can be added later.
 */
import type { ResolvedConfig } from "@/core/lib/schema";
import type { LatinFontName } from "@/core/theme/font-catalog";

export type Theme = ResolvedConfig["theme"];
export type StyleName = Theme["style"];
export type RadiusName = NonNullable<Theme["radius"]>;

export interface StyleTokens {
  /** Corner roundness when the config doesn't set theme.radius. */
  radius: RadiusName;
  /** Heading font when the config doesn't set theme.fontHeading. */
  headingFont?: LatinFontName;
  shadowCard: string;
  shadowCardHover: string;
  /** Card border (CSS border shorthand value). */
  cardBorder: string;
  /** Vertical padding of a section on desktop. */
  sectionPy: string;
  headingWeight: number;
  headingTracking: string;
  /** Multiplier for heading sizes. */
  headingScale: number;
  /** Background of alternating sections. "none" = white, with hairline dividers instead. */
  altSurface: "tint" | "neutral" | "none";
  /** Footer: deep brand color, darkest brand color, or light. */
  footer: "brand" | "deep" | "light";
}

export const STYLES: Record<StyleName, StyleTokens> = {
  /** Traditional and reassuring: serif headings, tinted sections, soft corners. */
  classic: {
    radius: "sm",
    headingFont: "Lora",
    shadowCard: "0 1px 2px rgb(15 23 42 / 0.05), 0 2px 6px rgb(15 23 42 / 0.05)",
    shadowCardHover: "0 2px 4px rgb(15 23 42 / 0.06), 0 8px 20px rgb(15 23 42 / 0.08)",
    cardBorder: "1px solid var(--color-line)",
    sectionPy: "5rem",
    headingWeight: 600,
    headingTracking: "0",
    headingScale: 1,
    altSurface: "tint",
    footer: "brand",
  },
  /** Confident and current: bold tight headings, big soft shadows, rounded. */
  modern: {
    radius: "lg",
    shadowCard: "0 1px 2px rgb(15 23 42 / 0.04), 0 12px 32px -12px rgb(15 23 42 / 0.16)",
    shadowCardHover: "0 2px 4px rgb(15 23 42 / 0.05), 0 24px 48px -16px rgb(15 23 42 / 0.24)",
    cardBorder: "1px solid transparent",
    sectionPy: "6rem",
    headingWeight: 700,
    headingTracking: "-0.025em",
    headingScale: 1.08,
    altSurface: "neutral",
    footer: "deep",
  },
  /** Quiet and editorial: white space, hairlines, square corners, no shadows. */
  minimal: {
    radius: "none",
    shadowCard: "none",
    shadowCardHover: "none",
    cardBorder: "1px solid var(--color-line)",
    sectionPy: "7rem",
    headingWeight: 500,
    headingTracking: "-0.02em",
    headingScale: 1.12,
    altSurface: "none",
    footer: "light",
  },
};

/** Corner radius for cards, buttons and images per radius setting. */
export const RADII: Record<RadiusName, { card: string; button: string; image: string }> = {
  none: { card: "0", button: "0", image: "0" },
  sm: { card: "0.5rem", button: "0.375rem", image: "0.5rem" },
  lg: { card: "1.25rem", button: "0.75rem", image: "1.5rem" },
  full: { card: "1.75rem", button: "9999px", image: "2rem" },
};

/**
 * Fonts actually loaded for a theme. Used by `npm run sync` (to generate
 * the font module) and at build time (to check it isn't stale).
 */
export function effectiveFonts(theme: Theme, languages: readonly string[]) {
  const heading = theme.fontHeading ?? STYLES[theme.style].headingFont;
  return {
    fontLatin: theme.fontLatin,
    fontHeading: heading && heading !== theme.fontLatin ? heading : null,
    fontBangla: languages.includes("bn") ? theme.fontBangla : null,
  };
}
