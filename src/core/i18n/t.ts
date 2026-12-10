import type { Lang } from "@/core/lib/schema";

/** Any bilingual text: config fields, preset strings, UI strings. */
export type Text = string | { en: string; bn?: string | undefined };

/**
 * Picks the text for `lang` from a config field. A plain string is the same
 * in every language. A missing translation falls back to English.
 */
export function t(value: Text, lang: Lang): string;
export function t(value: Text | undefined, lang: Lang): string | undefined;
export function t(value: Text | undefined, lang: Lang): string | undefined {
  if (value === undefined) return undefined;
  if (typeof value === "string") return value;
  return (lang === "bn" ? value.bn : undefined) || value.en;
}

/** URL path of a language's home page: "/" for the default, "/bn/" for others. */
export function langPath(lang: Lang, defaultLang: Lang): string {
  return lang === defaultLang ? "/" : `/${lang}/`;
}
