/**
 * Turns `theme` from the config into CSS custom properties on :root.
 * The output is injected unlayered in <head>, so it overrides the defaults
 * declared in globals.css (@theme), and every Tailwind utility that uses a
 * token (bg-primary, text-primary-ink, rounded-card, bg-footer, ...)
 * follows the config.
 *
 * Contrast is handled here, by construction: every text/background pair the
 * engine uses is computed to pass WCAG AA (4.5:1 text, 3:1 icons), whatever
 * brand colors the client picks.
 */
import type { ResolvedConfig } from "@/core/lib/schema";
import { INK, WHITE, contrast, ensureContrast, mix, pickShade, readableOn, SHADE_STEPS, shades } from "@/core/theme/color";
import { RADII, STYLES } from "@/core/theme/styles";

type Theme = ResolvedConfig["theme"];

const DARK_FIRST = [500, 600, 700, 800, 900, 950] as const;
const LIGHT_FIRST = [300, 400, 500, 200, 100, 50] as const;
const NEUTRAL_ALT = "#f8fafc";

export function themeVariables(theme: Theme): Record<string, string> {
  const style = STYLES[theme.style];
  const radius = RADII[theme.radius ?? style.radius];
  const primary = shades(theme.primary);
  const accent = shades(theme.accent);
  const surfaceAlt =
    style.altSurface === "tint" ? primary[50] : style.altSurface === "neutral" ? NEUTRAL_ALT : WHITE;
  const vars: Record<string, string> = {};

  for (const [name, scale] of [
    ["primary", primary],
    ["accent", accent],
  ] as const) {
    vars[`--color-${name}`] = scale[500];
    for (const step of SHADE_STEPS) vars[`--color-${name}-${step}`] = scale[step];
    // Text/icons on a solid brand background.
    vars[`--color-on-${name}`] = readableOn(scale[500]);
  }
  // Brand-colored text on every light surface it appears on (white, alt sections, tinted chips).
  vars["--color-primary-ink"] = pickShade(primary, [WHITE, surfaceAlt, primary[50]], 4.5, DARK_FIRST) ?? INK;
  vars["--color-accent-ink"] = pickShade(accent, [WHITE, accent[50]], 4.5, DARK_FIRST) ?? INK;

  Object.assign(vars, footerVariables(style.footer, primary, accent));

  Object.assign(vars, {
    "--color-surface": WHITE,
    "--color-surface-alt": surfaceAlt,
    "--color-ink": INK,
    "--color-ink-muted": "#475569",
    "--color-line": "#e2e8f0",
    "--radius-card": radius.card,
    "--radius-button": radius.button,
    "--radius-image": radius.image,
    "--shadow-card": style.shadowCard,
    "--shadow-card-hover": style.shadowCardHover,
    "--card-border": style.cardBorder,
    "--section-py": style.sectionPy,
    "--heading-weight": String(style.headingWeight),
    "--heading-tracking": style.headingTracking,
    "--heading-scale": String(style.headingScale),
  });
  return vars;
}

function footerVariables(
  tone: (typeof STYLES)[keyof typeof STYLES]["footer"],
  primary: ReturnType<typeof shades>,
  accent: ReturnType<typeof shades>,
): Record<string, string> {
  if (tone === "light") {
    return {
      "--color-footer": NEUTRAL_ALT,
      "--color-footer-ink": INK,
      "--color-footer-text": "#334155",
      "--color-footer-muted": "#475569",
      "--color-footer-line": "#e2e8f0",
      "--color-footer-chip": "#e8edf3",
      "--color-footer-accent": pickShade(primary, [NEUTRAL_ALT], 3, DARK_FIRST) ?? INK,
    };
  }
  // Deepened if needed (e.g. a white or pastel brand color) so it reads as a dark footer.
  const bg = darkEnough(tone === "brand" ? primary[900] : primary[950]);
  // Text sits on the footer, on chips (social icons, language switch) and on
  // their hover color; "line" is the lightest of these, so check against it.
  const line = mix(bg, WHITE, 0.14);
  return {
    "--color-footer": bg,
    "--color-footer-ink": ensureContrast(WHITE, line, 7),
    "--color-footer-text": ensureContrast(mix(bg, WHITE, 0.8), line, 4.5),
    "--color-footer-muted": ensureContrast(mix(bg, WHITE, 0.62), bg, 4.5),
    "--color-footer-line": line,
    "--color-footer-chip": mix(bg, WHITE, 0.1),
    "--color-footer-accent": pickShade(accent, [bg], 3, LIGHT_FIRST) ?? WHITE,
  };
}

function darkEnough(color: string): string {
  for (let t = 0; t <= 1; t += 0.05) {
    const candidate = mix(color, "#000000", t);
    if (contrast(WHITE, candidate) >= 10) return candidate;
  }
  return "#000000";
}

export function themeCss(theme: Theme): string {
  const body = Object.entries(themeVariables(theme))
    .map(([k, v]) => `${k}:${v}`)
    .join(";");
  return `:root{${body}}`;
}
