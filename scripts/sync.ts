/**
 * `npm run sync` runs automatically before dev, build and typecheck.
 *
 * 1. Validates client/site.config.ts and prints friendly errors (no stack trace).
 * 2. Checks that every "/assets/..." image in the config exists in client/assets.
 * 3. Copies client/assets → public/assets (git-ignored), so images are served,
 *    and shrinks the photos there (see optimize-images.ts).
 * 4. Writes src/core/theme/fonts.generated.ts (git-ignored) with only the fonts
 *    the config picks. next/font needs literal arguments, so the font choice
 *    can't be read from config at runtime.
 *
 * 5. Writes src/core/lib/images.generated.ts (git-ignored): size and smaller
 *    copies of each photo, used by <Img> for srcset and width/height.
 * 6. Writes public/_redirects (git-ignored): "/{default language}/" → "/".
 *
 * Re-run it (or restart `npm run dev`) after changing fonts or client/assets.
 */
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import rawConfig from "../client/site.config";
import type { ResolvedConfig } from "../src/core/lib/schema";
import { ConfigError, validateConfig } from "../src/core/lib/validate-config";
import { BANGLA_FONTS, LATIN_FONTS, type FontSpec } from "../src/core/theme/font-catalog";
import { effectiveFonts } from "../src/core/theme/styles";
import { optimizeImages } from "./optimize-images";

// npm always runs scripts from the package root.
const root = process.cwd();
const clientAssets = path.join(root, "client/assets");
const publicAssets = path.join(root, "public/assets");
const imageCache = path.join(root, "node_modules/.cache/karigor-images");
const imagesFile = path.join(root, "src/core/lib/images.generated.ts");
const fontsFile = path.join(root, "src/core/theme/fonts.generated.ts");
const redirectsFile = path.join(root, "public/_redirects");

function fail(message: string): never {
  console.error(`\n\x1b[31m✖ Site config check failed\x1b[0m\n${message}`);
  process.exit(1);
}

function loadConfig(): ResolvedConfig {
  try {
    return validateConfig(rawConfig);
  } catch (error) {
    if (error instanceof ConfigError) fail(error.message);
    throw error;
  }
}

/** Every "/assets/..." path used anywhere in the config. */
function assetPaths(value: unknown, at: string, found: [string, string][] = []): [string, string][] {
  if (typeof value === "string" && value.startsWith("/assets/")) found.push([at, value]);
  else if (Array.isArray(value)) value.forEach((v, i) => assetPaths(v, `${at}[${i}]`, found));
  else if (value && typeof value === "object")
    for (const [k, v] of Object.entries(value)) assetPaths(v, at ? `${at}.${k}` : k, found);
  return found;
}

function checkAndCopyAssets(config: ResolvedConfig) {
  const missing = assetPaths(config, "").filter(
    ([, src]) => !existsSync(path.join(clientAssets, src.slice("/assets/".length))),
  );
  if (missing.length) {
    fail(
      missing
        .map(
          ([field, src], i) =>
            `  ${i + 1}. ${field}\n     The file "${src}" was not found. Put it at client${src} or fix the file name (names are case-sensitive).`,
        )
        .join("\n\n") + "\n",
    );
  }
  rmSync(publicAssets, { recursive: true, force: true });
  if (existsSync(clientAssets)) {
    mkdirSync(path.dirname(publicAssets), { recursive: true });
    cpSync(clientAssets, publicAssets, {
      recursive: true,
      filter: (src) => !path.basename(src).startsWith("."),
    });
  }
}

function fontCall(spec: FontSpec, variable: string, subsets: string[], preload: boolean) {
  const options = [
    // Subsets only choose which files to preload; without preload they're omitted.
    preload ? `subsets: ${JSON.stringify(subsets)}` : undefined,
    spec.weights ? `weight: ${JSON.stringify(spec.weights)}` : undefined,
    `variable: "${variable}"`,
    `display: "swap"`,
    `preload: ${preload}`,
  ].filter(Boolean);
  return `${spec.importName}({ ${options.join(", ")} })`;
}

/**
 * Fonts for the default language are preloaded; the others load on demand
 * (unicode-range) when their text appears. Per-language preloading isn't
 * possible: next/font merges identical font calls across layouts.
 */
function writeFonts(config: ResolvedConfig) {
  const defaultLang = config.site.languages[0];
  writeFontModule(config, fontsFile, defaultLang !== "bn", defaultLang === "bn");
}

function writeFontModule(config: ResolvedConfig, file: string, preloadLatin: boolean, preloadBangla: boolean) {
  const fonts = effectiveFonts(config.theme, config.site.languages);
  const { fontLatin, fontHeading, fontBangla } = fonts;
  const latinSpec: FontSpec = LATIN_FONTS[fontLatin];
  const headingSpec: FontSpec | undefined = fontHeading ? LATIN_FONTS[fontHeading] : undefined;
  const banglaSpec: FontSpec | undefined = fontBangla ? BANGLA_FONTS[fontBangla] : undefined;

  const imports = new Set([latinSpec.importName]);
  if (headingSpec) imports.add(headingSpec.importName);
  if (banglaSpec) imports.add(banglaSpec.importName);

  const lines = [
    "// AUTO-GENERATED by `npm run sync` from client/site.config.ts. Do not edit; not committed.",
    `import { ${[...imports].join(", ")} } from "next/font/google";`,
    'import type { FontSet } from "@/core/page/root-document";',
    "",
    `const latin = ${fontCall(latinSpec, "--font-latin", ["latin"], preloadLatin)};`,
    headingSpec ? `const heading = ${fontCall(headingSpec, "--font-heading-face", ["latin"], preloadLatin)};` : "",
    banglaSpec ? `const bangla = ${fontCall(banglaSpec, "--font-bangla", ["bengali"], preloadBangla)};` : "",
    "",
    "export const fonts: FontSet = {",
    "  /** Class names that define the font CSS variables; put them on <html>. */",
    `  variables: [${["latin", headingSpec && "heading", banglaSpec && "bangla"]
      .filter(Boolean)
      .map((v) => `${v}.variable`)
      .join(", ")}].join(" "),`,
    "  /** Which config this file was generated for (checked at build time). */",
    `  generatedFor: ${JSON.stringify(fonts)},`,
    "};",
    "",
  ];
  writeFileSync(file, lines.filter((l, i, all) => !(l === "" && all[i - 1] === "")).join("\n"));
}

function writeRedirects(config: ResolvedConfig) {
  const [defaultLang] = config.site.languages;
  writeFileSync(
    redirectsFile,
    `# AUTO-GENERATED by \`npm run sync\`. Do not edit; not committed.\n/${defaultLang}/ / 301\n`,
  );
}

async function main() {
  const config = loadConfig();
  checkAndCopyAssets(config);
  const { summary: images, images: manifest } = await optimizeImages(publicAssets, imageCache);
  writeFileSync(
    imagesFile,
    [
      "// AUTO-GENERATED by `npm run sync` from client/assets. Do not edit; not committed.",
      'import type { ImageInfo } from "@/core/components/img";',
      "",
      `export const IMAGES: Record<string, ImageInfo> = ${JSON.stringify(manifest, null, 2)};`,
      "",
    ].join("\n"),
  );
  writeFonts(config);
  writeRedirects(config);
  const fonts = [...new Set(Object.values(effectiveFonts(config.theme, config.site.languages)).filter(Boolean))];
  console.log(
    `\x1b[32m✔\x1b[0m Site config OK · preset "${config.preset}" · languages ${config.site.languages.join(", ")} · style ${config.theme.style} · fonts ${fonts.join(" + ")} · ${images}`,
  );
}

void main();
