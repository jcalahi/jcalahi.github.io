# jcalahi.github.io

Personal CV site for Julius Calahi, live at **https://jcalahi.github.io**.

Built with [Astro](https://astro.build), React (TSX islands), TypeScript and Tailwind CSS v4. Deployed to GitHub Pages by GitHub Actions on every push to `main`.

## Updating content

Everything on the page comes from one typed file: **`src/data/cv.ts`**. Edit your summary, skills, case studies, jobs, coursework or links there, and the page updates.

Case studies marked `draft: true` are kept in the file but not shown on the site. Search for `TODO` to find what they still need, then remove the `draft` line to publish them.

- **CV download:** replace `public/julius-calahi-cv.pdf` with your latest PDF (keep the file name).
- **Case study screenshot:** put an image in `public/work/` and set `visual: { type: 'screenshot', image: '/work/your-file.png', alt: '...' }` on that case study.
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
    SkillsSection.astro      # skills heading, wraps Skills.tsx
    Skills.tsx               # interactive skill picker (React island)
    Stats.astro              # headline numbers
    SelectedWork.astro       # case study cards
    CaseVisual.astro         # drawn visuals for case studies
    Experience.astro         # job history
    Coursework.astro         # AI coursework and education
    Contact.astro            # footer with email, CV and social links
    Container.astro          # shared page-width wrapper
    SectionHeading.astro     # shared section heading
  pages/index.astro          # the page: the sections, in order
  styles/global.css          # Tailwind theme (colors, fonts)
public/                      # favicon, CV PDF, og.png
.github/workflows/deploy.yml # GitHub Pages deploy
```

## First-time GitHub Pages setup

In the repo on GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
