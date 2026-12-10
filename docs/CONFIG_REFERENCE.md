# Config reference: `client/site.config.ts`

A client's whole website comes from this one file plus the images in
`client/assets/`. This page lists every field. The source of truth is the
schema in `src/core/lib/schema.ts`. If this page and the schema ever
disagree, the schema wins; fix this page.

## Basics

```ts
import type { SiteConfig } from "@/core/lib/schema";

export default {
  preset: "doctor",
  site: { url: "https://drayesha.com", languages: ["en", "bn"] },
  doctor: { name: { en: "Dr. Ayesha Rahman", bn: "ডা. আয়েশা রহমান" }, title: "…", degrees: "MBBS, FCPS" },
  // …everything else is optional
} satisfies SiteConfig;
```

`satisfies SiteConfig` makes your editor autocomplete field names and
underline mistakes. The build checks everything again and explains each
problem in plain English.

**Text fields** (marked *text* below) take either form:

```ts
title: "Medicine Specialist",                                    // same in every language
title: { en: "Medicine Specialist", bn: "মেডিসিন বিশেষজ্ঞ" },   // per language
```

If `bn` is missing, the Bangla page shows the English text. On Bangla pages,
the numbers the engine prints (years of experience, phone numbers, timeline
years) switch to Bangla digits automatically ("12" → "১২"). The BMDC number
stays as written, and so does any text you write yourself, so type Bangla
digits in `bn` text where you want them.

**Images** are files in `client/assets/`, written as `"/assets/<file name>"`
(`jpg`, `png`, `webp`, `avif`, `svg`, `gif`), or a full `https://` link. The
build stops if a file is missing.

**Phone numbers**: international format `"+8801712345678"` (spaces and dashes
are fine). Numbers starting with `0` are treated as Bangladeshi.

**Empty values**: an optional field can be left out, or set to `""` (text)
or `[]` (lists). Sections with no content hide themselves.

## `preset` (required)

| Value | Site type |
|---|---|
| `"doctor"` | Doctor / specialist website |

The preset sets the section order, the menu, and niche wording such as "Book
serial" and "Treatments".

## `site` (required)

| Field | Type | Default | What it does |
|---|---|---|---|
| `url` | string, required | | Live home address, e.g. `"https://drayesha.com"` (no path). Used for canonical links, the sitemap and link previews. Update it when the domain changes. |
| `languages` | `["en"]`, `["bn"]`, `["en","bn"]`, `["bn","en"]` | `["en"]` | The **first** language is the default, served at `/`. The others are served at `/bn/` (or `/en/`). |
| `logo` | image | | Shown in the menu bar instead of the name. Wide SVG/PNG. |
| `favicon` | image | generated | Browser-tab and phone home-screen icon. Square PNG (≥180×180) or SVG. If omitted, a brand-colored monogram is generated. |

## `doctor` (required)

| Field | Type | What it does |
|---|---|---|
| `name` | text, required | "Dr. Ayesha Rahman". |
| `title` | text, required | Speciality under the name: "Gynecologist & Obstetrician". |
| `degrees` | string, required | As on the prescription pad: "MBBS, FCPS (Gynae & Obs)". |
| `bmdcReg` | string | BMDC registration number. Strongly recommended: patients look for it. Shown in the hero, About and footer. |
| `designation` | text | Current post: "Associate Professor, Dhaka Medical College". |
| `photo` | image | Portrait, 4:5. Without it, a brand-colored monogram is shown. |
| `bio` | text | About section. Separate paragraphs with a blank line (`\n\n`). |
| `yearsExperience` | number | `12`, shown as "12+ years of experience". No quotes. |

## `hero`

| Field | Type | What it does |
|---|---|---|
| `tagline` | text | One line under the name in the top section. |
| `image` | image | Background photo for the `image-bg` hero layout (wide, ≥1920 px). Without it, that layout uses a brand gradient. |

## `theme`

| Field | Values | Default | What it does |
|---|---|---|---|
| `primary` | hex color | `"#0E7C66"` | Main brand color (buttons, links, accents). |
| `accent` | hex color | `"#F4B400"` | Highlight color (stars, small details, hero button on dark backgrounds). |
| `style` | `"classic"`, `"modern"`, `"minimal"` | `"modern"` | Overall look; see below. |
| `fontLatin` | Latin font name | `"Inter"` | Body font for English text. |
| `fontHeading` | Latin font name | style's choice | Heading font. Classic uses Lora unless you set this; other styles use `fontLatin`. |
| `fontBangla` | Bangla font name | `"Hind Siliguri"` | Font for Bangla text. Only loaded if `"bn"` is in `site.languages`. |
| `radius` | `"none"`, `"sm"`, `"lg"`, `"full"` | style's choice | Corner roundness of cards, buttons and photos. |

Any colors work. The engine derives a full shade range and picks text colors
that always meet WCAG AA contrast, even with very light or very dark brand
colors.

**Styles**

