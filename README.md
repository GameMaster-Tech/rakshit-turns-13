# Orbit Thirteen

A birthday present for **Rakshit Khanna**, who turns 13 on 28 December 2026.

A single-page, retro-futurist birthday experience with a launch countdown, an interactive 13-item flight manifest, a cake with 13 candles to blow out, a random birthday transmission machine, and a letter for the road.

## Run it locally

No build step is needed. The site is plain HTML, CSS, and JavaScript.

```bash
python3 -m http.server 3000
```

Then open <http://localhost:3000>.

## Files

- `index.html` — page structure and copy
- `styles.css` — base styles, hero, countdown, and orbit artwork
- `styles-sections.css` — shared section pieces, manifest, and cake bay
- `styles-finale.css` — wish machine, letter, footer, and launch dialog
- `styles-motion.css` — animations, responsive rules, and reduced-motion support
- `orbit-core.js` — starfield, confetti, countdown, and launch dialog
- `orbit-fun.js` — manifest, cake bay, and wish machine
- `favicon.svg` — orbit favicon

## Deploy

The site is static and deploys to Vercel with no build command and no output directory.
