/**
 * Everything a component needs to speak the visitor's language:
 *   i18n.t(field)      → config text in this language (English fallback)
 *   i18n.ui(key, vars) → built-in UI label (defaults → preset → client config)
 *   i18n.digits(text)  → Bangla numerals on Bangla pages
 *   i18n.href(lang)    → home URL of a language
 */
import { langPath, t } from "@/core/i18n/t";
import { UI_STRINGS, type UiStringKey } from "@/core/i18n/strings";
import type { Lang, Localized, ResolvedConfig } from "@/core/lib/schema";
import { presets } from "@/presets";

export interface I18n {
  lang: Lang;
  defaultLang: Lang;
  languages: readonly Lang[];
  t: {
    (value: Localized): string;
    (value: Localized | undefined): string | undefined;
  };
  ui: (key: UiStringKey, vars?: Record<string, string | number>) => string;
  digits: (text: string | number) => string;
  href: (lang: Lang) => string;
}

const BANGLA_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

export function toLocalDigits(text: string | number, lang: Lang): string {
  const s = String(text);
  return lang === "bn" ? s.replace(/[0-9]/g, (d) => BANGLA_DIGITS[Number(d)] ?? d) : s;
}

export function createI18n(config: ResolvedConfig, lang: Lang): I18n {
  const languages = config.site.languages;
  const defaultLang = languages[0] ?? "en";
  const presetStrings = presets[config.preset].strings ?? {};

  const translate = ((value: Localized | undefined) => t(value, lang)) as I18n["t"];

  const ui: I18n["ui"] = (key, vars) => {
    const raw = t(config.strings[key] ?? presetStrings[key] ?? UI_STRINGS[key], lang);
    return vars
      ? raw.replace(/\{(\w+)\}/g, (m, name: string) =>
          name in vars ? toLocalDigits(vars[name] ?? "", lang) : m,
        )
      : raw;
  };

  return {
    lang,
    defaultLang,
    languages,
    t: translate,
    ui,
    digits: (text) => toLocalDigits(text, lang),
    href: (l) => langPath(l, defaultLang),
  };
}
