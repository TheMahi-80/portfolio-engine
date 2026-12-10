# New client: from intake form to live site

This guide takes a new client from a filled intake form to a live website.
Plan on about half a day once you have the content and photos.

## How the repos fit together

Everything lives in the GitHub organization **`karigor-agency`**:

| Repo | Visibility | What it is |
|---|---|---|
| `portfolio-engine` | public | This template: the engine, plus the demo content in `client/`. |
| `karigor-ops` | private | Business docs: intake forms, prompts, SOPs, pricing, client tracker. |
| `demo-doctor` | **public** | The sales demo, created from the template like any client. |
| `client-<name>` | private | One per client, e.g. `client-dr-ayesha-rahman`. |

Each client repo is a **clone of the template with its full history**. Its
`template` remote points back to `portfolio-engine`. That shared history is
what lets you merge engine improvements later with `git merge template/main`
(see [UPDATING_CLIENTS.md](UPDATING_CLIENTS.md)).

> **Don't use GitHub's "Use this template" button.** It copies the files
> without the history, so template updates can never be merged into the
> client repo.

The **three-zone rule** keeps those merges conflict-free:

| Zone | Paths | Edited in |
|---|---|---|
| 1. Engine | `src/core/`, `src/presets/`, `src/app/`, `scripts/`, `public/_headers`, `wrangler.jsonc`, `docs/`, config files | the template only |
| 2. Client data | `client/site.config.ts`, `client/assets/` | the client repo |
| 3. Client overrides | `src/custom/` | the client repo, rarely |

In a client repo you only touch Zones 2 and 3. If a client needs something
the engine can't do, either improve the engine in the template (and merge it
in), or build a one-off section in `src/custom/` (see `src/custom/README.md`).

## Before you start

- [ ] The [intake form](INTAKE_FORM.md) is complete and the client has
      approved the text (English and Bangla).
