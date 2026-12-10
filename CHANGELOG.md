# Changelog

All notable engine changes. Versions follow [Semantic Versioning](https://semver.org):
MAJOR = a client config needs changes, MINOR = new features/options (old configs
still work), PATCH = fixes. A MAJOR entry always lists the config changes under
"Upgrade notes". How releases reach clients: [docs/UPDATING_CLIENTS.md](docs/UPDATING_CLIENTS.md).

## [Unreleased]

## [1.0.0] - 2026-12-10

First release: complete static websites for doctors from one config file.

### Engine
- Next.js 16 static export (`out/`), TypeScript strict, Tailwind CSS 4.
  No server code: contact goes only through `tel:`, `wa.me`, `mailto:` and
  Google Maps links.
- `client/site.config.ts` contract (Zod schema in `src/core/lib/schema.ts`)
  with plain-English error messages, editor autocomplete via
  `satisfies SiteConfig`, and defaults for every optional field.
- `npm run sync` (runs before dev, build and typecheck): validates the
  config, checks that every `/assets/...` image exists, copies and optimizes
  photos (max 1920px, re-compressed, camera/GPS metadata stripped, 640w and
  1080w copies, cached), and generates the font module, image manifest and
  `_redirects`.
- Three-zone layout: engine (`src/core`, `src/presets`, `src/app`,
  `scripts`), client data (`client/`), client overrides (`src/custom/`, with
  the `sections.ts` extension point for one-off sections).
- Section registry: preset order, `layout.sections` / `layout.hide`,
  automatic hiding of empty sections, background alternation over the
  visible sections.
- Doctor preset: section order, menu, and doctor wording ("Book serial",
  "Treatments").

### Sections (doctor)
- Navbar (sticky, small client-side mobile menu), hero (`split`,
  `centered`, `image-bg`), about, services (`cards`, `list`, `icons`),
  chambers, appointment steps, qualifications and experience timeline,
  testimonials, gallery, FAQ (no-JS accordion), contact (optional Google Maps
  embed), footer, and a floating WhatsApp button.
- A branded monogram replaces the doctor photo when none is set.

### Languages
- English and Bangla, either one as the default at `/`, the other at
  `/{lang}/` with the right `<html lang>`. Any text field takes one string
  or `{ en, bn }`, falling back to English. Engine numbers use Bangla digits
  on Bangla pages.
- Every UI label in both languages (`src/core/i18n/strings.ts`). Presets and
  clients can reword any label through `strings`.
- No-JS language switch, skip link, `/en/` → `/` redirect for
  English-default sites.

### Design
- Theme from two brand colors: full 50–950 shades, with text colors
  computed to pass WCAG AA for any color (stress-tested across 12 × 12
  colors × 3 styles).
- Three styles: classic (serif headings, accent-rule labels, tinted
  sections, brand footer), modern (bold sans, pill labels, soft shadows,
  deep footer), minimal (square corners, hairline dividers, light footer).
- 14 Latin and 4 Bangla Google fonts, self-hosted at build time. Corner
  radius options.
- Mobile-first layouts checked at 360px, 768px and 1280px. CSS-only scroll
  reveal (skipped for reduced motion). Visible focus everywhere.

### SEO and performance
- Metadata: title, a generated description, canonical, hreflang with
  x-default, Open Graph and Twitter cards, theme color, `seo.noindex` for
  previews.
- JSON-LD: Physician with each chamber as a MedicalClinic, WebSite, FAQPage.
  `sitemap.xml` with language alternates, `robots.txt`.
- Generated favicon, Apple touch icon and a 1200×630 link-preview card with
  the doctor's name and photo, used when the client supplies none.
- Responsive images (`srcset`/`sizes`, width/height), only the default
  language's font preloaded. Lighthouse mobile 97–98 (English) and 93–97
  (Bangla); 100 for accessibility, best practices and SEO.

### Hosting
- `public/_headers`: security headers (CSP, HSTS, frame and referrer
  policies) and cache rules.
- `wrangler.jsonc` for Cloudflare Workers static assets (free plan): real
  404 status, trailing-slash handling. Pages works too.

### Demo and docs
- Demo client in `client/`: fictional bilingual "Dr. Demo Rahman" with two
  chambers and generated SVG illustrations (no real people or photos).
  Placeholder phone numbers use the unassigned 010 prefix.
- `scripts/new-client.sh`: creates a client repo with the template history.
- Docs: `NEW_CLIENT.md`, `CONFIG_REFERENCE.md`, `INTAKE_FORM.md`,
  `UPDATING_CLIENTS.md`, `DEPLOY_CLOUDFLARE.md`.

[Unreleased]: https://github.com/karigor-agency/portfolio-engine/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/karigor-agency/portfolio-engine/releases/tag/v1.0.0
