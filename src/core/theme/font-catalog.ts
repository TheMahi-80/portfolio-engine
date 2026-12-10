/**
 * Fonts a client can choose in `theme.fontLatin`, `theme.fontHeading` and
 * `theme.fontBangla`.
 *
 * next/font needs literal arguments at build time, so it can't load a font
 * whose name is only known from config. `npm run sync` reads the config and
 * writes `fonts.generated.ts` with only the chosen fonts. Unused fonts never
 * reach the visitor.
 *
 * This file is pure data (no next/font import) so the Zod schema and the sync
 * script can use it too. To offer a new font, add it here with its exact
 * Google Fonts name; check the weights at fonts.google.com.
 */

export interface FontSpec {
  /** Named export from next/font/google, e.g. "Playfair_Display". */
  importName: string;
  category: "sans" | "serif";
  /** Static weights to load. Omit for variable fonts (all weights, one file). */
  weights?: readonly string[];
}

export const LATIN_FONTS = {
  Inter: { importName: "Inter", category: "sans" },
  Poppins: { importName: "Poppins", category: "sans", weights: ["400", "500", "600", "700"] },
  Manrope: { importName: "Manrope", category: "sans" },
  "DM Sans": { importName: "DM_Sans", category: "sans" },
  "Plus Jakarta Sans": { importName: "Plus_Jakarta_Sans", category: "sans" },
  Figtree: { importName: "Figtree", category: "sans" },
  Outfit: { importName: "Outfit", category: "sans" },
  "Nunito Sans": { importName: "Nunito_Sans", category: "sans" },
  "Work Sans": { importName: "Work_Sans", category: "sans" },
  Lora: { importName: "Lora", category: "serif" },
  "Playfair Display": { importName: "Playfair_Display", category: "serif" },
  "Source Serif 4": { importName: "Source_Serif_4", category: "serif" },
  Fraunces: { importName: "Fraunces", category: "serif" },
  Merriweather: { importName: "Merriweather", category: "serif" },
} as const satisfies Record<string, FontSpec>;

export const BANGLA_FONTS = {
  "Hind Siliguri": {
    importName: "Hind_Siliguri",
    category: "sans",
    // Two weights only: each Bangla weight is ~40 KB on a phone connection.
    // 500 renders as 400 and 700 as 600, which is already bold in this font.
    weights: ["400", "600"],
  },
  "Noto Sans Bengali": { importName: "Noto_Sans_Bengali", category: "sans" },
  "Noto Serif Bengali": { importName: "Noto_Serif_Bengali", category: "serif" },
  "Anek Bangla": { importName: "Anek_Bangla", category: "sans" },
} as const satisfies Record<string, FontSpec>;

export type LatinFontName = keyof typeof LATIN_FONTS;
export type BanglaFontName = keyof typeof BANGLA_FONTS;

export const LATIN_FONT_NAMES = Object.keys(LATIN_FONTS) as [LatinFontName, ...LatinFontName[]];
export const BANGLA_FONT_NAMES = Object.keys(BANGLA_FONTS) as [BanglaFontName, ...BanglaFontName[]];
