#!/bin/sh
# Builds the site and publishes it to the gh-pages branch as a noindex preview.
# GitHub Pages serves it at https://<user>.github.io/<repo>/
set -e
cd "$(dirname "$0")/.."
REPO=$(basename -s .git "$(git remote get-url origin)")
URL=$(git remote get-url origin)
npm run build
OUT=$(mktemp -d)
cp -R dist/. "$OUT"
node scripts/preview-base.mjs "$OUT" "/$REPO"
cd "$OUT"
git init -q -b gh-pages
git add -A
git commit -q -m "Preview build $(date -u +%Y-%m-%dT%H:%MZ)"
git push -q -f "$URL" gh-pages
echo "Published: https://$(git -C "$OLDPWD" remote get-url origin | sed -E 's#https://github.com/([^/]+)/.*#\1#').github.io/$REPO/"
