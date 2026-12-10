/**
 * The only engine file that imports client data (an ESLint rule enforces
 * this). Everything else calls getConfig() and receives a validated,
 * fully-defaulted, typed object.
 */
import rawConfig from "@client/site.config";
import type { Lang, ResolvedConfig } from "@/core/lib/schema";
import { validateConfig } from "@/core/lib/validate-config";

let cached: ResolvedConfig | undefined;

/** Validated client config. An invalid config fails the build with a readable error. */
export function getConfig(): ResolvedConfig {
  cached ??= validateConfig(rawConfig);
  return cached;
}

/** The first language in site.languages, served at "/". */
export function getDefaultLang(): Lang {
  const [first] = getConfig().site.languages;
  if (!first) throw new Error("site.languages is empty (the schema should have caught this).");
  return first;
}

/**
 * Languages generated under "/{lang}/". Includes the default language: its
 * "/{lang}/" copy has a canonical link to "/" and is 301-redirected there on
 * Cloudflare (public/_redirects, written by `npm run sync`). This also keeps
 * single-language sites building (Next refuses an empty generateStaticParams).
 */
export function getPathLangs(): Lang[] {
  return getConfig().site.languages;
}
