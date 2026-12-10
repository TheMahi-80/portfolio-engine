#!/usr/bin/env bash
# Creates a local client repo from the template WITH its git history, so
# template updates can be merged later (`git merge template/main`).
# It only works locally: it does not create anything on GitHub or push.
#
#   scripts/new-client.sh                      # asks for the client slug
#   scripts/new-client.sh dr-ayesha-rahman     # → ./client-dr-ayesha-rahman
#   scripts/new-client.sh dr-ayesha-rahman v1.0.0   # start from a specific release
#   scripts/new-client.sh demo-doctor          # names starting "demo-" keep their name
#
# Settings (environment variables): KARIGOR_ORG (default karigor-agency),
# TEMPLATE_URL (default git@github.com:$KARIGOR_ORG/portfolio-engine.git).
# See docs/NEW_CLIENT.md.
set -euo pipefail

ORG="${KARIGOR_ORG:-karigor-agency}"
TEMPLATE_URL="${TEMPLATE_URL:-git@github.com:$ORG/portfolio-engine.git}"

slug="${1:-}"
version="${2:-}"
if [ -z "$slug" ]; then
  read -rp "Client slug (lowercase, dashes, e.g. dr-ayesha-rahman): " slug
fi
slug="$(printf '%s' "$slug" | tr '[:upper:]' '[:lower:]' | sed 's/^client-//')"
if ! [[ "$slug" =~ ^[a-z0-9]+(-[a-z0-9]+)*$ ]]; then
  echo "✖ \"$slug\" isn't a valid slug. Use lowercase letters, digits and dashes, e.g. dr-ayesha-rahman." >&2
  exit 1
fi
case "$slug" in
  demo-*) repo="$slug" ;;
  *) repo="client-$slug" ;;
esac

if [ -e "$repo" ]; then
  echo "✖ ./$repo already exists. Pick another slug or remove that folder." >&2
  exit 1
fi

echo "→ Cloning the template into ./$repo (full history)…"
git clone --quiet "$TEMPLATE_URL" "$repo"
cd "$repo"
git remote rename origin template
git fetch --quiet template --tags

if [ -n "$version" ]; then
  if ! git rev-parse -q --verify "refs/tags/$version" >/dev/null; then
    echo "✖ Template has no tag \"$version\". Available: $(git tag --list 'v*' | tr '\n' ' ')" >&2
    exit 1
  fi
  git reset --quiet --hard "$version"
fi

git remote add origin "git@github.com:$ORG/$repo.git"
template_version="$(git describe --tags --abbrev=0 2>/dev/null || echo "untagged")"

cat <<EOF

✔ ./$repo is ready (template $template_version).
  Remotes: template → $TEMPLATE_URL
           origin   → git@github.com:$ORG/$repo.git

Next steps (docs/NEW_CLIENT.md has the details):
  1. On GitHub, create an EMPTY repo "$ORG/$repo"
     (private for clients; no README, .gitignore or license), or run:
       gh repo create $ORG/$repo --private
  2. cd $repo && git push -u origin main
  3. npm install && npm run dev
  4. Edit client/site.config.ts and replace the demo images in client/assets/
  5. npm run check, then commit and push
  6. Deploy: docs/DEPLOY_CLOUDFLARE.md
  7. Client tracker: $repo is on template $template_version
EOF