| Style | Feel |
|---|---|
| `classic` | Traditional and reassuring: serif headings, accent-line labels, tinted section bands, brand-colored footer. |
| `modern` | Confident and current: bold sans headings, pill labels, soft shadows, near-black brand footer. |
| `minimal` | Quiet and editorial: square corners, thin dividers, no shadows, light footer. |

**Latin fonts**: Inter, Poppins, Manrope, DM Sans, Plus Jakarta Sans, Figtree,
Outfit, Nunito Sans, Work Sans (sans-serif); Lora, Playfair Display, Source
Serif 4, Fraunces, Merriweather (serif).

**Bangla fonts**: Hind Siliguri, Noto Sans Bengali, Anek Bangla (sans-serif);
Noto Serif Bengali (serif).

After changing fonts or `theme.style`, restart `npm run dev`.

## `layout`

| Field | Values | Default | What it does |
|---|---|---|---|
| `hero` | `"split"`, `"centered"`, `"image-bg"` | `"split"` | Top section: text beside the portrait / round photo above centered text / full-width photo behind the text. |
| `services` | `"cards"`, `"list"`, `"icons"` | `"cards"` | Treatments: icon cards / compact two-column list / large round icons. |
| `sections` | list of section names | preset order | The full section order. Sections not listed are hidden. |
| `hide` | list of section names | `[]` | Hide sections while keeping the preset order, e.g. `["gallery"]`. |

**Sections of the doctor preset, in order:** `navbar`, `hero`, `about`,
`services`, `chambers`, `appointment`, `qualifications`, `testimonials`,
`gallery`, `faq`, `contact`, `footer`.

A section also hides itself when it has nothing to show (no chambers, no
gallery photos, no FAQ, and so on). The menu shows `about`, `services`,
`chambers`, `qualifications`, `faq` and `contact`, as long as they're visible.
An unknown section name stops the build and lists the valid names. Sections
added in `src/custom/` use their own names.

## `chambers`: list

Each chamber:

| Field | Type | What it does |
|---|---|---|
| `name` | text, required | "Popular Diagnostic Centre, Dhanmondi". |
| `address` | text, required | Full address. Also used for the "Get directions" link when `mapUrl` is empty. |
| `days` | text, required | `{ en: "Sat–Thu", bn: "শনি–বৃহস্পতি" }`. |
| `time` | text, required | `{ en: "5pm–9pm", bn: "বিকাল ৫টা–রাত ৯টা" }`. |
| `serialPhone` | phone | Number for booking a serial here. Falls back to `contact.phone`. |
| `mapUrl` | https link | Google Maps link (Share → Copy link). |
| `photo` | image | Landscape 16:9. |
| `note` | text | Extra line, e.g. "Closed on public holidays". |

The first chamber's days and time also appear on the hero portrait.

## `services`: list (shown as "Treatments" for doctors)

| Field | Type | Default | What it does |
|---|---|---|---|
| `title` | text, required | | "Diabetes care". |
| `description` | text | | One sentence. |
| `icon` | icon name | `"stethoscope"` | One of the icons below. |

