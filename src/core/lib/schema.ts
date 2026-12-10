/**
 * The contract for client/site.config.ts.
 *
 * Rules for changing this file (see CLAUDE.md):
 * - New fields must be optional or have a default, so older client configs
 *   keep building after a template update.
 * - Never remove or rename a field in a minor version. Deprecate it first.
 * - Error messages are for a non-developer. Say what is wrong and show an
 *   example of a correct value.
 * - Update docs/CONFIG_REFERENCE.md in the same change.
 *
 * Pure module (no React, no Node APIs): the Next build and scripts/sync.ts
 * both use it.
 */
import { z } from "zod";
import { BANGLA_FONT_NAMES, LATIN_FONT_NAMES } from "@/core/theme/font-catalog";
import { SERVICE_ICON_NAMES } from "@/core/lib/icon-names";
import { UI_STRING_KEYS } from "@/core/i18n/strings";

/* ------------------------------------------------------------------------ */
/* Building blocks                                                           */
/* ------------------------------------------------------------------------ */

export const LANGUAGES = ["en", "bn"] as const;
export type Lang = (typeof LANGUAGES)[number];

/** Turns "" into undefined, so the config template can keep empty fields. */
const emptyToUndefined = <T>(v: T | "") => (v === "" ? undefined : v);

const requiredString = (what: string, example: string) =>
  z
    .string({ error: `${what} must be text in quotes, e.g. ${example}` })
    .trim()
    .min(1, `${what} is empty. Example: ${example}`);

/** Optional plain string. "" means "not set". */
const optionalString = z.string().trim().optional().transform(emptyToUndefined);

const localizedObject = z.strictObject({
  en: requiredString("The English text (en)", "{ en: \"English text\", bn: \"বাংলা লেখা\" }"),
  bn: optionalString,
});

/**
 * User-facing text. Write either one string (same text in every language)
 * or `{ en: "...", bn: "..." }`. If `bn` is missing, English is shown.
 */
export const localized = z.union([
  requiredString("This text", '"Medicine Specialist" or { en: "Medicine Specialist", bn: "মেডিসিন বিশেষজ্ঞ" }'),
  localizedObject,
]);
export type Localized = z.output<typeof localized>;

const phone = (what: string) =>
  z
    .string()
    .trim()
    .refine((v) => v === "" || /^\+?[0-9][0-9\s-]{6,18}[0-9]$/.test(v), {
      error: `${what} doesn't look like a phone number. Use international format, e.g. "+8801712345678".`,
    })
    .optional()
    .transform(emptyToUndefined);

const optionalUrl = (what: string, example: string) =>
  z
    .string()
    .trim()
    .refine((v) => v === "" || /^https?:\/\/[^\s]+\.[^\s]+/.test(v), {
      error: `${what} must be a full link starting with https://, e.g. "${example}".`,
    })
    .optional()
    .transform(emptyToUndefined);

/** Path to a file in client/assets ("/assets/photo.jpg") or a full https URL. */
const imagePath = (what: string) =>
  z
    .string({ error: `${what} must be a path in quotes, e.g. "/assets/doctor.jpg".` })
    .trim()
    .refine((v) => /^\/assets\/[^\s]+\.(jpe?g|png|webp|avif|svg|gif)$/i.test(v) || /^https:\/\/\S+$/.test(v), {
      error: `${what} must point to an image in client/assets, written as "/assets/<file name>" (e.g. "/assets/doctor.jpg"). Allowed types: jpg, png, webp, avif, svg, gif.`,
    });

const hexColor = (what: string, example: string) =>
  z
    .string()
    .trim()
    .regex(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i, {
      error: `${what} must be a hex color like "${example}". Pick one at https://htmlcolorcodes.com.`,
    });

/* ------------------------------------------------------------------------ */
/* Sections of the config                                                    */
/* ------------------------------------------------------------------------ */

const siteSchema = z.strictObject({
  /** Live address of the site, used for canonical links, sitemap and Open Graph. */
  url: z
    .string({ error: 'site.url is required, e.g. "https://drayesha.com".' })
    .trim()
    .regex(/^https?:\/\/[^\s/]+\.[^\s/]+\/?$/, {
      error: 'site.url must be the site\'s home address only, e.g. "https://drayesha.com" (no page path).',
    })
    .transform((v) => v.replace(/\/$/, "")),
  /** Languages to publish. The first one is the default and is served at "/". */
  languages: z
    .array(z.enum(LANGUAGES, { error: `Each language must be one of: ${LANGUAGES.map((l) => `"${l}"`).join(", ")}.` }))
    .min(1, 'site.languages needs at least one language, e.g. ["en", "bn"].')
    .refine((list) => new Set(list).size === list.length, { error: "site.languages lists a language twice." })
    .default(["en"]),
  /** Logo shown in the navbar instead of the name. Wide SVG or PNG, about 40px tall. */
  logo: imagePath("site.logo").optional(),
  /**
   * Browser-tab icon. Square PNG (at least 180×180) or SVG. If omitted, a
   * monogram in the brand color is generated from the doctor's name.
   */
  favicon: imagePath("site.favicon").optional(),
});

