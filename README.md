# L3 SI · Semestre 5: learning platform

A static website for L3 Systèmes d'Information students (semester 5). It holds the
courses, TD, TP, tests and exams of every module, sorted the way students study them,
with each solution placed under its exercise.

- React 18 + Vite + TypeScript, Tailwind CSS v4, React Router, lucide-react, Fuse.js, react-pdf
- No backend. Progress, favorites and history are kept in the browser (localStorage).
- Interface in French. All interface text is in [src/i18n/index.ts](src/i18n/index.ts).

## Install and run

Requires Node.js 20 or newer.

```bash
npm install        # also copies the pdf.js fonts into public/pdfjs/
npm run content    # reads drive/ and builds the site's content
npm run dev        # http://localhost:5173
```

## Adding or updating course files

1. Put the files in `drive/`, using the same layout as the Google Drive folder:

   ```
   drive/
     Compilation (ABBAS)/        <- one folder per module: "Name (Teacher)"
       Cours/  TD/  TP/  Tests/  Examens & Rattrapage/  Résumé/ ...
         TD Solutions/           <- sub-folders are fine
     Emploi du Temps (S5).pdf    <- loose files go to the "Infos S5" section
   ```

2. Run `npm run content`.

The script ([scripts/build-content.js](scripts/build-content.js)):

- copies every file to `public/materials/`, only copying what changed and removing
  files that were deleted from `drive/`;
- writes `src/data/content.json` (modules → files, with title, type, size, category);
- sorts each file into **Cours, TD, TP, Tests, Examens, Ressources**, using the folder
  name first and then the file name (French or English). A file that fits nowhere goes
  to **Autres**. No file is ever dropped;
- links each solution to its exercise: `Solutions Séries 1+2` → Série 1 and Série 2,
  `Solution TP1 (…)` → TP 1, `Solution d'Examen 2024/2025` → Examen 2024/2025.
  Any file whose name or folder starts with "Solution" counts as a solution;
- orders files: chapters in order, each solution right after its exercise, and exams
  newest first.

**New academic year:** put that year's documents in a sub-folder named after the year,
for example `Système d'Exploitation (CHEHBOUR)/TD & TP/2026-2027/Série 3 [Semaphores].pdf`.
The most recent year folder counts as the current year. On the site, its files get a
highlighted year badge and are listed first, under "Cette année · 2026/2027", with the
older files under "Années précédentes". The home page also lists what is new. A
solution only links to exercises of the same year folder, so last year's
"Solution Série 3" is not attached to this year's Série 3.

A summary is printed at the end. Check the "autres" line to spot files that were not
classified.

**File names:** Windows does not allow `/ < > : ? *` in file names. Write years as
`2023-2024`; the site shows them as `2023/2024`. Text in `[brackets]` becomes the
subtitle, so `Série 3 [Semaphores]` shows as **Série 3** · Semaphores.

**Module descriptions, icons and colors** are set in
[scripts/modules.config.json](scripts/modules.config.json). A new module folder works
without an entry there and gets a generic description.

## Project structure

```
scripts/            build-content.js, modules.config.json, copy-pdfjs-assets.js, spa-fallback.js
src/
  components/       ui/ (Card, Badge, Tabs, SearchBar, ProgressBar, ThemeToggle, …),
                    layout/ (sidebar, mobile bars), viewer/ (PDF, image, code), FileRow, ModuleCard…
  pages/            Home, Module, Viewer, Search, MySpace, NotFound
  hooks/            useTheme, useStudy (favorites / done / recent), …
  data/             content.json (generated), types.ts, index.ts (helpers)
  lib/              colors, icons, formatting, storage
  i18n/             every piece of interface text
  index.css         Tailwind import + design tokens (@theme)
```

The design tokens (primary and accent colors, surface colors for light and dark,
radius, shadows, font) live in `src/index.css` under `@theme`. That is how
Tailwind v4 is configured; there is no `tailwind.config.js`.

## Adding a language

Copy the `fr` object in `src/i18n/index.ts`, translate the values, add it to
`dictionaries` and change `locale`. For Arabic, also set `<html lang="ar" dir="rtl">`
in `index.html`.

## Deploying (free)

`npm run build` regenerates the content from `drive/` and builds the site into `dist/`
(about 140 MB, almost all of it course files). Commit `drive/` to your repository;
`public/materials/` is generated and ignored by git.

- **Vercel**: import the repository. Framework: Vite, build command `npm run build`,
  output directory `dist`. `vercel.json` already handles page links.
- **Netlify**: build command `npm run build`, publish directory `dist`. `public/_redirects`
  already handles page links.
- **GitHub Pages**: build with the repository name as base path, then publish `dist/`
  (for example with the `actions/deploy-pages` action):
  ```bash
  BASE_PATH=/<repo-name>/ npm run build
  ```
  `dist/404.html` is created automatically so links like `/modules/compilation` work.

Files over 100 MB cannot be pushed to GitHub. The largest course file today is under 15 MB.

## Scripts

| Command | What it does |
|---|---|
| `npm run content` | Rebuild `content.json` and `public/materials/` from `drive/` |
| `npm run dev` | Development server |
| `npm run build` | Content + type check + production build in `dist/` |
| `npm run preview` | Serve `dist/` locally |
| `npm run typecheck` | TypeScript only |
