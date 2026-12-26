#!/usr/bin/env bash
# Mini PC auto-publish. Run from a systemd timer (see deploy/).
# If origin/main has new commits: pull, build, deploy to Cloudflare, ping IndexNow for new news posts.
# Needs on the mini PC: git, node 20+, CLOUDFLARE_API_TOKEN + CLOUDFLARE_ACCOUNT_ID in /etc/amiowed.env.
set -euo pipefail
cd "$(dirname "$0")/.."
SITE="${INDEXNOW_SITE:-https://amiowedcompensation.com}"
exec 9>/tmp/amiowed-autopublish.lock; flock -n 9 || exit 0

git fetch -q origin main
OLD=$(git rev-parse HEAD); NEW=$(git rev-parse origin/main)
[ "$OLD" = "$NEW" ] && exit 0

git merge -q --ff-only origin/main
npm ci --silent
npx next build
test -f out/index.html
npx wrangler deploy

# New news posts since the previous deploy (slug lines added to lib/news.jsx).
SLUGS=$(git diff "$OLD" "$NEW" -- lib/news.jsx | sed -n 's/^+ *slug: "\([^"]*\)".*/\1/p')
URLS=""
for s in $SLUGS; do URLS="$URLS $SITE/news/$s/"; done
[ -n "$URLS" ] && URLS="$URLS $SITE/news/"
# shellcheck disable=SC2086
node scripts/indexnow.mjs $URLS || echo "indexnow failed (deploy itself succeeded)"
echo "deployed $NEW"
