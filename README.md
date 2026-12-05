# Tessa Tung — Portfolio

Local Astro preview. Use Node.js 24 and pnpm 12.

```sh
pnpm install
pnpm dev
```

The dev server prints the local preview URL. Use `pnpm build` to generate the static website in `dist/`.

- `src/pages/index.astro` controls the home page and its project cards.
- `src/pages/project/` contains the four independent Astro pages for Handoff, Crypto Earn, InvestNFT, and Worca.
- `src/layouts/SiteShell.astro` contains the shared site navigation and document shell.
- `src/styles/project.css` contains the original project typography, spacing, and image sizing.
- `public/images/` contains copies of the public images from the original portfolio.

Edit a project's Astro file to change its content or structure. All four projects are linked locally from the homepage.
