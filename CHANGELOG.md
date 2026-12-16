# Changelog

## [Unreleased]

### Fixed

- GitHub Pages deploy: the build uses base `/app-web-jsforms/` (assets were requested from the domain root).
  New `npm run deploy` (`scripts/deploy.sh`): gh-pages worktree at `dist/`, build, `.nojekyll`, commit and push,
  skipped when unchanged; refuses to run off `main` or on a dirty tree. `scripts/setup.sh` no longer clones
  `gh-pages` into `dist/`.
- `@mui/material` (imported by the app) declared at 6.5.0, the version already installed through
  `@jsonforms/material-renderers`.
- Event-data preview recomputes on `eventData` (was keyed on `formData`); page title "HDS - Form Tester".

### Changed

- Dependabot highs (2026-12-16): ws 8.21.3 -> 8.23.3 (GHSA-37g9-w4hg-h9qr, via engine.io-client 6.6.9) and vite 5.4.21 -> 6.4.6 (dev, GHSA-587h-7wmj-h5pm); no source change.
- Dev server on https://app-web-jsforms.backloop.dev:5173/ (`vite-plugin-backloop.dev` 2.3.0, `backloop.dev`
  override 5.2.1). README commands and URL corrected.
- **hds-lib moved to the current release** (B-2026-11-30-21): `@hds/lib-js` 0.1.7 (pinned at `9b14b6b`, a commit
  not on hds-lib-js `main`) replaced by `hds-lib` `github:healthdatasafe/hds-lib-js#2.103.1`, so `npm run build`
  passes again. Imports now use the package's public exports (`l`, `localizableText`, `initHDSModel`, `HDSModel`)
  instead of `@hds/lib-js/types/...` paths. Items with `variations.eventType` (e.g. `body-weight`) need the
  variation chosen in the form before an event is shown (hds-lib 2.0.0 `eventTemplate()` no longer guesses the
  unit). The item list shows active items whose types this form builder supports (deprecated items and types
  such as `multi-select` or `datasource-search` are left out instead of failing on selection).
- Lint toolchain: eslint 10 and its plugins (dev only). `eslint-plugin-import` (no eslint 10 release) replaced by
  `eslint-plugin-import-x` with the same rules; `eslint-plugin-react` wrapped with `@eslint/compat` and an npm
  override of its eslint peer; `argsIgnorePattern: '^_'` on `no-unused-vars`. No app code change.

### Added

- CI: `.github/workflows/ci.yml` (npm ci, lint, build on pushes to `main` and on pull requests).
- **Licence: BSD-3-Clause** (2026-11-20, plan 132): `LICENSE`, `package.json` `license` and `author`, README
  footer, set with `source-licenser` (`npm run license`).
