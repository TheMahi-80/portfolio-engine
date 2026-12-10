/**
 * Small color helpers (no dependency). They run at build time to turn the
 * client's two brand colors into a full, accessible palette.
 */

type Rgb = readonly [number, number, number];

export function parseHex(hex: string): Rgb {
  let h = hex.replace("#", "");
  if (h.length === 3) h = [...h].map((c) => c + c).join("");
  const n = Number.parseInt(h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function toHex([r, g, b]: Rgb): string {
  return `#${[r, g, b].map((c) => Math.round(c).toString(16).padStart(2, "0")).join("")}`;
}

/** Linear mix in sRGB. amount 0 → a, 1 → b. */
export function mix(a: string, b: string, amount: number): string {
  const [r1, g1, b1] = parseHex(a);
  const [r2, g2, b2] = parseHex(b);
  const lerp = (from: number, to: number) => from + (to - from) * amount;
  return toHex([lerp(r1, r2), lerp(g1, g2), lerp(b1, b2)]);
}

/** WCAG relative luminance. */
export function luminance(hex: string): number {
  const channel = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  const [r, g, b] = parseHex(hex);
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

export function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (hi + 0.05) / (lo + 0.05);
}

export const WHITE = "#ffffff";
export const INK = "#0f172a";

/**
 * Text color to put on top of `bg`. White unless white would fail WCAG AA
 * (4.5:1); then whichever of white/dark reads better.
 */
export function readableOn(bg: string): string {
  if (contrast(WHITE, bg) >= 4.5) return WHITE;
  return contrast(INK, bg) >= contrast(WHITE, bg) ? INK : WHITE;
}

export const SHADE_STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] as const;
export type ShadeStep = (typeof SHADE_STEPS)[number];

/** Tailwind-style 50–950 scale with the brand color at 500. */
export function shades(base: string): Record<ShadeStep, string> {
  const tint: Partial<Record<ShadeStep, number>> = { 50: 0.95, 100: 0.88, 200: 0.75, 300: 0.58, 400: 0.3 };
  const shade: Partial<Record<ShadeStep, number>> = { 600: 0.15, 700: 0.3, 800: 0.45, 900: 0.6, 950: 0.75 };
  return Object.fromEntries(
    SHADE_STEPS.map((step) => {
      if (step === 500) return [step, toHex(parseHex(base))];
      const t = tint[step];
      return [step, t !== undefined ? mix(base, WHITE, t) : mix(base, "#000000", shade[step] ?? 0)];
    }),
  ) as Record<ShadeStep, string>;
}

/**
 * First shade (in `order`) that reaches `min` contrast against every
 * background in `against`. Used to pick brand-colored text that stays
 * readable on all the surfaces it appears on.
 */
export function pickShade(
  scale: Record<ShadeStep, string>,
  against: readonly string[],
  min: number,
  order: readonly ShadeStep[],
): string | undefined {
  return order.map((s) => scale[s]).find((c) => against.every((bg) => contrast(c, bg) >= min));
}

/**
 * Returns `color`, nudged toward black or white (whichever direction gains
 * contrast) until it reaches `min` against `bg`.
 */
export function ensureContrast(color: string, bg: string, min: number): string {
  const target = contrast(WHITE, bg) > contrast("#000000", bg) ? WHITE : "#000000";
  for (let t = 0; t <= 1; t += 0.05) {
    const candidate = mix(color, target, t);
    if (contrast(candidate, bg) >= min) return candidate;
  }
  return target;
}