- [ ] You have the photos (see the [photo checklist](#photos)).
- [ ] You know the domain, or you'll launch on the free `*.workers.dev` address first.
- [ ] Node.js 24 (`nvm use` reads `.nvmrc`), git, and SSH access to `karigor-agency`.

## 1. Create the client repo

Pick a slug: lowercase, dashes, usually the doctor's name, for example
`dr-ayesha-rahman`. The repo will be `client-dr-ayesha-rahman`.

**With the script.** Run it from the folder where you keep client repos,
using the script from your local template checkout:

```bash
~/karigor/portfolio-engine/scripts/new-client.sh dr-ayesha-rahman
# or start from a specific release:
~/karigor/portfolio-engine/scripts/new-client.sh dr-ayesha-rahman v1.0.0
```

The script clones the template, renames the remote, adds the client's
`origin`, and prints the next steps. It doesn't touch GitHub.

**By hand** (this is exactly what the script does):

```bash
git clone git@github.com:karigor-agency/portfolio-engine.git client-dr-ayesha-rahman
cd client-dr-ayesha-rahman
git remote rename origin template
# create the empty private repo client-dr-ayesha-rahman on GitHub first, then:
git remote add origin git@github.com:karigor-agency/client-dr-ayesha-rahman.git
git push -u origin main
```

Create the GitHub repo **empty**: no README, `.gitignore` or license. With
the GitHub CLI: `gh repo create karigor-agency/client-dr-ayesha-rahman --private`.

Then, inside the repo:

```bash
git push -u origin main   # only if you used the script; the manual steps already pushed
npm install
npm run dev               # http://localhost:3000 and http://localhost:3000/bn/
```

## 2. Replace the demo content

The repo starts with the demo doctor. Replace it in two places.

**`client/site.config.ts`.** Keep the file's structure and edit the values,
using the intake form. Each answer on the form names its config field.
[CONFIG_REFERENCE.md](CONFIG_REFERENCE.md) explains every field. Your editor
autocompletes field names and flags typos as you type.

- Set `site.url` to the final address (`https://drayesha.com`). If the domain
  isn't ready, use the `workers.dev` address and change it at launch.
- Delete sections you have no content for, or leave them as empty lists
  `[]`. Empty sections hide automatically.
- Replace the demo's placeholder phone numbers and `example.com` email.
  Search the file for `0100000000` and `example`.
- Remove the comment block at the top that says it's the demo.

**`client/assets/`.** Delete the demo illustrations (`doctor-portrait.svg`,
`chamber-*.svg`, `gallery-*.svg`, `hero-clinic.svg`) and add the client's
photos. Refer to them in the config as `"/assets/<file name>"`.

If something is wrong, `npm run dev` and `npm run build` stop with a plain
explanation, for example: *"chambers[0].serialPhone doesn't look like a phone
number. Use international format, e.g. "+8801712345678"."*

### Photos

Use JPG for photos, and PNG or SVG for logos. Big files are fine: `npm run
sync` shrinks them, removes hidden location data, and makes phone-sized
copies. The originals in `client/assets/` are never modified. Names should be
lowercase with dashes, like `chamber-dhanmondi.jpg` (names are case-sensitive).

| Photo | Field | Shape | Minimum size |
|---|---|---|---|
| Doctor portrait | `doctor.photo` | Portrait 4:5, face in the upper third | 1000 × 1250 |
| Chamber photos | `chambers[].photo` | Landscape 16:9 | 1280 × 720 |
| Gallery | `gallery[].src` | Landscape 4:3 | 1200 × 900 |
| Hero background (only for `layout.hero: "image-bg"`) | `hero.image` | Wide; keep the right side interesting, text covers the left | 1920 × 1080 |
| Logo (optional) | `site.logo` | Wide SVG or PNG with transparent background | 40 px tall on screen |
| Tab icon (optional) | `site.favicon` | Square PNG or SVG | 180 × 180 |
| Link-preview image (optional) | `seo.ogImage` | 1200 × 630 JPG or PNG | 1200 × 630 |

Without `site.favicon` and `seo.ogImage`, the engine generates a brand-colored
icon and a link-preview card with the doctor's name and photo.

Write `alt` text for every gallery photo, describing what it shows
("Reception desk at the Dhanmondi chamber"). It's read aloud to blind
visitors and helps Google.

## 3. Check it

```bash
npm run check      # typecheck + lint + build: must pass
npm run preview    # serves out/ like Cloudflare will
```

Then go through it by eye:

- [ ] Phone width (open DevTools, about 390 px) and desktop, **both languages**.
- [ ] Every call, WhatsApp, email and directions link opens the right number or place.
- [ ] Bangla text was approved by the client (spelling, honorifics, chamber names).
- [ ] The BMDC number is correct.
- [ ] `/og.png` (the link-preview card) looks right.
- [ ] The design choices are confirmed with the client: style (`theme.style`),
      colors, hero layout (`layout.hero`), services layout (`layout.services`).

## 4. Commit, push, deploy

```bash
git add -A
git commit -m "Dr. Ayesha Rahman: initial site"
git push
```

Then connect the repo to Cloudflare: [DEPLOY_CLOUDFLARE.md](DEPLOY_CLOUDFLARE.md).
After that, every push to `main` updates the live site in about a minute.

## 5. Hand over and record

- [ ] Add a row to the client tracker in `karigor-ops`: client, repo, Worker
      name, domain, launch date, and **template version**
      (`git describe --tags --abbrev=0`).
- [ ] Send the client the live link and the link-preview check (paste the link
      into WhatsApp).
- [ ] Ask the client to search Google for their name in a few weeks. To speed
      it up, submit `https://<domain>/sitemap.xml` in Google Search Console.

## Requests that don't fit the config

Handle each request at the lowest level that works:

1. **Content** (new text, another chamber, different wording): edit
   `client/site.config.ts`. Any built-in label can be reworded through
   `strings` (see CONFIG_REFERENCE).
2. **Look and feel**: `theme` (colors, style, fonts, corner radius).
3. **A different design for a section**: switch its variant in `layout`, or
   reorder or hide sections with `layout.sections` / `layout.hide`.
4. **Something truly one-off**: a component in `src/custom/`, registered in
   `src/custom/sections.ts` (`src/custom/README.md` shows how).

If several clients would want the same thing, build it in the template
instead, release a new version, and merge it into the clients.

## The demo site

`demo-doctor` is made the same way: run `scripts/new-client.sh demo-doctor`
(names starting with `demo-` keep their name) and create the GitHub repo as
**public**. The demo content is already in place. Before publishing, set
Karigor's own WhatsApp number and Facebook page in its config.

From then on, edit the demo in the `demo-doctor` repo. Don't edit it in the
template's `client/`: after v1.0.0 the template never changes `client/`, so
client merges never conflict there.
