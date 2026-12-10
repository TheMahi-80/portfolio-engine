# Updating clients with engine improvements

Every client repo is a clone of `portfolio-engine` with its full history and
a `template` remote (see [NEW_CLIENT.md](NEW_CLIENT.md)). Engine
improvements reach a client with an ordinary `git merge`.

## How the template is developed

| Branch | Purpose |
|---|---|
| `main` | Always stable. Clients are created from it and updated from it. |
| `dev` | Active work. Merged into `main` only when `npm run check` passes. |
| `feature/*` | Short-lived branches off `dev` for a single change. |

Releases are **semver tags** on `main` (`v1.0.0`, `v1.1.0`, …), each with a
`CHANGELOG.md` entry:

| Bump | When | What clients need to do |
|---|---|---|
| PATCH `v1.0.1` | Fixes | Merge. |
| MINOR `v1.1.0` | New features or options; old configs still build | Merge. New options are optional. |
| MAJOR `v2.0.0` | A config field changed or was removed | Merge, then follow "Upgrade notes" in the CHANGELOG. |

### Releasing a new version (in the template repo)

```bash
git switch dev
# …work on feature branches, merge them into dev…
npm run check                       # must pass
# move the [Unreleased] CHANGELOG entries under a new "## [1.1.0] - YYYY-MM-DD" heading
npm version minor --no-git-tag-version   # bumps package.json (patch | minor | major)
git commit -am "Release v1.1.0"
git switch main
git merge --no-ff dev -m "Merge dev for v1.1.0"
git tag -a v1.1.0 -m "v1.1.0"
git push origin main dev --follow-tags
```

## Updating one client

```bash
cd client-dr-ayesha-rahman
git switch main && git pull                 # start from the client's latest
git fetch template --tags
git describe --tags --abbrev=0              # the version the client is on now
git log --oneline HEAD..template/main       # what's new (optional)

git merge template/main                     # latest stable…
# …or a specific release:  git merge v1.1.0

npm install                                 # in case dependencies changed
npm run check                               # must pass
npm run preview                             # look at it, both languages
git push                                    # Cloudflare redeploys
```

Then record the new version in the client tracker (`git describe --tags
--abbrev=0` prints it).

Read the CHANGELOG entries between the client's version and the new one
first. Nothing should be needed for PATCH or MINOR releases. For a MAJOR
release, apply the "Upgrade notes" to `client/site.config.ts` before running
`npm run check`.

If `npm run check` fails after the merge, the error message names the config
field or file to fix. To back out the merge entirely before pushing:
`git merge --abort` during a conflict, or `git reset --hard ORIG_HEAD` after
a finished merge.

## Updating all clients

A loop over the client repos you keep side by side in one folder. It merges
and builds each one, and pushes only if the build passes:

```bash
for d in client-*/ demo-*/; do
  (
    cd "$d" || exit
    echo "== $d"
    git switch -q main && git pull -q &&
    git fetch -q template --tags &&
    git merge --no-edit template/main &&
    npm install --silent && npm run check >/dev/null &&
    git push -q && echo "✔ $d → $(git describe --tags --abbrev=0)" ||
    echo "✖ $d needs attention (left unpushed)"
  )
done
```

Fix any repo marked ✖ by hand, using the steps above.

## Merge conflicts

Conflicts should not happen. The template only changes Zone 1 (engine
files), and client repos only change Zones 2 and 3 (`client/`, `src/custom/`).
A conflict means someone broke the zone rule. Here is how to resolve each kind:

**In an engine file** (`src/core/`, `src/presets/`, `src/app/`, `scripts/`,
`public/_headers`, `wrangler.jsonc`, `docs/`, `package.json`, configs): someone edited the engine inside
the client repo. Take the template's version:

```bash
git checkout --theirs -- src/core/path/to/file.tsx
git add src/core/path/to/file.tsx
```

If that client edit was needed, redo it the right way afterwards: either as
an engine improvement in the template (which every client then gets), or as a
`src/custom/` override.

**In `package-lock.json`**: take the template's version, then reinstall:

```bash
git checkout --theirs -- package-lock.json
npm install
git add package-lock.json
```

**In `client/`**: the template changed client files. After v1.0.0 the
template never does that, so this conflict should never come up. If it does,
keep the client's version: `git checkout --ours -- client/…`.

**In `src/custom/sections.ts`**: the template should never change this file
either. Keep the client's version.

Then finish the merge:

```bash
git commit                   # completes the merge
npm run check
git push
```

To catch zone-rule breaks before they cause conflicts, list every engine
file a client repo has changed:

```bash
git diff --stat template/main -- src/core src/presets src/app scripts public docs wrangler.jsonc package.json
```

The output should be empty.

## Tips

- Update the demo (`demo-doctor`) first and look at it before updating
  clients.
- Keep clients reasonably current. Merging v1.1 → v1.2 → v1.3 one release at
  a time is easier than jumping several versions, though both work.
- Don't rebase a client repo onto the template. Merge, so the history stays
  shared.
