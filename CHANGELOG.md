# Changelog

## [Unreleased]

### Changed

- Lint toolchain: eslint 10 and its plugins (dev only). `eslint-plugin-import` (no eslint 10 release) replaced by
  `eslint-plugin-import-x` with the same rules; `eslint-plugin-react` wrapped with `@eslint/compat` and an npm
  override of its eslint peer; `argsIgnorePattern: '^_'` on `no-unused-vars`. No app code change.

### Added

- **Licence: BSD-3-Clause** (2026-11-20, plan 132): `LICENSE`, `package.json` `license` and `author`, README
  footer, set with `source-licenser` (`npm run license`).
