/**
 * schema.org structured data (JSON-LD) so search engines understand the page:
 * the doctor (Physician) with each chamber as a MedicalClinic, the website,
 * and the FAQ. Written in the page's language.
 */
import type { I18n } from "@/core/i18n";
import { langPath } from "@/core/i18n/t";
import { internationalDigits, primaryPhone } from "@/core/lib/contact";
import type { ResolvedConfig } from "@/core/lib/schema";
import { pageDescription } from "@/core/seo/metadata";

/** Phone numbers are assumed Bangladeshi (see contact.ts), so addresses are too. */
const COUNTRY = "BD";

type Json = string | number | boolean | null | undefined | Json[] | { [key: string]: Json };

export function structuredData(config: ResolvedConfig, i18n: I18n): Json {
  const { doctor, site, chambers, contact, faq, socials, qualifications, services } = config;
  const base = site.url;
  const abs = (p: string | undefined) => (p ? new URL(p, `${base}/`).toString() : undefined);
  const phone = (p: string | undefined) => (p ? `+${internationalDigits(p)}` : undefined);
  const pageUrl = abs(langPath(i18n.lang, i18n.defaultLang));
  const address = (text: string) => ({ "@type": "PostalAddress", streetAddress: text, addressCountry: COUNTRY });

  const physician = {
    "@type": "Physician",
    "@id": `${base}/#physician`,
    name: i18n.t(doctor.name),
    description: pageDescription(config, i18n),
    url: pageUrl,
    image: abs(doctor.photo),
    telephone: phone(primaryPhone(config)),
    email: contact.email,
    address: chambers[0] ? address(i18n.t(chambers[0].address)) : contact.address ? address(i18n.t(contact.address)) : undefined,
    knowsAbout: services.length ? services.map((s) => i18n.t(s.title)) : undefined,
    alumniOf: qualifications
      .filter((q) => q.institution)
      .map((q) => ({ "@type": "EducationalOrganization", name: i18n.t(q.institution!) })),
    location: chambers.map((c) => ({
      "@type": "MedicalClinic",
      name: i18n.t(c.name),
      address: address(i18n.t(c.address)),
      telephone: phone(c.serialPhone),
      hasMap: c.mapUrl,
    })),
    sameAs: Object.values(socials).filter(Boolean),
  };

  const graph: Json[] = [
    {
      "@type": "WebSite",
      "@id": `${base}/#website`,
      url: `${base}/`,
      name: i18n.t(doctor.name),
      inLanguage: site.languages,
      about: { "@id": `${base}/#physician` },
    },
    physician,
  ];
  if (faq.length) {
    graph.push({
      "@type": "FAQPage",
      url: pageUrl,
      inLanguage: i18n.lang,
      mainEntity: faq.map((f) => ({
        "@type": "Question",
        name: i18n.t(f.q),
        acceptedAnswer: { "@type": "Answer", text: i18n.t(f.a) },
      })),
    });
  }
  return { "@context": "https://schema.org", "@graph": prune(graph) };
}

/** Drops undefined values and empty arrays so the output stays clean. */
function prune(value: Json): Json {
  if (Array.isArray(value)) return value.map(prune).filter((v) => v !== undefined);
  if (value && typeof value === "object") {
    const out: { [key: string]: Json } = {};
    for (const [k, v] of Object.entries(value)) {
      const p = prune(v);
      if (p === undefined || (Array.isArray(p) && p.length === 0)) continue;
      out[k] = p;
    }
    return out;
  }
  return value;
}

export function JsonLd({ config, i18n }: { config: ResolvedConfig; i18n: I18n }) {
  // Escape "<" so text from config can never close the script tag.
  const json = JSON.stringify(structuredData(config, i18n)).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