**Icons**: stethoscope, user-round-stethoscope, heart-pulse, heart,
hand-heart, activity, scan-heart, brain, eye, ear, bone, baby, smile, venus,
accessibility, person-standing, footprints, wind, pill, pill-bottle, tablets,
syringe, droplet, droplets, thermometer, microscope, test-tube, test-tubes,
dna, radiation, scan-face, bandage, cross, shield-plus, clipboard-plus,
clipboard-list, calendar-check, hospital, ambulance, apple, salad, weight,
scale, ribbon, video. (These are [Lucide](https://lucide.dev/icons) icons.
Ask a developer to add more in `src/core/lib/icon-names.ts`.)

## `qualifications`: list (education timeline)

| Field | Type | What it does |
|---|---|---|
| `degree` | text, required | "FCPS (Medicine)". |
| `institution` | text | "Bangladesh College of Physicians and Surgeons". |
| `year` | string | "2016". |

## `experience`: list (work timeline)

| Field | Type | What it does |
|---|---|---|
| `role` | text, required | "Associate Professor of Medicine". |
| `place` | text, required | "Dhaka Medical College". |
| `period` | text | `"2015 – 2020"` or `{ en: "2021 – present", bn: "২০২১ – বর্তমান" }`. |

## `testimonials`: list

| Field | Type | What it does |
|---|---|---|
| `name` | text, required | How the patient wants to be named, e.g. "Rina A.". |
| `text` | text, required | The review. |
| `role` | text | Context: "Patient since 2019". |
| `rating` | 1–5 | Star rating. |

Only publish real reviews, with the patient's permission (see the intake form).

## `faq`: list

| Field | Type |
|---|---|
| `q` | text, required (question) |
| `a` | text, required (answer) |

The FAQ is also published as structured data for Google.

## `gallery`: list

| Field | Type | What it does |
|---|---|---|
| `src` | image, required | Landscape 4:3 works best. |
| `alt` | text, required | What the photo shows, for blind visitors and Google. |
| `caption` | text | Shown under the photo. |

## `contact`

| Field | Type | What it does |
|---|---|---|
| `whatsapp` | phone | Powers every WhatsApp button and the floating WhatsApp button. |
| `phone` | phone | Main number. The "Call" buttons use it, falling back to the first chamber's `serialPhone`. |
| `email` | email | |
| `address` | text | Only needed if it differs from the chambers. |
| `mapEmbedUrl` | link | Shows a map in the Contact section. In Google Maps: Share → Embed a map → copy only the `src="…"` link (starts with `https://www.google.com/maps/embed?`). Leave empty for a lighter page with map links only. |

## `socials`

`facebook`, `youtube`, `linkedin`, `instagram`: full `https://` links.
They're shown as icons in the footer.

## `seo`

| Field | Type | Default | What it does |
|---|---|---|---|
| `title` | text | "Name \| Title" | Browser-tab and Google title. |
| `description` | text | generated | The sentence under the title in Google. If empty, it's written from the name, speciality, degrees and chambers, in each language. |
| `ogImage` | image | generated | Link-preview image for WhatsApp/Facebook (1200×630 JPG/PNG). If empty, a branded card with the name and photo is generated. |
| `noindex` | boolean | `false` | `true` asks search engines not to list the site. For previews and demos only. |

The engine always outputs language alternates, `sitemap.xml`, `robots.txt`
and schema.org data (Physician with each chamber as a MedicalClinic, plus
the FAQ).

## `features`

| Field | Default | What it does |
|---|---|---|
| `whatsappButton` | `true` | Floating WhatsApp button in the corner (needs `contact.whatsapp`). |
| `karigorCredit` | `true` | Small "Website by Karigor" line in the footer. |

## `strings`: reword built-in labels

Every label the engine prints (buttons, section titles, menu items) has a
default in English and Bangla. Override any of them per client:

```ts
strings: {
  "cta.book": { en: "Get a serial", bn: "সিরিয়াল নিন" },
  "contact.intro": "Call between 10am and 8pm.",
},
```

Lookup order: engine default → preset wording → `strings` in this file.
An unknown key stops the build. `{name}` and `{count}` are filled in
automatically where they appear.

| Group | Keys |
|---|---|
| Menu | `nav.about`, `nav.services`, `nav.chambers`, `nav.appointment`, `nav.qualifications`, `nav.testimonials`, `nav.gallery`, `nav.faq`, `nav.contact`, `nav.menu`, `nav.openMenu`, `nav.closeMenu`, `nav.home`, `nav.skipToContent` |
| Buttons | `cta.book`, `cta.call`, `cta.callForSerial`, `cta.whatsapp`, `cta.whatsappUs`, `cta.directions`, `cta.email` |
| WhatsApp | `whatsapp.message` (pre-filled message, `{name}` = doctor), `whatsapp.floatLabel` |
| Language switch | `lang.label`, `lang.en`, `lang.bn`, `lang.enShort`, `lang.bnShort` |
| Doctor | `doctor.bmdc`, `doctor.yearsExperience` |
| Hero | `hero.factYears`, `hero.factChambers`, `hero.schedule` |
| About | `about.eyebrow`, `about.title` (`{name}`), `about.designation`, `about.degrees` |
| Services | `services.eyebrow`, `services.title`, `services.intro` |
| Chambers | `chambers.eyebrow`, `chambers.title`, `chambers.intro`, `chambers.days`, `chambers.time`, `chambers.serial` |
| Appointment | `appointment.eyebrow`, `appointment.title`, `appointment.step1.title`, `appointment.step1.text`, `appointment.step2.title`, `appointment.step2.text`, `appointment.step3.title`, `appointment.step3.text` |
| Qualifications | `qualifications.eyebrow`, `qualifications.title`, `qualifications.education`, `qualifications.experience` |
| Reviews | `testimonials.eyebrow`, `testimonials.title`, `testimonials.rating` (`{count}`) |
| Gallery | `gallery.eyebrow`, `gallery.title` |
| FAQ | `faq.eyebrow`, `faq.title`, `faq.intro` |
| Contact | `contact.eyebrow`, `contact.title`, `contact.intro`, `contact.emergency`, `contact.phone`, `contact.whatsapp`, `contact.email`, `contact.address`, `contact.locations`, `contact.mapTitle` |
| Footer | `footer.quickLinks`, `footer.contact`, `footer.followUs`, `footer.rights`, `footer.websiteBy`, `footer.disclaimer` |
| Social | `social.facebook`, `social.youtube`, `social.linkedin`, `social.instagram` |
| SEO | `seo.description` (`{name}`, `{title}`, `{degrees}`, `{chambers}`), `seo.chambers` (`{list}`) |
| 404 page | `notFound.title`, `notFound.back` |
| Misc | `common.opensInNewTab` |

The current wording of each key is in `src/core/i18n/strings.ts` (engine
defaults) and `src/presets/doctor.ts` (doctor wording).

## Compatibility promise

Configs written for v1.x keep building on every later v1.x. New fields are
always optional. Fields are never removed or renamed within a major version.
If a major version (v2.0.0) needs config changes, its CHANGELOG entry lists
them under "Upgrade notes".