const doctorSchema = z.strictObject({
  name: localized,
  /** Speciality shown under the name, e.g. "Medicine Specialist". */
  title: localized,
  /** Degrees as written on the prescription pad, e.g. "MBBS, FCPS (Medicine)". */
  degrees: requiredString("doctor.degrees", '"MBBS, FCPS (Medicine)"'),
  /** BMDC registration number. Strongly recommended: patients look for it. */
  bmdcReg: optionalString,
  /** Current post, e.g. "Associate Professor, Dhaka Medical College". */
  designation: localized.optional(),
  photo: imagePath("doctor.photo").optional(),
  bio: localized.optional(),
  yearsExperience: z
    .number({ error: "doctor.yearsExperience must be a number without quotes, e.g. 12." })
    .int("doctor.yearsExperience must be a whole number, e.g. 12.")
    .min(0)
    .max(70)
    .optional(),
});

const heroSchema = z
  .strictObject({
    /** One line under the name, e.g. "Caring for diabetes and heart health for 12 years". */
    tagline: localized.optional(),
    /** Background photo for the "image-bg" hero (wide, at least 1600px). */
    image: imagePath("hero.image").optional(),
  })
  .prefault({});

const themeSchema = z.strictObject({
  primary: hexColor("theme.primary", "#0E7C66").default("#0E7C66"),
  accent: hexColor("theme.accent", "#F4B400").default("#F4B400"),
  /** Overall look: typography scale, spacing, shadows, section backgrounds. */
  style: z.enum(["classic", "modern", "minimal"]).default("modern"),
  /** Body font for English text. */
  fontLatin: z.enum(LATIN_FONT_NAMES).default("Inter"),
  /** Optional separate font for headings. Defaults to the style's heading font (Lora for classic), else fontLatin. */
  fontHeading: z.enum(LATIN_FONT_NAMES).optional(),
  /** Font for Bangla text. Only loaded when "bn" is in site.languages. */
  fontBangla: z.enum(BANGLA_FONT_NAMES).default("Hind Siliguri"),
  /** Corner roundness. Defaults to what the chosen style prefers. */
  radius: z.enum(["none", "sm", "lg", "full"]).optional(),
});

const layoutSchema = z.strictObject({
  hero: z.enum(["centered", "split", "image-bg"]).optional(),
  services: z.enum(["cards", "list", "icons"]).optional(),
  /**
   * Full section order. Sections not listed are hidden. Leave unset to use
   * the preset's order. Section names are listed in docs/CONFIG_REFERENCE.md.
   */
  sections: z.array(z.string().trim().min(1)).optional(),
  /** Sections to hide while keeping the preset's order, e.g. ["gallery"]. */
  hide: z.array(z.string().trim().min(1)).default([]),
});

const chamberSchema = z.strictObject({
  name: localized,
  address: localized,
  /** Days the doctor sits here, e.g. { en: "Sat–Thu", bn: "শনি–বৃহস্পতি" }. */
  days: localized,
  time: localized,
  /** Number patients call to book a serial here. Falls back to contact.phone. */
  serialPhone: phone("This chamber's serialPhone"),
  /** Google Maps link for directions (Share → Copy link). */
  mapUrl: optionalUrl("mapUrl", "https://maps.app.goo.gl/abc123"),
  photo: imagePath("Chamber photo").optional(),
  /** Extra line, e.g. "Closed on public holidays". */
  note: localized.optional(),
});

const serviceSchema = z.strictObject({
  title: localized,
  description: localized.optional(),
  icon: z
    .enum(SERVICE_ICON_NAMES, {
      error: `Unknown icon. Use one of: ${SERVICE_ICON_NAMES.join(", ")}.`,
    })
    .default("stethoscope"),
});

const qualificationSchema = z.strictObject({
  degree: localized,
  institution: localized.optional(),
  year: optionalString,
});

