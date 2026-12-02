# HDS JSONForms App Viewer

Viewer and tester for translating HDS model data to jsonforms.io

Inspiration from: https://github.com/eclipsesource/jsonforms-react-seed

Live: https://healthdatasafe.github.io/app-web-jsforms/


## Stack
- Vite + React + TypeScript

## Run locally

```bash
npm install
npm run dev
```

Then open https://app-web-jsforms.backloop.dev:5173/ (HTTPS on localhost through
[backloop.dev](https://backloop.dev)).

## Build

```bash
npm run build
```

The build uses the GitHub Pages base path `/app-web-jsforms/`.

## Deploy

```bash
npm run deploy
```

Builds into a `gh-pages` worktree at `dist/`, then commits and pushes the `gh-pages` branch
(GitHub Pages serves its root). Runs from a clean `main` only; skips the push when nothing changed.


## License

[BSD-3-Clause](LICENSE)
