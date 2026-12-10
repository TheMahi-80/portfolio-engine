# Karigor Portfolio Engine: rules for Claude Code

@AGENTS.md

## What this is

One reusable Next.js codebase that becomes a complete static website for a
client from **one config file** (`client/site.config.ts`) plus their photos
(`client/assets/`). First niche: doctors (`src/presets/doctor.ts`). More niches
are added later as presets.

This repo is a **template**. Every client gets a clone of it (with history) in
its own repo, with this template as the `template` git remote. Engine
improvements reach clients through `git merge template/main`.

Sites are 100% static (`out/`), hosted on Cloudflare's free plan
(`wrangler.jsonc`: Workers static assets with no Worker code; see
`docs/DEPLOY_CLOUDFLARE.md`). No server, no database, no paid services. Never
add a `main` script to `wrangler.jsonc`.

## The three-zone rule (most important)

| Zone | Paths | Edited where |
|---|---|---|
| 1. Engine | `src/core/`, `src/presets/`, `src/app/`, `scripts/`, `public/_headers`, `wrangler.jsonc`, `docs/`, config files | **Only in the template repo** |
| 2. Client data | `client/site.config.ts`, `client/assets/` | Per client |
| 3. Client overrides | `src/custom/` | Per client, rarely (empty in the template) |

- **First, work out which repo you're in.** If `git remote` lists a remote
  named `template`, this is a **client repo**.
- **In a client repo, never edit `src/core/`, `src/presets/`, `src/app/`, `scripts/` or
  other Zone 1 files.** If a request needs engine changes, say so and propose
  either (a) an engine improvement to make in the template repo, or (b) a
  `src/custom/` solution (see `src/custom/README.md`).
- **In the template repo, don't change `client/`** except deliberately (e.g.
  the demo config). Clients edit it too, so template changes there cause
  merge conflicts for every client.
- Handle a client request at the lowest level that works:
  1. Content → edit `client/site.config.ts`.
  2. Look and feel → `theme` in config.
  3. A different design for a section → switch the variant in `layout`.
  4. Truly one-off → a component in `src/custom/`, registered in `src/custom/sections.ts`.

## Never hard-code client content

No names, phone numbers, addresses, colors, or client text in components.
Everything comes from config via `getConfig()` (`src/core/lib/load-config.ts`,
the only engine file allowed to import `client/`; ESLint enforces this).
Generic UI labels ("Call for serial") live in `src/core/i18n/strings.ts`, in
both English and Bangla.

`cn()` only joins class names; it does not resolve conflicts (`p-0` vs
`p-6`). Expose a prop (`padded`, `size`, `variant`) or wrap the element
instead of passing an override class.

Style with theme tokens only: `bg-primary`, `text-on-primary`,
`text-primary-ink` (brand-colored text that passes contrast on white),
`bg-surface-alt`, `text-ink`, `text-ink-muted`, `border-line`, `rounded-card`,
`rounded-button`, `shadow-card`, `font-heading`. Never use raw hex colors or
fixed Tailwind palette colors (`bg-emerald-600`) in engine components.
The footer has its own palette (`bg-footer`, `text-footer-ink`,
`text-footer-text`, `text-footer-muted`, `border-footer-line`,
`bg-footer-chip`) because it is dark or light depending on the style.

Contrast is guaranteed by `build-theme.ts`, not by luck: every token pair
above passes WCAG AA for any brand color. Don't put brand-colored text on a
surface it wasn't computed for, and avoid alpha text (`text-white/60`) on
brand backgrounds. Dark panels set `[--focus-ring:...]` so focus stays visible.

Style presets (`theme.style`) set `data-style` on `<html>`. Use the
`classic:` / `modern:` / `minimal:` variants for structural differences
(e.g. `minimal:hidden`); put token differences in `src/core/theme/styles.ts`.
Images: always render config images with `<Img>` (or `DoctorPhoto`) and
pass `sizes` matching how wide the image is shown; sync makes the smaller
copies and `src/core/lib/images.generated.ts`. Text drawn into generated
PNGs (`src/core/seo/site-images.tsx`) must be Latin-only (`latinOnly()`).

Add `reveal` to content blocks for the CSS-only scroll fade (never in the
hero: it would delay the first paint).

## Static-export compatibility (mandatory)

`output: "export"`, `images.unoptimized`, `trailingSlash: true`. Never add:
API routes / route handlers that need a request, server actions, proxy
(middleware), ISR / `revalidate`, `cookies()` / `headers()`, next.config
`headers`/`redirects`/`rewrites`, `cacheComponents`, default `next/image`
optimization, or anything needing a Node server at runtime. Dynamic routes
need `generateStaticParams` and `dynamicParams = false`. Contact = `wa.me`,
`tel:`, `mailto:`, Google Maps links. No backend forms. Headers go in
`public/_headers`; redirects in the generated `public/_redirects`.

## How the engine fits together

- `client/site.config.ts` → validated by `src/core/lib/schema.ts` (Zod) via
  `validate-config.ts` (friendly errors) → `getConfig()`.
- `npm run sync` (runs before dev/build/typecheck): validates config, checks
  every `/assets/...` file exists, copies `client/assets` → `public/assets`,
  optimizes photos (resize, compress, strip GPS, 640w/1080w copies), writes
  `src/core/theme/fonts.generated.ts`, `src/core/lib/images.generated.ts`
  and `public/_redirects`. All outputs are git-ignored. Restart `npm run dev` after changing fonts
  or assets.
- Theme: `src/core/theme/build-theme.ts` turns `theme` into CSS variables
  injected in `<head>`; `globals.css` maps them to Tailwind utilities.
- Sections: `src/core/sections/index.ts` (registry) +
  `src/core/lib/section-registry.ts` (`resolveSections`: preset order →
  `layout.sections`/`layout.hide` → `src/custom` → hide empty sections).
- Every section gets `SectionProps`: `config`, `i18n` (`i18n.t(field)`,
  `i18n.ui("cta.book")`, `i18n.digits(n)`), `variant`, `visibleSections`.
  UI label lookup order: `strings.ts` → preset `strings` → client `strings`.
  Bangla text must never get letter-spacing (globals.css resets it).
- Routes: `src/app/(default)/` serves the default language at `/`;
  `src/app/[lang]/` serves every language at `/{lang}/`. Each has its own root
  layout so `<html lang>` is right; both render `RootDocument` + `SitePage`
  from `src/core/page/`. `src/app/global-not-found.tsx` is the 404.
- SEO: `src/core/seo/` (metadata, JSON-LD, generated images). Static route
  handlers in `src/app/` (`sitemap.ts`, `robots.ts`, `og.png/`,
  `favicon.svg/`, `apple-touch-icon.png/`) all use `dynamic = "force-static"`.

## Every engine change

1. Add an entry to `CHANGELOG.md` under `[Unreleased]`.
2. If the config shape changed: update `docs/CONFIG_REFERENCE.md` (and
   `docs/INTAKE_FORM.md` if it's a new client question).
3. **Keep configs backward compatible**: new fields optional or defaulted;
   never remove/rename a field in a minor version (deprecate first). Old client
   configs must keep building after `git merge template/main`.
4. `npm run typecheck`, `npm run lint` and `npm run build` must all pass
   (`npm run check` runs all three).

## Code style

TypeScript strict, no `any`. Small components; short comments only where
intent isn't obvious. Server Components by default; `"use client"` only for
real interactivity (language toggle, mobile menu). Mobile-first: most visitors
are on phones. Accessible: semantic HTML, alt text from config, visible focus,
respect `prefers-reduced-motion`.
