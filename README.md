# The Raleigh Painter

Multi-page React website for **The Raleigh Painter** — Residential Interior & Exterior Painting, Cabinet Refinishing, and Drywall Repair serving Knightdale, Raleigh, and the Triangle, NC.

## Pages & Features

- **Home (`/`)**: Hero showcase, Triangle homeowner value proposition, Sherwin-Williams warranty highlights, high-value residential specialties, and interactive Google 5-Star review carousel.
- **Interior & Exterior Painting (`/interior-exterior-painting`)**: Filterable room-by-room portfolio with detail lightbox modal and the 4-Step Multi-Step Painting Standard.
- **Free Estimate Form (`/free-estimate`)**: Virtual estimate request form with project scope selection, room/ceiling/surface options, timeline selector, and drag-and-drop room photo upload with previews.
- **Responsive Design & Navigation**: Precision-aligned sticky navbar, mobile drawer navigation, custom brand SVG logo (`public/logo.svg` & `public/favicon.svg`), and consistent responsive grid alignment.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## GitHub Push & Vercel Deployment

1. **Push to GitHub**:
   ```bash
   git add .
   git commit -m "Build The Raleigh Painter multi-page React site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/the-raleigh-painter.git
   git push -u origin main
   ```
2. **Deploy to Vercel**:
   - Import the GitHub repository in the Vercel dashboard (Framework Preset: **Vite**, Build Command: `npm run build`, Output Directory: `dist`), **or** run `npx vercel --prod` from the project root.
   - `vercel.json` is preconfigured with SPA rewrites so all client-side routes (`/interior-exterior-painting`, `/free-estimate`) resolve cleanly on refresh.
