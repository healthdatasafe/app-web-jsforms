#!/usr/bin/env bash
#
# Deploy to GitHub Pages: https://healthdatasafe.github.io/app-web-jsforms/
#
# The `gh-pages` branch is checked out as a git worktree at ./dist (gitignored),
# the app is built into it (vite base /app-web-jsforms/), then committed and pushed.
# Nothing on `main` is disturbed. Re-runnable; skips the push when nothing changed.
#
# Usage:  npm run deploy   (or: bash scripts/deploy.sh)
set -euo pipefail

cd "$(git rev-parse --show-toplevel)"
REMOTE="origin"

branch="$(git rev-parse --abbrev-ref HEAD)"
if [ "$branch" != "main" ]; then
  echo "✗ Deploy from main only (current branch: $branch)." >&2
  exit 1
fi
if [ -n "$(git status --porcelain)" ]; then
  echo "✗ Working tree is not clean; commit or stash first." >&2
  git status --short >&2
  exit 1
fi

echo "→ Preparing gh-pages worktree in ./dist"
git worktree remove --force dist 2>/dev/null || true
rm -rf dist
git worktree prune

# Ensure a gh-pages branch exists. Prefer the remote; otherwise create an
# ORPHAN (empty-tree) branch via plumbing so `main`'s working tree is untouched.
git fetch "$REMOTE" gh-pages 2>/dev/null || true
if git show-ref --verify --quiet "refs/remotes/$REMOTE/gh-pages"; then
  git branch -f gh-pages "$REMOTE/gh-pages"
elif ! git show-ref --verify --quiet refs/heads/gh-pages; then
  echo "→ Creating empty orphan gh-pages branch"
  empty_tree="$(git hash-object -t tree /dev/null)"
  init_commit="$(git commit-tree "$empty_tree" -m 'init gh-pages')"
  git branch gh-pages "$init_commit"
fi

git worktree add dist gh-pages
# Wipe tracked content (keep .git) so removed files don't linger.
find dist -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +

echo "→ Building (base /app-web-jsforms/)"
npm run build   # vite's emptyOutDir keeps dist/.git (the worktree link)
touch dist/.nojekyll

echo "→ Committing + pushing gh-pages"
cd dist
git add -A
if git diff --cached --quiet; then
  echo "Nothing changed; skipping push."
else
  git commit -q -m "Deploy $(git -C .. rev-parse --short HEAD) — $(date -u +%Y-%m-%dT%H:%MZ)"
  git push "$REMOTE" gh-pages
fi
cd ..

echo "
✓ Deployed to gh-pages: https://healthdatasafe.github.io/app-web-jsforms/"
