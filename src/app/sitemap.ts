// out/sitemap.xml: one entry per language, each listing its translations.
import type { MetadataRoute } from "next";
import { langPath } from "@/core/i18n/t";
import { getConfig, getDefaultLang } from "@/core/lib/load-config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const { site, seo } = getConfig();
  if (seo.noindex) return [];
  const defaultLang = getDefaultLang();
  const url = (lang: (typeof site.languages)[number]) => `${site.url}${langPath(lang, defaultLang)}`;
  const languages = Object.fromEntries(site.languages.map((l) => [l, url(l)]));
  const lastModified = new Date();
  return site.languages.map((lang) => ({
    url: url(lang),
    lastModified,
    ...(site.languages.length > 1 && { alternates: { languages } }),
  }));
}
