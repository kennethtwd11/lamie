# Lammie design — Astro migration

This project migrates the approved static HTML website to Astro while preserving its original page markup, styling, image assets, and browser-side navigation.

## Pages

- `src/pages/index.astro` → `/index.html` (homepage)
- `src/pages/biografie.astro` → `/biografie.html`
- `src/pages/ter-steege.astro` → `/ter-steege.html`
- `src/pages/schilderijen.astro` → `/schilderijen.html`
- `src/pages/servies.astro` → `/servies.html`
- `src/pages/nieuws.astro` → `/nieuws.html`
- `src/pages/contact.astro` → `/contact.html`

## Preserved assets

The original asset paths are preserved under `public/`:

- `public/css/site.css`
- `public/js/nav.js`
- `public/img/*`

This allows the existing relative references such as `css/site.css` and `img/...` to continue working from the root-level `.html` pages.

## Run locally

Requires Node.js 18.20.8+, 20.3.0+, or 22.0.0+.

```bash
npm install
npm run dev
```

Open the local URL printed by Astro.

## Production build

```bash
npm run build
npm run preview
```

The production output is written to `dist/`.

## Migration approach

The original HTML page documents were retained as the page markup inside `.astro` files. Original CSS, JavaScript, images, metadata, links, and content were not intentionally redesigned or rewritten. Script tags are marked `is:inline` so browser-side behavior remains browser-side.

The `build.format: 'file'` setting keeps the original `.html` URL structure.

## Visual verification still required

Run the site locally and compare each page with the original approved HTML version at desktop, tablet, and mobile widths. Check navigation, gallery interactions, anchors, external links, and image loading before deployment.

The source package includes a README and a dated fact-check note under `docs/` for reference.


## Shared Astro components

The site uses a shared layout and reusable components:

- `src/layouts/SiteLayout.astro` — document head, fonts, stylesheet, shared page structure and navigation script.
- `src/components/SiteHeader.astro` — shared header and navigation; marks the current page automatically.
- `src/components/SiteFooter.astro` — shared footer.
- `src/pages/*.astro` — page-specific content and metadata.

The original page content, CSS, images, links, and page-specific scripts are retained. The refactor centralizes the shared header/footer without redesigning their appearance.
