# ROVERA

Official marketing website for **ROVERA** — a 3-acre luxury plotted enclave of 24 gated villa plots on Devanahalli–Doddaballapura Road, North Bengaluru.

## Stack

- React 19 + TypeScript + Vite
- Leaflet + OpenStreetMap (monochrome location map)
- Token-driven CSS design system (`src/styles/tokens.css`, `src/styles/global.css`)

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Hosting (Vercel)

1. Import this repository in Vercel.
2. Framework preset: **Vite** (`npm run build`, output directory `dist`).
3. `vercel.json` is pre-configured with SPA rewrites, security headers, and static asset caching.

## Meta Ads / Pixel setup

1. Create a `.env` file (or add an environment variable in Vercel) using `.env.example`:
   ```
   VITE_META_PIXEL_ID=YOUR_PIXEL_ID
   ```
2. Update the placeholder domain `https://rovera.in` in `index.html`, `public/robots.txt`, and `public/sitemap.xml` once your live custom domain is connected.
3. Lead form submissions and `tel:` contact clicks automatically fire standard Meta Pixel `Lead` and `Contact` events when `VITE_META_PIXEL_ID` is set.
