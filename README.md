# Tessa Tung — Portfolio

Local Astro preview. Use Node.js 24 and pnpm 12.

```sh
pnpm install
pnpm dev
```

The dev server prints the local preview URL. Use `pnpm build` to generate the static website in `dist/`. Every push to `main` builds and deploys the site to GitHub Pages via `.github/workflows/deploy.yml`.

- `src/pages/index.astro` controls the home page and its project cards.
- `src/pages/project/` contains the individual case studies linked from the homepage.
- `src/layouts/SiteShell.astro` contains the shared site navigation and document shell.
- `src/layouts/ProjectLayout.astro` contains the shared case-study heading, cover, project information, and table of contents.
- `src/styles/project.css` contains the shared project typography, spacing, and image sizing.
- `public/images/` contains copies of the public images from the original portfolio.

Edit `ProjectLayout.astro` or `project.css` to update the shared layout and styles across case studies. Each project controls its own cover, `meta` fields, and `sections`. The `sections` keys are anchor IDs in the story, and their order is the order in the table of contents. `meta.collaboration` is optional.

The default slot uses the standard text and media widths. A project can use the `cover` and `custom-content` slots for custom markup within the shared layout, as Withdrawal does for its conceptual cover and comparison panels.
