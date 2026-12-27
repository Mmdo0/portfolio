# MMDS Portfolio — Mohammad Shakeri

Personal bilingual (Persian RTL / English LTR) portfolio of **Mohammad Shakeri (MMDS)** — Creative Front-End Developer, Motion Designer, and Video Editor — rebuilt from scratch with a navy glassmorphism design system, subtle CSS 3D depth, and semantic color accents.

## Tech Stack

- **React 19** + **Vite**
- **Tailwind CSS v4** (`@tailwindcss/vite`) with all design tokens defined in `@theme` (`src/index.css`)
- **Framer Motion** for sliding 3D pills (`layoutId`) and pointer-driven CSS 3D tilt (respects `prefers-reduced-motion`)
- **React Router DOM v7** with SPA refresh fallbacks (`vercel.json`, `public/_redirects`, `public/404.html`)
- **i18next / react-i18next** (Persian default RTL, English LTR, persisted in `localStorage`)
- **Self-hosted fonts via `@fontsource`**: `Vazirmatn`, `Sora`, and `JetBrains Mono`
- **Lucide React** + inline SVG brand icons

## Quick Start

```bash
npm install
npm run dev
```

Build & lint for production:

```bash
npm run lint
npm run build
npm run preview
```

## Contact Form Setup (Web3Forms or Formspree)

The contact form sends real messages and never displays a success state until the remote service confirms delivery. It also includes client-side validation and a hidden honeypot field against spam.

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Configure **one** of the two services:

### Option 1: Web3Forms (Recommended)
1. Go to [web3forms.com](https://web3forms.com) and enter `mohammad.shakri.1384@gmail.com` to receive your free Access Key.
2. Paste it into `.env`:
   ```env
   VITE_WEB3FORMS_KEY=your-real-access-key
   ```

### Option 2: Formspree
1. Create a form at [formspree.io](https://formspree.io) and copy its endpoint URL.
2. Paste it into `.env` (and leave `VITE_WEB3FORMS_KEY` empty):
   ```env
   VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/xxxxxxxx
   ```

3. Restart the dev server (`npm run dev`) or rebuild (`npm run build`) after updating `.env`.

## Adding Projects, Videos, or a CV

- **Web Projects:** Edit `src/data/projects.js` (bilingual `{ fa, en }` title & description; setting `liveUrl: '#'` renders a disabled "Coming Soon" button).
- **Video Portfolio:** Edit `src/data/videos.js` (bilingual `{ fa, en }` title & description, thumbnail, MP4 URL, and category).
- **Contact & Social Links:** Edit `src/data/contact.js`.
- **Download CV Button:** Place your PDF at `public/cv.pdf`. The footer automatically detects it and displays the **Download CV** button only when `public/cv.pdf` exists.

## Deployment & `/video` Refresh Support

Refreshing `/video` works out of the box across hosts:
- **Vercel:** Handled by `vercel.json`
- **Netlify / Cloudflare Pages:** Handled by `public/_redirects`
- **GitHub Pages:** Handled by `public/404.html` + restore script in `index.html` (if deploying under a subpath like `/portfolio/`, set `VITE_BASE_PATH=/portfolio/` during build and update `pathSegmentsToKeep = 1` in `public/404.html`, or switch `BrowserRouter` to `HashRouter` in `src/main.jsx`).
