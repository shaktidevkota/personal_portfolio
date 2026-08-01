# Shakti Raj Devkota — Portfolio v2

Rebuilt as a modular React app: Tailwind CSS, Framer Motion, react-icons.

## Stack
- React 18 + Vite
- Tailwind CSS (custom design tokens in `tailwind.config.js`)
- Framer Motion (page/scroll animations)
- react-icons (Feather + Font Awesome 6 icon sets)

## Structure
```
src/
  components/   reusable UI: Navbar, cards, dividers, cursor glow, node field...
  sections/     one file per page section (Hero, About, Skills, ...)
  hooks/        useMousePosition, useScrollProgress, useTripleSlash
  animations/   shared Framer Motion variants
  data/         portfolio.js — ALL content lives here (edit this to update copy)
```

## Run locally
```
npm install
npm run dev       # http://localhost:5173
npm run build      # production build -> dist/
npm run preview     # preview the production build
```

## Editing content
Everything text-based — name, roles, projects, skills, education, experience,
certificates, contact links — lives in `src/data/portfolio.js`. Edit that file
and every section updates automatically; no need to touch components.

## Files to add yourself
Two files referenced by links are not bundled here (add them to the `public/`
folder, matching the filenames used in `src/data/portfolio.js`, or update the
paths):
- `shakti_resume.pdf` — your resume, linked from the navbar "Resume" button.
- `Shakti_Raj_Devkota_Internship_Certificate.pdf` — linked from the Nobel
  Coaching certificate card.

## Design notes
- Palette: near-black ink background, a precise jade green as the single
  accent, warm steel-grey neutrals, and a pale "edge" tone used for light
  sections.
- Type: Bricolage Grotesque (display), Inter (body), IBM Plex Mono (labels,
  data, tags) — a sharp/utility pairing rather than a generic sans stack.
- Hero is now centered, shows the full name as one block, and rotates through
  data-science-focused roles (no "Full-Stack Developer" — swapped for more
  data science-flavored titles). Edit `profile.roles` in `data/portfolio.js`.
- Added `DataScienceBootcamp` (github.com/shaktidevkota/DataScienceBootcamp)
  to the Projects grid.
- Sticky navbar with a scrollspy-driven active-section indicator (an
  animated pill that slides between links as you scroll — `useActiveSection`).
- Hover tilt + cursor-tracked glow on project and certificate cards
  (`useTilt`, built on Framer Motion values so it composes with hover-lift).
- Optional subtle 3D layer: a sparse, slow-drifting point field behind the
  hero via React Three Fiber (`ParticleField3D`). Code-split and lazy-loaded
  so it never blocks first paint.

### Subtle "warrior discipline" inspiration (original, non-copyrighted)
- `SwordsmanSilhouette` — an original, abstract geometric standing-figure
  silhouette (not a likeness of any character), rendered at ~7% opacity in
  the hero background as ambient atmosphere only.
- `CutDivider` — a single animated diagonal "cut" used as the seam between
  major sections, with a tiny minimalist line-art katana glyph marking the
  cut point (no realistic weapon render, just geometry).
- A quick green slash-flash (`SlashContext` / `SlashOverlay`) plays when you
  click a nav link, the logo, or a hero CTA — a fast visual beat, not a
  screen-blocking transition.
- `WindLeaves` — one or two simple leaf shapes occasionally drift across the
  whole page on a light gust (original SVG, not a persistent effect).
- `CursorTrail` — a faint green trail follows the cursor only while hovering
  a link or button, elsewhere the cursor is untouched.
- A quiet green ambient glow sits behind the top of every page (`App.jsx`),
  echoing the accent color rather than any specific artwork.
- Favicon: a small minimalist glowing green sword icon (`public/favicon.svg`,
  original line art).
- Hidden easter egg: type **zoro** anywhere on the page, or click the navbar
  logo three times quickly — either triggers a short slash flash and the
  line "Nothing Happened." (`useZoroEasterEgg`).

All of the above are intentionally quiet — full opacity, screen-filling
effects, or anime imagery were avoided on purpose so the first impression
stays "sharp software/data portfolio," with the references as a bonus for
anyone who notices.
