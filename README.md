# jcalahi.github.io

Personal CV site for Julius Calahi, live at **https://jcalahi.github.io**.

Built with [Astro](https://astro.build), React (TSX islands), TypeScript and Tailwind CSS v4. Deployed to GitHub Pages by GitHub Actions on every push to `main`.

## Updating content

Everything on the page comes from one typed file: **`src/data/cv.ts`**. Edit your summary, skills, case studies, jobs or links there, and the page updates.

Search the file for `TODO` to find the placeholders still to fill in (LinkedIn and Upwork links, case study results, the AI project).

- **CV download:** replace `public/julius-calahi-cv.pdf` with your latest PDF (keep the file name).
- **Case study screenshot:** put an image in `public/work/` and set `image: '/work/your-file.png'` on that case study.
- **Link preview image:** `public/og.png` (1200×630) is what LinkedIn, Slack and email show when the link is shared.

## Local development

Requires Node.js 22 or newer.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # type-check and build to dist/
npm run preview  # serve the built site
```

## Project structure

```
src/
  data/cv.ts                 # all content
  layouts/Base.astro         # <head>, SEO and Open Graph tags
  components/
    Header.astro             # name, nav, intro, before → after wins
    Skills.tsx               # interactive "Skills, with receipts" (React island)
    SelectedWork.astro       # case study cards
    CaseVisual.astro         # drawn visuals for case studies
  pages/index.astro          # the page
  styles/global.css          # Tailwind theme (colors, fonts)
public/                      # favicon, CV PDF, og.png
.github/workflows/deploy.yml # GitHub Pages deploy
```

## First-time GitHub Pages setup

In the repo on GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
