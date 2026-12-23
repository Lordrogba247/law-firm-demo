# Adeyemi & Hart LLP — Demo Law Firm Website

A fictional Lagos law firm website built with **React + plain CSS**
(no Tailwind, no animation libraries). It showcases ten interactive
animation techniques, each as its own labelled section/component.

Design language: deep navy / warm cream / burnt orange, with
**Fraunces** (display serif) + **Manrope** (sans) from Google Fonts.

## Run it

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

Production build:

```bash
npm run build
npm run preview
```

## The ten animations

| # | Technique | Where | How it works |
|---|-----------|-------|--------------|
| 1 | Exploded view | "How a deal comes apart" | Layered 3D stack separates along the Z axis, driven by scroll or a slider (`--explode` CSS variable) |
| 2 | Before / after hero | "From dispute to resolution" | Drag slider wipes between messy and resolved document scenes via `clip-path` |
| 3 | Liquid distortion | "Precedent, made fluid" | SVG `feTurbulence` + `feDisplacementMap` filter melts the artwork on hover |
| 4 | Venom button | Contact CTA | Gooey blobs ooze out and merge back through an SVG goo filter |
| 5 | Spiral gallery | "Inside the firm" | Cards on a 3D helix; scroll or drag winds the spiral (`--rot` variable) |
| 6 | Particle portrait | About | ~4,000 canvas particles form a partner silhouette; cursor repels them, springs pull them home |
| 7 | Image accordion | "What we do" | Practice-area volumes expand with `flex-grow` transitions |
| 8 | ASCII animation | "The section sign, in plain text" | Canvas character-ramp waves with a pulsing § glyph |
| 9 | 3D parallax | Hero | Mouse-driven layered depth: skyline, outlined wordmark, floating chips, tilting headline |
| 10 | Dither explosion | "Our crest, detonated" | Halftone-dot crest explodes on click with gravity, then reassembles |

Plus: sticky glass nav, practice-area marquee, count-up stats,
scroll-reveal choreography, team cards and testimonials.

## Structure

```
src/
  App.jsx                 page composition, nav, marquee, contact, footer
  index.css               all styles (plain CSS, organised by section)
  hooks/useReveal.js      IntersectionObserver scroll-reveal hook
  components/
    HeroParallax.jsx      9. 3D parallax hero
    BeforeAfter.jsx       2. before/after drag slider
    ImageAccordion.jsx    7. practice-area accordion
    ExplodedView.jsx      1. exploded deal structure
    LiquidDistortion.jsx  3. SVG liquid filter showcase
    ParticlePortrait.jsx  6. canvas particle portrait
    SpiralGallery.jsx     5. 3D spiral gallery
    AsciiAnimation.jsx    8. ASCII wave animation
    DitherExplosion.jsx   10. dither crest explosion
    VenomButton.jsx       4. gooey CTA button
    Stats.jsx             count-up statistics band
    People.jsx            team + testimonials
```

Notes:

- Real photography (hero, practice accordion, spiral gallery, partner
  portraits) is loaded from the Pexels CDN — free-to-use Pexels photos,
  with sources in `public/images/CREDITS.md`. The remaining
  animation sections (liquid distortion, particle portrait, ASCII, dither,
  exploded view, before/after) are still pure CSS/SVG/canvas art by design.
- Canvas animations pause when off-screen (IntersectionObserver) and
  `prefers-reduced-motion` is respected for scroll reveals.
- Fully responsive: accordion stacks vertically, nav collapses to a
  burger menu, grids reflow.

## Making it yours

- Firm name, copy and contact details live in `src/App.jsx` and the
  section components — search for "Adeyemi".
- Colours and fonts are CSS variables at the top of `src/index.css`.
- Swap any photo by pointing the `img` / `PHOTOS` entries in
  `HeroParallax.jsx`, `ImageAccordion.jsx`, `SpiralGallery.jsx` and
  `People.jsx` at your own image URLs.
