# Devfolio v2

A macOS-inspired personal developer portfolio built with **React 19, Vite, and GSAP**.  
Instead of a static landing page, this project turns a portfolio into an interactive desktop experience with real app windows, a dock, menu bar, keyboard-friendly navigation, and a mobile iOS-style presentation.

**Live demo:** [kumarrounak.is-a.dev](https://kumarrounak.is-a.dev/)

> Built to showcase my work as a Full Stack Developer (MERN) with experience in n8n automation and workflow-driven products.

## Why This Project Stands Out

- **Product-minded UI engineering:** Recreates a desktop OS feel (windows, dock, menu bar, shortcuts) while keeping the content readable and usable.
- **Thoughtful UX details:** Includes reduced-motion support, theme switching, keyboard interactions, focus handling, and responsive behavior across desktop/mobile.
- **Performance-aware architecture:** Lazy-loads non-critical app windows so the initial experience stays lighter.
- **Maintainable content system:** Portfolio content is driven by data files (`src/data/`) instead of hardcoded component copy.
- **Tested behavior:** Includes static checks and headless smoke tests (including a reduced-motion pass) to catch regressions.

## Features

- **Desktop experience**
  - Menu bar with app/actions
  - Dock with app launching
  - Draggable window workflow with open/minimize/zoom/close states
  - Desktop shortcuts for key apps

- **Portfolio apps/windows**
  - Portfolio, Projects, About, Skills, Education, Resume
  - GitHub, Contact, Settings, Terminal, Guide
  - Project details view with structured project content

- **Mobile experience**
  - Switches to a phone-style home screen/app layout on smaller/touch devices
  - Preserves the same portfolio content in a mobile-native interaction model

- **Customization & theming**
  - Light/dark appearance (with system preference support)
  - Centralized personal/project data configuration
  - Safe handling for unconfigured links/fields (hidden instead of broken placeholders)

- **Accessibility & motion**
  - Semantic landmarks and labeled controls
  - Keyboard-accessible interactions in key UI flows
  - `prefers-reduced-motion` support and reduced-motion mode checks

## Tech Stack

- **Frontend:** React 19, JSX
- **Build Tool:** Vite
- **Animation:** GSAP
- **Icons:** Lucide React
- **Styling:** Plain CSS (custom design system/tokens, no UI framework)
- **Testing/Checks:** Node scripts + JSDOM smoke tests

## Engineering Notes

- **Window management:** A dedicated window manager handles window state (open/minimize/maximize/z-order/position) and transitions.
- **Code splitting:** The main window loads first; other windows are lazy-loaded as separate chunks for better initial load.
- **Config-driven content:** Personal details, projects, skills, education, and legal/settings content are separated into `src/data/`.
- **Reliability checks:** `npm test` runs static checks and smoke tests, including a reduced-motion run.

## Getting Started

### Prerequisites

- Node.js (LTS recommended)
- npm

### Install

```bash
npm install
```

### Run locally

```bash
npm run dev
```

### Build and preview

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

## Customize for Your Own Use

Update content in `src/data/`:

- `portfolio.js` — name, role, headline, contact links, site URL, location, resume/avatar settings
- `projects.js` — project entries and categories
- `skills.js` — skills/stack groups
- `education.js` — education timeline
- `legal.js` — settings/legal text content

## Deployment

This is a static Vite app.

1. Run `npm run build`
2. Deploy the generated `dist/` folder to a static host (Vercel, Netlify, Cloudflare Pages, etc.)
