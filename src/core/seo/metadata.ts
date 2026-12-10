/**
 * Page metadata from config: title, description, canonical + language
 * alternates, Open Graph / Twitter cards, icons, robots and theme color.
 */
import type { Metadata, Viewport } from "next";
import { createI18n, type I18n } from "@/core/i18n";
import { langPath, t } from "@/core/i18n/t";
import { getConfig, getDefaultLang } from "@/core/lib/load-config";
import type { Lang, ResolvedConfig } from "@/core/lib/schema";
import { shades } from "@/core/theme/color";

const OG_LOCALE: Record<Lang, string> = { en: "en_US", bn: "bn_BD" };

/** Generated files (see src/app/*.png, src/app/favicon.svg). */
export const GENERATED = {
  favicon: "/favicon.svg",
  appleIcon: "/apple-touch-icon.png",
  ogImage: "/og.png",
} as const;

export function pageTitle(config: ResolvedConfig, lang: Lang): string {
  return t(config.seo.title, lang) ?? `${t(config.doctor.name, lang)} | ${t(config.doctor.title, lang)}`;
}

/** seo.description, or one built from the doctor's details. */
export function pageDescription(config: ResolvedConfig, i18n: I18n): string {
  const own = t(config.seo.description, i18n.lang);
  if (own) return own;
  const { doctor, chambers } = config;
  const list = chambers.map((c) => i18n.t(c.name)).join(i18n.lang === "bn" ? ", " : "; ");
  return i18n.ui("seo.description", {
    name: i18n.t(doctor.name),
    title: i18n.t(doctor.title),
    degrees: doctor.degrees,
    chambers: list ? i18n.ui("seo.chambers", { list }) : "",
  });
}

export function buildMetadata(lang: Lang): Metadata {
  const config = getConfig();
  const defaultLang = getDefaultLang();
  const i18n = createI18n(config, lang);
  const { doctor, seo, site } = config;
  const title = pageTitle(config, lang);
  const description = pageDescription(config, i18n);
  const canonical = langPath(lang, defaultLang);
  const image = seo.ogImage
    ? { url: seo.ogImage, alt: title }
    : { url: GENERATED.ogImage, width: 1200, height: 630, alt: title };
  const ownIcon = site.favicon;

  return {
    metadataBase: new URL(site.url),
    title,
    description,
    applicationName: t(doctor.name, lang),
    alternates: {
      canonical,
      languages: {
        ...Object.fromEntries(site.languages.map((l) => [l, langPath(l, defaultLang)])),
        "x-default": "/",
      },
    },
    openGraph: {
      type: "website",
      url: canonical,
      siteName: t(doctor.name, lang),
      title,
      description,
      locale: OG_LOCALE[lang],
      alternateLocale: site.languages.filter((l) => l !== lang).map((l) => OG_LOCALE[l]),
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
    icons: {
      icon: ownIcon ? [{ url: ownIcon }] : [{ url: GENERATED.favicon, type: "image/svg+xml" }],
      apple: ownIcon && !ownIcon.endsWith(".svg") ? ownIcon : GENERATED.appleIcon,
    },
    robots: seo.noindex ? { index: false, follow: false } : { index: true, follow: true },
    // Phone numbers are real links already; stop iOS from re-styling other digits.
    formatDetection: { telephone: false },
  };
}

export function buildViewport(): Viewport {
  return { themeColor: shades(getConfig().theme.primary)[500], colorScheme: "light" };
}
