# Fitnex Gym Solapur — Static HTML, CSS & Vanilla JS Website

Pure static website for **Fitnex Gym Solapur** (Asra Bridge, Jule Solapur) with zero framework or build dependencies.

## Folder Structure

- `index.html` — Complete semantic HTML5 landing page and modals
- `css/styles.css` — Standalone CSS3 styling, typography, responsive grids, and transitions
- `js/data.js` — Gym data (disciplines, standards, schedule, memberships, FAQ)
- `js/app.js` — Vanilla JavaScript interactions (filters, carousel, accordion, booking modal, `localStorage`, scroll animations)
- `assets/images/` — Local photography assets

## Running Locally

Open `index.html` with any static web server, or run:

```bash
npm run dev
```

## Deploying to GitHub Pages

1. Push this repository to GitHub on the `main` branch.
2. In **Settings → Pages → Build and deployment → Source**, choose **GitHub Actions** (uses `.github/workflows/deploy.yml`) or deploy directly from the `main` branch root (`/`).
