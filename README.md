# MAURER — Official Artist Site

Single-page site for Berlin-based techno artist **MAURER**, built with Vite + React. The page showcases bio, music, live dates, visuals, video sets, collective info, and a booking/contact form.

## Tech Stack
- React 19 with TypeScript
- Vite 6 for bundling/dev server
- Tailwind Play CDN for styling utilities (no build-time Tailwind config needed)
- lucide-react for icons, d3 for the animated hero visual

## Getting Started
**Requirements:** Node.js 18+ and npm.

1) Install dependencies  
`npm install`

2) Run the dev server  
`npm run dev`  
The app defaults to `http://localhost:3000`.

3) Build for production  
`npm run build`

4) Preview the production build  
`npm run preview`

There are no required environment variables; the `.env.local` file is unused and can be deleted or left ignored.

## Project Structure
```
maurer-official-artist-site/
├─ index.html             # Vite entry, loads Tailwind CDN + fonts
├─ src/
│  ├─ main.tsx            # React entry point
│  ├─ App.tsx             # Top-level layout
│  ├─ index.css           # Base styles (fonts, scrollbars, resets)
│  ├─ constants.ts        # Copy for nav, bio, gigs, releases, collective
│  ├─ types.ts            # Shared TypeScript types
│  └─ components/         # UI sections (Hero, Music, Gigs, Gallery, etc.)
├─ package.json           # Scripts and dependencies
├─ tsconfig.json          # TS config
└─ vite.config.ts         # Vite config + path alias (@ -> src)
```

### Editing Content
- Update `src/constants.ts` for navigation, bio text, upcoming gigs, releases, and collective details.
- Replace placeholder images (picsum URLs) in components with artist assets.
- Social links in `src/components/Footer.tsx` and ticket links in `src/constants.ts` can point to real destinations.

## Deploying to GitHub
1) Initialize a repo and push:  
```
git init
git add .
git commit -m "feat: add maurer artist site"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```
2) Build the site: `npm run build` (outputs to `dist/`).  
3) Deploy the `dist/` folder to your host of choice (GitHub Pages, Netlify, Vercel, etc.). For GitHub Pages you can publish the `dist` directory from the main branch or a `gh-pages` branch.

## Notes
- Tailwind styles are provided via the CDN in `index.html`; no additional Tailwind setup is required.
- Icons: lucide-react. Animations: d3 powers the hero waveform.
- If you add new assets, keep them in `public/` or import them inside `src/` so Vite can bundle them.
