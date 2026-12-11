#!/usr/bin/env bash
# Publishes site/ to GitHub Pages (branch gh-pages).
# Bumps ?v=N in index.html so browsers load fresh files right away.
set -euo pipefail
cd "$(dirname "$0")/.."
if [ -f private/google-course.mjs ]; then node scripts/course.mjs build; fi
node --test tests/*.mjs >/dev/null || { echo "tests failed, not publishing"; exit 1; }
v=$(date +%Y%m%d%H%M)
sed -i -E "s/\?v=[0-9]+\"/?v=${v}\"/g" site/index.html
git add site/index.html
if [ -f site/content/google.locked.js ]; then git add site/content/google.locked.js; fi
git commit -qm "publish: site version ${v}" || true
git branch -D gh-pages -q 2>/dev/null || true
git subtree split --prefix site -b gh-pages >/dev/null
git push -q origin main
git push -q --force origin gh-pages
echo "published version ${v}"
