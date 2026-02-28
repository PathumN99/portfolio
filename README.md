# Portfolio

A responsive React portfolio site built with TypeScript, Vite, and shadcn/ui. Deploys to GitHub Pages.

## Tech stack

- **TypeScript** – type-safe React
- **React 18** – UI
- **Vite** – dev server (with HMR/auto reload) and build
- **shadcn/ui** – components (Tailwind-based)
- **Tailwind CSS v4** – styling

## Prerequisites

**Node.js 24** (or 20.19+ / 22.13+). The project uses an `.nvmrc` file.

```bash
nvm use        # if you use nvm and have Node 24 installed
# or
nvm install 24 && nvm use 24
```

## Development

```bash
npm install
npm run dev
```

Runs at [http://localhost:3000](http://localhost:3000) with hot reload.

## Build

```bash
npm run build
```

Output is in `dist/`. Preview with:

```bash
npm run preview
```

## GitHub Pages deployment

**Option A – GitHub Actions (recommended)**

1. In the repo **Settings → Pages**, set **Source** to **GitHub Actions**.
2. The workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) runs on push to `deployment` (or trigger it manually via **Actions**). It builds the app with the correct base path and deploys to GitHub Pages.
3. If your repo name is not `portfolio`, the workflow sets `VITE_BASE_PATH` from the repo name. The site will be at `https://<username>.github.io/<repo-name>/`.

**Option B – Manual deploy**

To build and push the `dist/` folder to the `gh-pages` branch (use if **Pages** is set to “Deploy from a branch” → `gh-pages`):

```bash
npm run deploy
```

This runs `predeploy` (build) then publishes `dist/` to the `gh-pages` branch via the `gh-pages` package.

## Personal info

Edit [`src/data/personal-info.json`](src/data/personal-info.json) to keep your name, tagline, greeting, and other copy in one place. Use this file across the app for consistent content.

## Code quality

- **Prettier** – run `npm run format` to format, or `npm run format:check` to check.
- **Husky** – a pre-commit hook runs Prettier on staged files via `lint-staged` when you commit.

---