const experienceSchema = z.strictObject({
  role: localized,
  place: localized,
  /** Free text, e.g. "2015 – present" or { en: "2015 – present", bn: "২০১৫ – বর্তমান" }. */
  period: localized.optional(),
});

const testimonialSchema = z.strictObject({
  name: localized,
  text: localized,
  /** Optional context, e.g. "Patient since 2019". */
  role: localized.optional(),
  rating: z.number().int().min(1).max(5).optional(),
});

const faqSchema = z.strictObject({ q: localized, a: localized });

const galleryItemSchema = z.strictObject({
  src: imagePath("gallery src"),
  /** Describe the photo for blind visitors and Google. Required. */
  alt: localized,
  caption: localized.optional(),
});

const contactSchema = z
  .strictObject({
    /** WhatsApp number with country code. Powers all WhatsApp buttons. */
    whatsapp: phone("contact.whatsapp"),
    phone: phone("contact.phone"),
    email: z
      .string()
      .trim()
      .refine((v) => v === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), {
        error: 'contact.email doesn\'t look like an email address, e.g. "info@drayesha.com".',
      })
      .optional()
      .transform(emptyToUndefined),
    address: localized.optional(),
    /**
     * Optional map on the contact section. In Google Maps: Share → Embed a
     * map → copy only the src="..." link. Leave empty to show links only.
     */
    mapEmbedUrl: z
      .string()
      .trim()
      .refine((v) => v === "" || v.startsWith("https://www.google.com/maps/embed?"), {
        error:
          'contact.mapEmbedUrl must be the src link from Google Maps → Share → Embed a map, starting with "https://www.google.com/maps/embed?".',
      })
      .optional()
      .transform(emptyToUndefined),
  })
  .prefault({});

const socialsSchema = z
  .strictObject({
    facebook: optionalUrl("socials.facebook", "https://facebook.com/drayesha"),
    youtube: optionalUrl("socials.youtube", "https://youtube.com/@drayesha"),
    linkedin: optionalUrl("socials.linkedin", "https://linkedin.com/in/drayesha"),
    instagram: optionalUrl("socials.instagram", "https://instagram.com/drayesha"),
  })
  .prefault({});

const seoSchema = z
  .strictObject({
    /** Browser-tab and Google title. Defaults to "<name> | <title>". */
    title: localized.optional(),
    /** One or two sentences shown under the title in Google results. */
    description: localized.optional(),
    /**
     * Image shown when the link is shared on Facebook/WhatsApp. 1200×630 JPG
     * or PNG. If omitted, a branded card with the doctor's name is generated.
     */
    ogImage: imagePath("seo.ogImage").optional(),
    /** Ask search engines not to list the site (for previews and demos). */
    noindex: z.boolean().default(false),
  })
  .prefault({});

const featuresSchema = z
  .strictObject({
    /** Floating WhatsApp button in the corner (needs contact.whatsapp). */
    whatsappButton: z.boolean().default(true),
    /** Small "Website by Karigor" credit in the footer. */
    karigorCredit: z.boolean().default(true),
  })
  .prefault({});

/* ------------------------------------------------------------------------ */
/* The whole config                                                          */
/* ------------------------------------------------------------------------ */

export const PRESET_IDS = ["doctor"] as const;
export type PresetId = (typeof PRESET_IDS)[number];

export const siteConfigSchema = z.strictObject({
  preset: z.enum(PRESET_IDS),
  site: siteSchema,
  doctor: doctorSchema,
  hero: heroSchema,
  theme: themeSchema.prefault({}),
  layout: layoutSchema.prefault({}),
  chambers: z.array(chamberSchema).default([]),
  services: z.array(serviceSchema).default([]),
  qualifications: z.array(qualificationSchema).default([]),
  experience: z.array(experienceSchema).default([]),
  testimonials: z.array(testimonialSchema).default([]),
  faq: z.array(faqSchema).default([]),
  gallery: z.array(galleryItemSchema).default([]),
  contact: contactSchema,
  socials: socialsSchema,
  seo: seoSchema,
  features: featuresSchema,
  /**
   * Reword any built-in UI label, e.g. { "cta.book": { en: "Get a serial" } }.
   * Keys are listed in src/core/i18n/strings.ts.
   */
  strings: z.partialRecord(z.enum(UI_STRING_KEYS), localized).default({}),
});

/** What you write in client/site.config.ts (`satisfies SiteConfig`). */
export type SiteConfig = z.input<typeof siteConfigSchema>;
/** What the engine receives after validation, with all defaults filled in. */
export type ResolvedConfig = z.output<typeof siteConfigSchema>;
