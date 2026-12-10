import type { ReactNode } from "react";
import "@/core/theme/globals.css";
import { getConfig } from "@/core/lib/load-config";
import type { Lang, ResolvedConfig } from "@/core/lib/schema";
import { themeCss } from "@/core/theme/build-theme";
import { fonts } from "@/core/theme/fonts.generated";
import { effectiveFonts } from "@/core/theme/styles";

/** Shape of src/core/theme/fonts.generated.ts (written by `npm run sync`). */
export interface FontSet {
  variables: string;
  generatedFor: ReturnType<typeof effectiveFonts>;
}

/** Fails the build if the font modules are stale (fonts changed without `npm run sync`). */
function assertFontsInSync(config: ResolvedConfig, fonts: FontSet) {
  const expected = effectiveFonts(config.theme, config.site.languages);
  if (JSON.stringify(expected) !== JSON.stringify(fonts.generatedFor)) {
    throw new Error(
      "The fonts or theme.style in client/site.config.ts changed. Run `npm run sync` (or restart `npm run dev`) to regenerate them.",
    );
  }
}

/** <html> shell shared by every root layout: language, fonts, theme variables. */
export function RootDocument({ lang, children }: { lang: Lang; children: ReactNode }) {
  const config = getConfig();
  assertFontsInSync(config, fonts);
  return (
    <html lang={lang} data-style={config.theme.style} className={fonts.variables}>
      <body>
        {/* React hoists this into <head>. Unlayered, so it overrides the @theme defaults. */}
        <style href="karigor-theme" precedence="high">
          {themeCss(config.theme)}
        </style>
        {children}
      </body>
    </html>
  );
}
