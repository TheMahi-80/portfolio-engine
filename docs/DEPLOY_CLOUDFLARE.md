# Deploying to Cloudflare (free plan)

Each client site is a folder of static files (`out/`) served by Cloudflare.
There is no server, no database and nothing to pay for: the free plan covers
hosting, HTTPS, the custom domain and automatic deploys from GitHub.

## Workers or Pages?

Cloudflare can host a static site two ways, and both serve `out/` the same way:

- **Workers with static assets (recommended).** Cloudflare's docs now
  recommend Workers for new projects. New features go there, and Pages is
  kept working but no longer developed. The repo includes `wrangler.jsonc`
  for this.
- **Pages.** Still fully supported. It has one advantage: it can attach a
  subdomain (`www.drayesha.com`) through a single CNAME record at the
  registrar, without moving the domain's DNS to Cloudflare.

Use Workers unless the client's domain **can't** have its nameservers moved
to Cloudflare. Workers custom domains need Cloudflare to run the domain's DNS
(see [Custom domain](#custom-domain)). Moving nameservers is free and is the
normal setup.

Both read `public/_headers` (security and cache headers) and the generated
`public/_redirects` (`/en/` → `/`). Sync copies both into `out/`.

`wrangler.jsonc` is the same in every repo. It serves `out/` with no Worker
code: every request is a free static asset request. Unknown URLs get
`out/404.html` with a real 404 status, and `/bn` redirects to `/bn/`.

## Workers: first deploy (about 10 minutes)

You need a Cloudflare account (one for the agency is fine; every client is a
separate Worker) and the client repo pushed to GitHub.

1. Cloudflare dashboard → **Workers & Pages** → **Create** → **Import a
   repository** (Workers tab). Connect GitHub the first time and give the
   Cloudflare app access to the `karigor-agency` repos.
2. Pick the client repo, e.g. `karigor-agency/client-dr-ayesha-rahman`.
3. Settings:

   | Setting | Value |
   |---|---|
   | Project (Worker) name | the repo name, e.g. `client-dr-ayesha-rahman` |
   | Production branch | `main` |
   | Build command | `npm run build` |
   | Deploy command | `npx wrangler deploy` (the default) |
   | Non-production branch builds | **enabled** (gives preview URLs), keep the default command |
   | Root directory | `/` (leave empty) |
   | Build variable | `NODE_VERSION` = `24` |

   The Worker name in the dashboard wins over `"name"` in
   `wrangler.jsonc`, so leave the file alone.
4. **Save and Deploy.** The first build takes 1–2 minutes. The site is then
   live at `https://client-dr-ayesha-rahman.<your-account>.workers.dev`.
   (`<your-account>` is the account's workers.dev subdomain, shown in
   **Workers & Pages → Overview**.)
5. If the domain isn't ready yet, set `site.url` in `client/site.config.ts`
   to that workers.dev address and push. Canonical links, the sitemap and
   link previews use `site.url`.

### From then on

- **Push to `main`**: production updates in about a minute.
- **Push any other branch**: a preview build gets its own URL, shown in the
  Worker's **Deployments** tab and on the GitHub commit or pull request.
  Use this to show the client changes before they go live.
- **A failed build doesn't touch the live site.** The previous version keeps
  serving. The build log (Worker → **Deployments** → **View build**) shows the
  same friendly config errors as your terminal.
- **Rollback**: Worker → **Deployments** → pick an older version → **Rollback**.

### Deploying from your laptop (fallback)

If GitHub or Cloudflare's builds are down:

```bash
npx wrangler login                                   # once, in the browser
npm run build
npx wrangler deploy --name client-dr-ayesha-rahman   # always pass the Worker name
```

## Pages: first deploy (alternative)

1. **Workers & Pages** → **Create** → **Pages** tab → **Import an existing
   Git repository** → pick the client repo.
2. Framework preset: **None**. Build command `npm run build`. Build output
   directory `out`. Environment variable `NODE_VERSION` = `24`.
3. **Save and Deploy.** The site is live at `https://<project>.pages.dev`.
   Pushing to `main` deploys production; other branches get
   `https://<branch>.<project>.pages.dev` previews.

Pages ignores `wrangler.jsonc`: it has no `pages_build_output_dir`, so Pages
uses the dashboard settings above.

## Custom domain

The usual case: the client bought `drayesha.com` (or `drayesha.com.bd`) from
a Bangladeshi registrar or reseller and keeps it registered there. Only the
**DNS** moves to Cloudflare. The registration, renewal and billing stay where
they are.

### 1. Add the domain to Cloudflare (free plan)

1. Cloudflare dashboard → **Add a domain** → type `drayesha.com` → choose
   **Free** → let Cloudflare scan the existing DNS records.
2. **Check the scanned records before continuing.** If the client has email
   on this domain (Google Workspace, Zoho, cPanel email), the `MX` and `TXT`
   records must be there. Get them from the registrar's DNS page and add any
   that are missing, or email stops working. Delete old `A`/`CNAME` records
   for `drayesha.com` and `www` that point to a previous website host.
3. Cloudflare shows **two nameservers**, like `ada.ns.cloudflare.com` and
   `bob.ns.cloudflare.com`.

### 2. Change the nameservers at the registrar

1. Log in to the registrar's client area. The client may need to do this
   part, or share the login once.
2. Domains → `drayesha.com` → **Nameservers** → choose **custom nameservers**
   → replace all the existing ones with Cloudflare's two → save.
3. Turn off **DNSSEC** at the registrar if it's on. You can turn it on again
   later from Cloudflare's DNS settings.
4. Wait. Cloudflare emails when the domain is active, usually within a few
   hours, sometimes up to 24.

**`.bd` / `.com.bd` domains (BTCL):** nameserver changes go through BTCL's
domain portal or the reseller that sold the domain, and can take a few
working days. Request the change early.

### 3. Attach the domain to the site

**Workers:** Worker → **Settings** → **Domains & Routes** → **Add** →
**Custom domain** → `drayesha.com`. Repeat for `www.drayesha.com`.
Cloudflare creates the DNS records and the HTTPS certificate on its own.

**Pages:** Project → **Custom domains** → **Set up a custom domain** →
`drayesha.com`, then `www.drayesha.com`.

### 4. One address only: redirect `www` to the bare domain

Cloudflare → the domain → **Rules** → **Redirect Rules** → **Create rule**
→ template **"Redirect from WWW to root"** → deploy. (Free plan.) Then
`www.drayesha.com/anything` permanently redirects to `drayesha.com/anything`.

Also check **SSL/TLS** → **Edge Certificates** → **Always Use HTTPS** is on.

### 5. Point the site at its new address

```ts
// client/site.config.ts
site: { url: "https://drayesha.com", … }
```

Commit and push. Then check:

- [ ] `https://drayesha.com` and `https://drayesha.com/bn/` load with a padlock.
- [ ] `http://www.drayesha.com` ends up at `https://drayesha.com`.
- [ ] `https://drayesha.com/sitemap.xml` lists `https://drayesha.com/…` addresses.
- [ ] Pasting the link into WhatsApp shows the preview card. (WhatsApp
      caches previews: test with `https://drayesha.com/?v=1` if you shared an
      older version.)
- [ ] The client's email still works (send a test).
- [ ] Submit the sitemap in [Google Search Console](https://search.google.com/search-console).

### If the nameservers can't be moved

Sometimes the registrar doesn't allow custom nameservers, or another company
manages the domain's DNS and won't hand it over. Then:

1. Host the site on **Pages** instead of Workers.
2. At the registrar's DNS page, add `CNAME www → <project>.pages.dev`, then
   add `www.drayesha.com` as the Pages custom domain.
3. Use the registrar's URL-forwarding feature to send `drayesha.com` to
   `https://www.drayesha.com`, if it has one.
4. Set `site.url` to `https://www.drayesha.com`.

## Free plan limits

- Static asset requests are free and unlimited on Workers and Pages. This
  setup runs no Worker code.
- Each file can be at most 25 MiB. Sync shrinks photos to well under 1 MB.
- Each push uses a minute or two of build time, far inside the free
  allowance.
- No paid add-ons are needed or used. Don't enable Workers Paid, Argo,
  Images or Analytics Engine. Cloudflare Web Analytics (free, no cookies)
  is fine if a client asks for visitor counts, but the CSP in `_headers`
  must allow its script first, which is an engine change.

## Things that are not supported in v1

- Server code: API routes, contact forms that send email, logins, databases.
  The engine is fully static by design. Contact goes through WhatsApp,
  phone, email and Maps links.
- `next/image` optimization at request time. Images are optimized at build
  time by `npm run sync`.
- Headers or redirects in `next.config.ts`. Use `public/_headers` (engine)
  and `public/_redirects` (generated by sync).
