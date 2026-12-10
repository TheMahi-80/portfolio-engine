import { WhatsAppFloat } from "@/core/components/whatsapp-float";
import { createI18n } from "@/core/i18n";
import { getConfig } from "@/core/lib/load-config";
import type { Lang } from "@/core/lib/schema";
import { resolveSections, type ResolvedSection } from "@/core/lib/section-registry";
import { JsonLd } from "@/core/seo/json-ld";

/** The one-page site for a language: preset sections in order, grouped by region. */
export function SitePage({ lang }: { lang: Lang }) {
  const config = getConfig();
  const i18n = createI18n(config, lang);
  const sections = resolveSections(config);
  const visibleSections = sections.map((s) => s.key);

  const render = (region: ResolvedSection["region"]) =>
    sections
      .filter((s) => s.region === region)
      .map(({ key, variant, Component }) => (
        <Component
          key={key}
          config={config}
          lang={lang}
          defaultLang={i18n.defaultLang}
          i18n={i18n}
          sectionKey={key}
          variant={variant}
          visibleSections={visibleSections}
        />
      ));

  return (
    <>
      <JsonLd config={config} i18n={i18n} />
      <a
        href="#main"
        className="sr-only rounded-button bg-primary px-4 py-2 font-semibold text-on-primary focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50"
      >
        {i18n.ui("nav.skipToContent")}
      </a>
      {render("header")}
      <main id="main" tabIndex={-1} className="outline-none">
        {render("main")}
      </main>
      {render("footer")}
      <WhatsAppFloat config={config} i18n={i18n} />
    </>
  );
}
