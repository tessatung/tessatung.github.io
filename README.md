# Tessa Tung — Portfolio

Local Astro preview. Use Node.js 24 and pnpm 12.

```sh
pnpm install
pnpm dev
```

The dev server prints the local preview URL. Use `pnpm build` to generate the static website in `dist/`.

- `src/pages/index.astro` controls the home page and its project cards.
- `src/pages/project/automating-design-to-engineering-handoff.astro` controls the Handoff case study.
- `src/pages/project/worca.astro` controls the Worca gallery.
- `src/layouts/SiteShell.astro` contains the shared site header and footer.
- `public/images/` contains copies of the public images from the original portfolio.

Each case owns its markup and styles. Crypto Earn and InvestNFT link to their existing Webflow case pages until migrated.
