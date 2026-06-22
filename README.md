# Tyron Sarvida Demate — Software QA Engineer Portfolio

A personal portfolio built with **React + Vite**, showcasing 5+ years of
experience in software quality assurance: manual & functional testing, test
automation, and mobile / cross-browser testing.

🔗 **Live site:** https://TyronIsDemate.github.io/qa-portfolio/

## Tech stack
- **React 18** — component-based UI
- **Vite** — fast dev server & build
- **GitHub Actions** — auto-deploys to GitHub Pages on every push to `main`

## Project structure
```
qa-portfolio/
├─ index.html              # Vite entry
├─ vite.config.js          # base path for GitHub Pages
├─ src/
│  ├─ main.jsx             # React entry
│  ├─ App.jsx              # composes all sections
│  ├─ index.css            # global styles / design tokens
│  ├─ data/content.js      # ← EDIT YOUR CONTENT HERE
│  └─ components/          # Navbar, Hero, Skills, Experience, ...
└─ .github/workflows/      # Pages deployment
```

## Editing content
Almost everything (profile, skills, experience, projects, metrics) lives in
[`src/data/content.js`](src/data/content.js). Edit that one file — no need to
touch the components.

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
```

## Build
```bash
npm run build      # outputs to dist/
npm run preview    # preview the production build
```

## Deployment
Push to `main` → GitHub Actions builds and publishes automatically.
(Repo Settings → Pages → Source must be set to **GitHub Actions**.)
