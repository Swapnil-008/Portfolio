# Portfolio

A modern, minimal personal portfolio built with React (Vite), Tailwind CSS,
and Framer Motion. Light/dark theme, fully responsive, and ready to deploy
on Vercel.

## Tech stack

- React 18 + Vite
- Tailwind CSS (custom design tokens: colors, fonts, shadows)
- Framer Motion (scroll reveals, hero animation)
- lucide-react (icons)

## Getting started

```bash
npm install
npm run dev       # http://localhost:5173
```

```bash
npm run build      # production build → dist/
npm run preview    # preview the production build locally
```

## Editing content

Every piece of visible copy — name, tagline, education, skills, projects,
experience, and social links — lives in **`src/data/portfolio.js`**. Update
that file and the whole site updates; no component changes needed.

Replace these placeholder files in `public/` with your own:

- `avatar.jpg` — profile photo
- `resume.pdf` — your résumé
- `projects/*.jpg` — project screenshots
- `og-image.png` — social share preview image (1200×630)
- `favicon.svg` — browser tab icon

## Folder structure

```
src/
  components/    reusable UI + layout components
    ui/          low-level primitives (Button, Card, Pill, Section, TerminalWindow)
  sections/      one file per page section (Hero, About, Skills, ...)
  hooks/         useTheme, useActiveSection
  data/          portfolio.js — single source of truth for content
  utils/         small helpers (cn.js)
  assets/        local images imported directly in components (optional)
```

## Deploying to Vercel

1. Push this project to a GitHub/GitLab/Bitbucket repo.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Vercel auto-detects Vite; `vercel.json` pins the build command
   (`npm run build`) and output directory (`dist`) explicitly.
4. Click **Deploy**. Every push to your main branch redeploys automatically.

Or from the CLI:

```bash
npm i -g vercel
vercel        # first deploy, follow the prompts
vercel --prod # subsequent production deploys
```

## Future enhancements

- Swap placeholder gradient images for real photography/screenshots.
- Add a blog or writing section powered by MDX.
- Add a contact form (e.g. via Formspree or a small serverless function)
  instead of mailto-only contact.
- Add view-transition/page-load choreography with Framer Motion's
  `AnimatePresence`.
- Wire up basic analytics (Vercel Analytics or Plausible).
- Add unit tests for hooks (`useTheme`, `useActiveSection`) with Vitest.
