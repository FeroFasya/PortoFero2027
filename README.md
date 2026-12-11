# PortoFero2027

Personal portfolio of **Feroga Radja Fasyahira (Fero)** built with **Vue 3**, **Vite**, and **Vue Router 4** as a Single-Page Application (SPA).

## Features
- **Home (`/`)**: Iridescent Hero with random Horizon/Diagonal light composition, Chrome Pixelify Sans typography, scroll & mouse 3D parallax, Sticky Stacked About Me Bento Grid with animated GIF mascots, Checkpoint router, Editorial Certificates list with category filters & modal preview, Architectural Contact block, and interactive Topographic Contour Flow footer.
- **My Clients (`/clients`, `/clients/:slug`)**: Dedicated dynamic showcase of client web projects with detail pages.
- **Creative Works (`/creative`, `/creative/:slug`)**: Dedicated dynamic showcase of AI, game-inspired, and engineering experiments.
- **CI/CD Ready**: Includes GitHub Actions build verification (`.github/workflows/ci.yml`) and Netlify SPA routing (`netlify.toml` + `public/_redirects`).

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploy to GitHub & Netlify

```bash
git add .
git commit -m "feat: initial Vue 3 portfolio setup"
git remote add origin https://github.com/FeroFasya/PortoFero2027.git
git push -u origin main
```

Then connect the GitHub repository in **Netlify** — build command (`npm run build`), publish directory (`dist`), and SPA fallback redirects (`/* -> /index.html`) are preconfigured automatically via `netlify.toml`.

## Structure

```text
├── .github/workflows/ci.yml
├── public/
│   ├── _redirects
│   └── images/
├── src/
│   ├── components/
│   ├── data/
│   ├── router/
│   ├── styles/
│   ├── views/
│   ├── App.vue
│   └── main.js
├── netlify.toml
├── package.json
└── vite.config.js
```
