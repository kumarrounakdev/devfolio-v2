# Devfolio v2

A macOS-inspired personal developer portfolio built with React, Vite, and GSAP.  
It presents projects, skills, education, and contact details inside an interactive desktop-style interface, with a mobile-friendly iOS-style layout.

**Live demo:** [kumarrounak.is-a.dev](https://kumarrounak.is-a.dev/)

![Portfolio preview](./public/og-cover.png)

## Features

- **Desktop-style UI** — menu bar, dock, draggable/resizable-feeling windows, and desktop shortcuts.
- **Built-in app windows** — Portfolio, Projects, About, Skills, Education, Resume, GitHub, Contact, Settings, Terminal, and Guide.
- **Mobile experience** — switches to a phone-style home screen/app layout on smaller/touch screens.
- **Theme support** — light/dark appearance with system preference support.
- **Config-driven content** — personal details and portfolio data live in `src/data/`.
- **Motion-aware** — GSAP animations with reduced-motion support.
- **Performance-minded** — lazy-loaded window chunks and a static production build.

## Tech Stack

- [React 19](https://react.dev/)
- [Vite](https://vite.dev/)
- [GSAP](https://gsap.com/)
- [Lucide React](https://lucide.dev/)
- Plain CSS (no UI framework)

## Getting Started

### Prerequisites

- Node.js (LTS recommended)
- npm

### Install & run

```bash
npm install
npm run dev
```

### Production build

```bash
npm run build
npm run serve
```

`npm run serve` previews the production build locally.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Create a production build in `dist/` |
| `npm run serve` | Preview the production build |
| `npm run check` | Run static checks (`scripts/check.mjs`) |
| `npm run smoke` | Run headless smoke tests (`scripts/smoke.mjs`) |
| `npm test` | Run checks + smoke tests (including reduced-motion pass) |

## Project Structure

```text
src/
  components/   Shared UI (menu bar, dock, desktop, window frame, widgets, phone UI)
  windows/      App windows and window registry
  data/         Portfolio content/config (profile, projects, skills, education, legal)
  hooks/        Theme, window manager, media/motion, and utility hooks
  styles/       Global/theme/layout/window styles
  utils/        Helpers (links, storage, weather, etc.)
public/         Static assets (favicon, OG image, resume PDF, headers)
scripts/        Check and smoke test scripts
```

## Customize

Update the content in `src/data/`:

- `portfolio.js` — name, role, headline, contact links, site URL, location, resume/avatar settings
- `projects.js` — project entries and categories
- `skills.js` — skills/stack groups
- `education.js` — education timeline
- `legal.js` — settings/legal text content

Unconfigured values are handled safely (for example, empty links/buttons are hidden instead of pointing to placeholders).

## Deployment

This is a static Vite app. Build with `npm run build` and deploy the `dist/` folder to any static hosting provider (Vercel, Netlify, Cloudflare Pages, etc.).

## Author

**Rounak Kumar**  
- Portfolio: [kumarrounak.is-a.dev](https://kumarrounak.is-a.dev/)
- GitHub: [@kumarrounakdev](https://github.com/kumarrounakdev)
- LinkedIn: [kumar-rounak-dev](https://www.linkedin.com/in/kumar-rounak-dev/)
