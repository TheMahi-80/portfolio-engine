# Karigor Portfolio Engine

One codebase, many client websites. Fill in `client/site.config.ts`, drop the
client's photos into `client/assets/`, build, and you get a fast, bilingual
(English/Bangla), fully static website ready for Cloudflare's free plan.

First niche: **doctors**. More niches (engineers, restaurants, hospitals) are
added later as presets, without rewriting the engine.

## Quick start

```bash
nvm use            # Node 24 (see .nvmrc)
npm install
npm run dev        # http://localhost:3000 (Bangla: /bn/)
```

| Command | What it does |
|---|---|
| `npm run dev` | Local dev server. Restart it after changing fonts or `client/assets`. |
| `npm run build` | Static site in `out/`. |
| `npm run preview` | Serves `out/` locally, the way Cloudflare will. |
| `npm run sync` | Checks the config and prepares fonts/assets (runs automatically). |
| `npm run typecheck` / `npm run lint` | Quality checks. |
| `npm run check` | Typecheck + lint + build: run before merging to `main`. |

## Where things go

```
client/              ZONE 2: per client
  site.config.ts     the one file that defines a client's site
  assets/            logo and photos, referenced as "/assets/<file>"
src/core/            ZONE 1: engine (sections, theme, i18n, SEO, config loader)
src/presets/         ZONE 1: niche presets (doctor.ts)
src/app/             ZONE 1: thin Next.js routes
src/custom/          ZONE 3: rare per-client custom sections (empty here)
scripts/sync.ts      config check + font/asset generation
scripts/new-client.sh  creates a client repo with the template history
public/_headers      Cloudflare security and cache headers
wrangler.jsonc       Cloudflare Workers static-assets config
docs/                operator guides
```

Clients only change Zones 2 and 3, and template updates only change Zone 1,
so `git merge template/main` never conflicts. The full rules are in
[CLAUDE.md](CLAUDE.md).

## A bad config fails loudly

```
✖ Site config check failed

client/site.config.ts has 2 problems:

  1. theme.primary
     theme.primary must be a hex color like "#0E7C66". Pick one at https://htmlcolorcodes.com.

  2. chambers[0].serialPhone
     This chamber's serialPhone doesn't look like a phone number. Use international format, e.g. "+8801712345678".
```

## Docs

- [docs/NEW_CLIENT.md](docs/NEW_CLIENT.md): repos, new client repo → config → deploy
- [docs/CONFIG_REFERENCE.md](docs/CONFIG_REFERENCE.md): every config field
- [docs/INTAKE_FORM.md](docs/INTAKE_FORM.md): client questionnaire mapped to config fields
- [docs/UPDATING_CLIENTS.md](docs/UPDATING_CLIENTS.md): releases and pulling template updates into client repos
- [docs/DEPLOY_CLOUDFLARE.md](docs/DEPLOY_CLOUDFLARE.md): hosting, previews and custom domains
- [CHANGELOG.md](CHANGELOG.md): what changed in each version
